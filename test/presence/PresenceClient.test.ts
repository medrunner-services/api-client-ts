import { HubConnectionState } from "@microsoft/signalr";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PresenceClient } from "../../src/api/presence/PresenceClient";

const scope = { portal: "Staff" as const, page: "emergency", resourceId: "resource-a" };
const snapshot = (revision: number, generation = "generation") => ({ scope, revision, generation,
  counts: { active: 1, idle: 0, away: 0, total: 1 }, observedAt: new Date().toISOString() });

function setup() {
  vi.useFakeTimers();
  vi.stubGlobal("window", Object.assign(new EventTarget(), {}));
  vi.stubGlobal("document", Object.assign(new EventTarget(), { hasFocus: () => true, visibilityState: "visible" }));
  const handlers = new Map<string, (value?: unknown) => void>();
  const connection = {
    state: HubConnectionState.Disconnected,
    on: vi.fn((name, handler) => handlers.set(name, handler)), off: vi.fn(),
    onclose: vi.fn(), onreconnecting: vi.fn(), onreconnected: vi.fn(),
    start: vi.fn(async () => { connection.state = HubConnectionState.Connected; }),
    stop: vi.fn(async () => { connection.state = HubConnectionState.Disconnected; }),
    invoke: vi.fn(async () => ({ available: true, snapshots: [snapshot(1)] })),
  };
  const changed = vi.fn();
  const initialize = vi.fn(async () => connection as never);
  const client = new PresenceClient(initialize, changed);
  client.setScope(scope);
  return { client, changed, initialize, connection, handlers };
}
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

