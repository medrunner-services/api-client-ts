import type { WireComponents, WirePaths } from "../contracts/ApiContract";
/**
 * Structured error details returned by the Medrunner API.
 *
 * The optional and nullable fields mirror the OpenAPI `ProblemDetails` schema exactly.
 */
export type RecruitmentProblemDetails =
  WirePaths["/Staff/recruit"]["post"]["responses"][409]["content"]["application/problem+json"];
export type RecruitmentFailureData = NonNullable<RecruitmentProblemDetails["data"]>;
export type RankChangeDenial = WireComponents["schemas"]["RankChangeDenial"];
// Partial keeps older servers' standard Problem Details responses compatible.
type ProblemDetails = Partial<
  WirePaths["/Auth/exchange"]["post"]["responses"][400]["content"]["application/problem+json"]
> & {
  data?: RecruitmentFailureData | null;
  team?: WireComponents["schemas"]["Team"] | null;
  rankChange?: RankChangeDenial | null;
  /** Additive machine-readable reason; unknown values remain available for generic fallback. */
  reason?: string | null;
};
export default ProblemDetails;
