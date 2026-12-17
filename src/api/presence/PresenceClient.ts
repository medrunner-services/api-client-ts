import { type HubConnection, HubConnectionState } from "@microsoft/signalr";

import { parseEvent } from "../../contracts/ApiContract";
import type { PresenceReport, PresenceResult } from "../../contracts/generated/events";
import type { PresenceScope, PresenceSnapshot } from "./PresenceTypes";

const scopeKey = (scope: PresenceScope): string =>
  JSON.stringify([scope.portal, scope.page, scope.resourceId?.toLowerCase() ?? null]);
const belongsTo = (candidate: PresenceScope, page: PresenceScope): boolean =>
  scopeKey(candidate) === scopeKey(page) ||
  (candidate.portal === page.portal && candidate.page === "$portal" && candidate.resourceId === null);

/** A single owner of browser observations, retries and revisioned presence snapshots. */
export class PresenceClient {
  private connection?: HubConnection;
  private timer?: ReturnType<typeof setInterval>;
  private scope?: PresenceScope;
  private sequence = 0;
  private interaction = performance.now();
  private lastReport = -Infinity;
  private dirty = true;
  private busy = false;
  private disposed = false;
  private snapshots = new Map<string, PresenceSnapshot>();
  private pending = new Map<string, PresenceSnapshot>();
  private reportingScope?: PresenceScope;
  private synchronized = false;

  constructor(
    private readonly initialize: () => Promise<HubConnection>,
    private readonly changed: (value: PresenceResult) => void,
  ) {}

  private activity = (event: Event): void => {
    if (!event.isTrusted) return;
    this.interaction = performance.now();
    this.dirty = true;
  };
  private visibility = (): void => {
    this.dirty = true;
  };
  private unavailable = (): void => {
    this.synchronized = false;
    this.snapshots.clear();
    this.pending.clear();
    this.lastReport = -Infinity;
    if (!this.disposed) this.changed({ available: false, snapshots: [] });
  };

  setScope(scope: PresenceScope): void {
    if (this.scope && scopeKey(this.scope) === scopeKey(scope)) return;
    this.scope = scope;
    this.snapshots.clear();
    this.dirty = true;
    this.unavailable();
  }

  start(): void {
    if (this.timer || this.disposed) return;
    for (const event of ["pointerdown", "pointermove", "keydown", "touchstart", "scroll", "focus"])
      window.addEventListener(event, this.activity, { passive: true });
    window.addEventListener("blur", this.visibility);
    document.addEventListener("visibilitychange", this.visibility);
    this.timer = setInterval(() => {
      void this.tick();
    }, 1000);
    void this.tick();
  }

  private receive = (value: unknown): void => {
    if (this.disposed || !this.scope || this.connection?.state !== HubConnectionState.Connected) return;
    try {
      const payload = parseEvent("PresenceResult", { available: true, snapshots: [value] });
      const snapshot = payload.snapshots[0];
      if (!belongsTo(snapshot.scope, this.scope)) return;
      const key = scopeKey(snapshot.scope);
      if (this.reportingScope === this.scope) {
        const pendingKey = JSON.stringify([key, snapshot.generation]);
        const previous = this.pending.get(pendingKey);
        if (!previous || snapshot.revision >= previous.revision) this.pending.set(pendingKey, snapshot);
      }
      const current = this.snapshots.get(key);
      // Only a successful report can establish availability or a new generation.
      if (
        !this.synchronized ||
        !current ||
        current.generation !== snapshot.generation ||
        snapshot.revision < current.revision
      )
        return;
      this.snapshots.set(key, snapshot);
      this.changed({ available: true, snapshots: [...this.snapshots.values()] });
    } catch {
      this.unavailable();
    }
  };

  private async tick(): Promise<void> {
    if (this.disposed || this.busy || !this.scope) return;
    this.busy = true;
    try {
      if (!this.connection) {
        const connection = await this.initialize();
        if (this.disposed) {
          await connection.stop();
          return;
        }
        this.connection = connection;
        connection.on("PresenceChanged", this.receive);
        connection.onreconnecting(this.unavailable);
        connection.onclose(this.unavailable);
        connection.onreconnected(() => {
          this.dirty = true;
          this.lastReport = -Infinity;
          this.unavailable();
        });
      }
      if (this.connection.state === HubConnectionState.Disconnected) {
        await this.connection.start();
        this.lastReport = -Infinity;
      }
      if (this.connection.state !== HubConnectionState.Connected) return;
      if (!this.dirty && performance.now() - this.lastReport < 30_000) return;
      const scope = this.scope;
      this.reportingScope = scope;
      this.pending.clear();
      this.dirty = false;
      const report: PresenceReport = {
        scope,
        sequence: ++this.sequence,
        interactionAgeMilliseconds: Math.floor(performance.now() - this.interaction),
        focused: document.hasFocus(),
        visible: document.visibilityState === "visible",
      };
      const result = parseEvent("PresenceResult", await this.connection.invoke("Report", report));
      if (this.disposed || scope !== this.scope) return;
      if (!result.available) {
        this.unavailable();
        return;
      }
      for (const snapshot of result.snapshots) {
        if (!belongsTo(snapshot.scope, scope)) continue;
        const key = scopeKey(snapshot.scope);
        const pending = this.pending.get(JSON.stringify([key, snapshot.generation]));
        const next = pending && pending.revision > snapshot.revision ? pending : snapshot;
        const current = this.snapshots.get(key);
        if (!current || current.generation !== next.generation || next.revision >= current.revision)
          this.snapshots.set(key, next);
      }
      this.synchronized = true;
      this.lastReport = performance.now();
      this.changed({ available: true, snapshots: [...this.snapshots.values()] });
    } catch {
      this.unavailable();
    } finally {
      this.reportingScope = undefined;
      this.pending.clear();
      this.busy = false;
    }
  }

  async stop(): Promise<void> {
    this.unavailable();
    this.disposed = true;
    clearInterval(this.timer);
    for (const event of ["pointerdown", "pointermove", "keydown", "touchstart", "scroll", "focus"])
      window.removeEventListener(event, this.activity);
    window.removeEventListener("blur", this.visibility);
    document.removeEventListener("visibilitychange", this.visibility);
    this.connection?.off("PresenceChanged", this.receive);
    await this.connection?.stop();
    this.unavailable();
  }
}