describe("presence lifecycle", () => {
  it("retries an initial failure and reports again without inventing interaction", async () => {
    const { client, initialize, connection } = setup();
    initialize.mockRejectedValueOnce(new Error("offline"));
    client.start();
    await vi.advanceTimersByTimeAsync(2000);
    expect(initialize).toHaveBeenCalledTimes(2);
    expect(connection.invoke).toHaveBeenCalledWith("Report", expect.objectContaining({ sequence: 1, scope }));
    await vi.advanceTimersByTimeAsync(30_000);
    expect(connection.invoke.mock.calls.length).toBeGreaterThan(1);
    await client.stop();
  });
  it("ignores superseded and unknown-generation broadcasts", async () => {
    const { client, changed, handlers } = setup();
    client.start(); await vi.advanceTimersByTimeAsync(1);
    handlers.get("PresenceChanged")!(snapshot(3));
    const count = changed.mock.calls.length;
    handlers.get("PresenceChanged")!(snapshot(2));
    handlers.get("PresenceChanged")!(snapshot(10, "old-generation"));
    expect(changed).toHaveBeenCalledTimes(count);
    expect(changed.mock.lastCall![0].snapshots[0].revision).toBe(3);
    await client.stop();
  });
  it("rejects updates from the previous page after navigation", async () => {
    const { client, changed, handlers } = setup();
    client.start(); await vi.advanceTimersByTimeAsync(1);
    client.setScope({ ...scope, resourceId: "resource-b" });
    const count = changed.mock.calls.length;
    handlers.get("PresenceChanged")!(snapshot(4));
    expect(changed).toHaveBeenCalledTimes(count);
    await client.stop();
  });
  it("does not start a connection when disposed during initialization", async () => {
    const { client, connection, initialize } = setup();
    let resolve!: (value: never) => void;
    initialize.mockImplementationOnce(() => new Promise<never>(done => { resolve = done; }));
    client.start(); await client.stop(); resolve(connection as never);
    await vi.advanceTimersByTimeAsync(1);
    expect(connection.start).not.toHaveBeenCalled();
    expect(connection.stop).toHaveBeenCalledOnce();
  });
  it("repairs a missed broadcast from the next authoritative heartbeat", async () => {
    const { client, changed, connection } = setup();
    client.start(); await vi.advanceTimersByTimeAsync(1);
    connection.invoke.mockResolvedValueOnce({ available: true, snapshots: [snapshot(9)] });
    await vi.advanceTimersByTimeAsync(30_000);
    expect(changed.mock.lastCall![0].snapshots[0].revision).toBe(9);
    expect(connection.invoke.mock.calls.at(-1)![1].interactionAgeMilliseconds).toBeGreaterThanOrEqual(30_000);
    await client.stop();
  });
  it("re-registers automatic and manual reconnects without resetting interaction age", async () => {
    const { client, connection } = setup();
    client.start(); await vi.advanceTimersByTimeAsync(1);
    await vi.advanceTimersByTimeAsync(5000);
    const reconnected = connection.onreconnected.mock.calls[0][0];
    reconnected(); await vi.advanceTimersByTimeAsync(1000);
    expect(connection.invoke.mock.calls.at(-1)![1].interactionAgeMilliseconds).toBeGreaterThanOrEqual(5000);
    connection.state = HubConnectionState.Disconnected;
    await vi.advanceTimersByTimeAsync(1000);
    expect(connection.start).toHaveBeenCalledTimes(2);
    expect(connection.invoke.mock.calls.at(-1)![1].sequence).toBeGreaterThan(1);
    await client.stop();
  });
  it("rejects an old page report response arriving after navigation", async () => {
    const { client, changed, connection } = setup();
    let complete!: (result: { available: boolean; snapshots: ReturnType<typeof snapshot>[] }) => void;
    connection.invoke.mockImplementationOnce(() => new Promise(resolve => { complete = resolve; }));
    client.start(); await vi.advanceTimersByTimeAsync(1);
    client.setScope({ ...scope, resourceId: "resource-b" });
    complete({ available: true, snapshots: [snapshot(99)] });
    await vi.advanceTimersByTimeAsync(1);
    expect(changed.mock.lastCall![0].available).toBe(false);
    await client.stop();
  });
  it("removes every browser listener and stops reports after logout/disposal", async () => {
    const { client, connection } = setup();
    const addWindow = vi.spyOn(window, "addEventListener"), removeWindow = vi.spyOn(window, "removeEventListener");
    const addDocument = vi.spyOn(document, "addEventListener"), removeDocument = vi.spyOn(document, "removeEventListener");
    client.start(); await vi.advanceTimersByTimeAsync(1); await client.stop();
    const reports = connection.invoke.mock.calls.length;
    for (const [name, handler] of addWindow.mock.calls) expect(removeWindow).toHaveBeenCalledWith(name, handler);
    for (const [name, handler] of addDocument.mock.calls) expect(removeDocument).toHaveBeenCalledWith(name, handler);
    expect(connection.off).toHaveBeenCalledWith("PresenceChanged", expect.any(Function));
    await vi.advanceTimersByTimeAsync(60_000);
    expect(connection.invoke).toHaveBeenCalledTimes(reports);
  });
  it("throttles trusted input and treats synthetic events as no manual interaction", async () => {
    const { client, connection } = setup();
    const add = vi.spyOn(window, "addEventListener");
    client.start(); await vi.advanceTimersByTimeAsync(5000);
    window.dispatchEvent(new Event("pointermove"));
    await vi.advanceTimersByTimeAsync(1000);
    expect(connection.invoke).toHaveBeenCalledTimes(1);
    const activity = add.mock.calls.find(([name]) => name === "pointermove")![1] as (event: Event) => void;
    for (let i=0; i<100; i++) activity({ isTrusted: true } as Event);
    await vi.advanceTimersByTimeAsync(1000);
    expect(connection.invoke).toHaveBeenCalledTimes(2);
    expect(connection.invoke.mock.calls.at(-1)![1].interactionAgeMilliseconds).toBeLessThanOrEqual(1000);
    await client.stop();
  });

  it("buffers a newer broadcast until the initial report establishes its generation", async () => {
    const { client, changed, handlers, connection } = setup();
    let complete!: (result: { available: boolean; snapshots: ReturnType<typeof snapshot>[] }) => void;
    connection.invoke.mockImplementationOnce(() => new Promise(resolve => { complete = resolve; }));
    client.start(); await vi.advanceTimersByTimeAsync(1);
    handlers.get("PresenceChanged")!(snapshot(3));
    handlers.get("PresenceChanged")!(snapshot(20, "retired-generation"));
    complete({ available: true, snapshots: [snapshot(1)] });
    await vi.advanceTimersByTimeAsync(1);
    expect(changed.mock.lastCall![0].snapshots[0].revision).toBe(3);
    expect(changed.mock.lastCall![0].snapshots[0].generation).toBe("generation");
    await client.stop();
  });
  it("does not resurrect stale availability from queued events after disconnect or disposal", async () => {
    const { client, changed, handlers, connection } = setup();
    client.start(); await vi.advanceTimersByTimeAsync(1);
    connection.onclose.mock.calls[0][0]();
    const unavailable = changed.mock.calls.length;
    handlers.get("PresenceChanged")!(snapshot(4));
    expect(changed).toHaveBeenCalledTimes(unavailable);
    expect(changed.mock.lastCall![0].available).toBe(false);
    await client.stop();
    const stopped = changed.mock.calls.length;
    handlers.get("PresenceChanged")!(snapshot(5));
    expect(changed).toHaveBeenCalledTimes(stopped);
  });
  it("keys equivalent scopes independently of JSON property order", async () => {
    const { client, changed, handlers } = setup();
    client.start(); await vi.advanceTimersByTimeAsync(1);
    handlers.get("PresenceChanged")!({ ...snapshot(3), scope: { resourceId: scope.resourceId, page: scope.page, portal: scope.portal } });
    expect(changed.mock.lastCall![0].snapshots).toHaveLength(1);
    expect(changed.mock.lastCall![0].snapshots[0].revision).toBe(3);
    await client.stop();
  });

});
