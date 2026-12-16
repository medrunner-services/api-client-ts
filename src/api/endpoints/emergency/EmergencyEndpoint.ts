import { Logger } from "ts-log";

import { HeaderProvider } from "../../../Func";
import { CancellationReason } from "../../../models/CancellationReason";
import Emergency from "../../../models/Emergency";
import { MissionStatus } from "../../../models/MissionStatus";
import { ResponseRating } from "../../../models/ResponseRating";
import type { DeploymentRecoveryRequest } from "../../../models/TeamDeployment";
import ApiResponse from "../../ApiResponse";
import PaginatedResponse from "../../PaginatedResponse";
import ApiEndpoint from "../ApiEndpoint";
import TokenManager from "../auth/TokenManager";
import DefaultApiConfig from "../DefaultApiConfig";
import CreateEmergencyRequest from "./request/CreateEmergencyRequest";
import TeamDetailsResponse from "./response/TeamDetailsResponse";

/**
 * Endpoints for interacting with emergencies.
 * */
export default class EmergencyEndpoint extends ApiEndpoint {
  constructor(config: DefaultApiConfig, tokenManager: TokenManager, log?: Logger, headerProvider?: HeaderProvider) {
    super(config, tokenManager, log, headerProvider);
  }

  protected override endpoint(): string {
    return "emergency";
  }

  /**
   * Gets an emergency by id.
   *
   * @param id - The id of the emergency to retrieve
   * */
  public async getEmergency(id: string): Promise<ApiResponse<Emergency>> {
    return await this.getRequest<Emergency>(`/${id}`);
  }

  /**
   * Gets the server-authorized Discord coordination audience. Trusted bot access only.
   * Re-fetch on alert or team invalidations before reconciling membership.
   *
   * @param id - The emergency id
   */
  public async getCoordinationRecipients(id: string): Promise<ApiResponse<string[]>> {
    return await this.getRequest<string[]>(`/${id}/coordinationRecipients`);
  }

  /**
   * Bulk fetches emergencies by id.
   *
   * @param ids - a list of emergencies to retrieve
   * */
  public async getEmergencies(ids: string[]): Promise<ApiResponse<Emergency[]>> {
    return await this.getRequest<Emergency[]>(`/bulk?id=${ids.join("&id=")}`);
  }

  /**
   * Creates a new emergency.
   *
   * @param newEmergency - Emergency details for the new emergency
   * @returns The newly-created emergency
   *
   * */
  public async createEmergency(newEmergency: CreateEmergencyRequest): Promise<ApiResponse<Emergency>> {
    return await this.postRequest<Emergency>("", newEmergency);
  }

  /**
   * Cancels an existing emergency.
   *
   * @remarks
   * Emergency must still be in the {@link MissionStatus.RECEIVED} state in order to be canceled.
   *
   * @param id - The id of the emergency to cancel
   * @param reason - The reason the emergency was canceled
   * */
  public async cancelEmergencyWithReason(
    id: string,
    reason: CancellationReason,
    recovery?: DeploymentRecoveryRequest[],
  ): Promise<ApiResponse> {
    return await this.postRequest(`/${id}/cancelWithReason`, {
      reason: reason,
      recovery,
    });
  }

  /**
   * Allows the client to rate their emergency.
   *
   * @param id - The id of the emergency to rate
   * @param rating - The rating to give the services provided
   * @param remarks - Additional remarks provided by the client
   * */
  public async rateServices(id: string, rating: ResponseRating, remarks?: string | null): Promise<ApiResponse> {
    return await this.postRequest(`/${id}/rate`, {
      rating: rating,
      remarks: remarks,
    });
  }

  /**
   * Fetches additional details about the responding team for an alert.
   *
   * @param id - The id of the emergency to get team details about
   * */
  public async teamDetails(id: string): Promise<ApiResponse<TeamDetailsResponse>> {
    return await this.getRequest<TeamDetailsResponse>(`/${id}/teamDetails`);
  }

  /**
   * Paginates through all emergencies the user submitted that matches the filters.
   *
   * @param status - Only return emergencies matching these statuses
   * @param after - Only return emergencies created after this date
   * @param before - Only return emergencies created before this date
   * @param ascending - Whether to return the results in ascending order by created date
   * @param limit - the maximum number of emergencies to fetch - max 100, default 10
   * @param paginationToken - the pagination token with which to continue paging through items
   * */
  public async getClientEmergencies(
    status?: MissionStatus[],
    after?: string,
    before?: string,
    ascending?: boolean,
    limit?: number,
    paginationToken?: string,
    hasAar?: boolean,
    hasFeedback?: boolean,
  ): Promise<ApiResponse<PaginatedResponse<Emergency>>> {
    return await this.getRequest<PaginatedResponse<Emergency>>("/client", {
      status: status ?? undefined,
      after,
      before,
      ascending,
      limit,
      paginationToken,
      hasAar,
      hasFeedback,
    });
  }
}
