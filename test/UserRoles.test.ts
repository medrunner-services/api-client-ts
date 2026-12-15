import { describe, expect, it } from "vitest";

import { UserRoles } from "../src/models/Person";

describe("UserRoles", () => {
  it("preserves the API's high-bit authorization flags", () => {
    expect(UserRoles.BOARD_MEMBER).toBe(2 ** 49);
    expect(UserRoles.CEO).toBe(2 ** 50);
    expect(UserRoles.DEVELOPER).toBe(2 ** 51);
    expect(UserRoles.BOT).toBe(2 ** 52);
    const combined = UserRoles.BOARD_MEMBER + UserRoles.CEO + UserRoles.DEVELOPER + UserRoles.BOT + UserRoles.STAFF;
    expect(Number.isSafeInteger(combined)).toBe(true);
    expect(JSON.parse(JSON.stringify({ roles: combined })).roles).toBe(combined);
    expect(BigInt(combined) & BigInt(UserRoles.BOARD_MEMBER)).toBe(BigInt(UserRoles.BOARD_MEMBER));
  });
});
