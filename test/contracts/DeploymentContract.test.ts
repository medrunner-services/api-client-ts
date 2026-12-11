import { describe, expect, it } from "vitest";
import fixtures from "../../openapi/fixtures.json";
import { parseEvent, assertHttpRequest, assertHttpResponse, ApiContractError } from "../../src/contracts/ApiContract";
import { normalizeApiFailure } from "../../src/api/ApiErrorDiagnostics";
import { DeploymentPhase, DeploymentRole } from "../../src/models/TeamDeployment";

describe("deployment wire compatibility", () => {
  it("restores the nullable addition in legacy event snapshots", () => {
    const legacy = structuredClone(fixtures.Team);
    Reflect.deleteProperty(legacy, "currentDeployment");
    expect(parseEvent("Team", legacy, true).currentDeployment).toBeNull();
    expect(() => assertHttpResponse("GET", "/Team/example", 200, legacy)).toThrow(ApiContractError);
  });
  it("accepts both roles and the legacy Primary request default", () => {
    for (const role of [undefined, DeploymentRole.PRIMARY, DeploymentRole.BACKUP])
      expect(() =>
        assertHttpRequest("POST", "/Emergency/alert/assignTeam", { staffIds: ["lead"], role }),
      ).not.toThrow();
    expect(() => assertHttpRequest("POST", "/Emergency/alert/assignTeam", { staffIds: ["lead"], role: 9 })).toThrow(
      ApiContractError,
    );
  });
  it("validates every active phase and preserves fresh team state in structured conflicts", () => {
    for (const phase of [DeploymentPhase.ASSIGNED, DeploymentPhase.EMBARKED, DeploymentPhase.RETURNING]) {
      const current = {
        ...parseEvent("Team", fixtures.Team),
        status: 3,
        currentDeployment: {
          id: "deployment",
          emergencyId: "alert",
          missionName: "Test",
          role: DeploymentRole.BACKUP,
          phase,
          assignedAt: "2026-12-11T09:00:00Z",
          embarkedAt: phase ? "2026-12-11T09:01:00Z" : null,
          returningAt: phase === DeploymentPhase.RETURNING ? "2026-12-11T09:02:00Z" : null,
          arrivedAt: null,
        },
      };
      assertHttpResponse("GET", "/Team/example", 200, current);
      const response = normalizeApiFailure(undefined, {
        status: 409,
        headers: { "x-request-id": "attempt" },
        data: { status: 409, team: current },
      });
      expect(response.requestId).toBe("attempt");
      expect(response.problemDetails?.team?.currentDeployment?.role).toBe(DeploymentRole.BACKUP);
      expect(response.problemDetails?.team?.currentDeployment?.phase).toBe(phase);
    }
  });
});
