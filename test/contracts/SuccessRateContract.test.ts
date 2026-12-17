import { expect, it } from "vitest";
import type { EventPayloads } from "../../src/contracts/ApiContract";
import { ApiContractError, assertHttpResponse, parseEvent } from "../../src/contracts/ApiContract";
import fixtures from "../../openapi/fixtures.json";
import document from "../../openapi/openapi.json";

it.each([null, 0, 0.5, 1])("preserves success rate %s across staff HTTP and events", rate => {
  const staff: EventPayloads["Staff"] = structuredClone(fixtures.Staff);
  for (const stats of [staff.staffStats, staff.practiceStaffStats]) {
    stats.missionSuccessRate = rate;
    stats.dispatchSuccessRate = rate;
  }
  expect(parseEvent("Staff", staff)).toEqual(staff);
  expect(() => assertHttpResponse("GET", "/staff/example", 200, staff)).not.toThrow();
  expect(parseEvent("Staff", staff).staffStats.missionSuccessRate).toBe(rate);
});

it.each([null, 0, "0", "0.5", "1", -1])("keeps client and team HTTP rate %s intact", rate => {
  const client = {
    totalEmergencies: 0,
    emergencySuccessRate: rate,
    joinDate: "2026-01-01T00:00:00Z",
    personType: 1,
    hasCitizenCon2954Promo: false,
  };
  const path = Object.entries(document.paths)
    .find(([, item]) => JSON.stringify(item).includes('"#/components/schemas/EmergencyClientInfo"'))![0]
    .replace("{id}", "example");
  expect(() => assertHttpResponse("GET", path, 200, client)).not.toThrow();
  const team = {
    stats: [{ id: "staff", level: 0, missionSuccessRate: rate, dispatchSuccessRate: rate }],
    aggregatedSuccessRate: rate,
  };
  expect(() => assertHttpResponse("GET", "/emergency/example/teamDetails", 200, team)).not.toThrow();
});

it("requires unavailable fields to be present and retains event numeric typing", () => {
  const staff: EventPayloads["Staff"] = structuredClone(fixtures.Staff);
  const invalid = { ...staff, staffStats: { ...staff.staffStats, missionSuccessRate: "0.5" } };
  expect(() => parseEvent("Staff", invalid)).toThrow(ApiContractError);
  const missing = { ...staff.staffStats } as Record<string, unknown>;
  delete missing.missionSuccessRate;
  expect(() => parseEvent("Staff", { ...staff, staffStats: missing })).toThrow(ApiContractError);
});

it("documents fraction units and absence on every HTTP rate field", () => {
  for (const [schema, field] of [
    [document.components.schemas.EmergencyClientInfo, "emergencySuccessRate"],
    [document.components.schemas.StaffStats, "missionSuccessRate"],
    [document.components.schemas.StaffStats, "dispatchSuccessRate"],
    [document.components.schemas.ResponderDetails, "missionSuccessRate"],
    [document.components.schemas.ResponderDetails, "dispatchSuccessRate"],
    [document.components.schemas.TeamDetails, "aggregatedSuccessRate"],
  ] as const) {
    const property = schema.properties[field as keyof typeof schema.properties] as {
      type: string[];
      description: string;
    };
    expect(property.type).toContain("null");
    expect(property.description).toContain("success / (success + failed)");
    expect(property.description).toContain("Null means");
  }
});
