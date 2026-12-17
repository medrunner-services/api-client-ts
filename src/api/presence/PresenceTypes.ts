import type { PresenceReport, PresenceResult } from "../../contracts/generated/events";

export type PresenceScope = PresenceReport["scope"];
export type PresenceSnapshot = PresenceResult["snapshots"][number];
export type PresenceCounts = PresenceSnapshot["counts"];
