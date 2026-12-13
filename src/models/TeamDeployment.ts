import type { WireComponents } from "../contracts/ApiContract";

/** Durable role; legacy requests default to Primary. */
export enum DeploymentRole {
  PRIMARY,
  BACKUP,
}

/** Physical deployment phase, separate from team readiness and alert outcome. */
export enum DeploymentPhase {
  ASSIGNED,
  EMBARKED,
  RETURNING,
  CLOSED,
}

/** Manual recovery confirmation shared by terminal-alert and team commands. */
export enum RecoveryChoice {
  RETURNING,
  READY_AT_MUSTER,
  REFITTING_AT_MUSTER,
  CANNOT_CONTINUE,
}

export type TeamDeployment = WireComponents["schemas"]["TeamDeployment"];
export type DeploymentRecoveryRequest = WireComponents["schemas"]["DeploymentRecoveryRequest"];
export type DeploymentRequest = WireComponents["schemas"]["DeploymentRequest"];

export type TeamParticipation = WireComponents["schemas"]["TeamParticipation"];
export type ParticipationMember = WireComponents["schemas"]["ParticipationMember"];
