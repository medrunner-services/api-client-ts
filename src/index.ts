import ApiClient from "./api/ApiClient";
import ApiConfig from "./api/ApiConfig";
import ApiResponse from "./api/ApiResponse";
import AccessTokenProvider from "./api/auth/AccessTokenProvider";
import OidcClientCredentialsTokenProvider from "./api/auth/OidcClientCredentialsTokenProvider";
import DefaultApiConfig from "./api/endpoints/DefaultApiConfig";
import MedrunnerApiClient from "./api/MedrunnerApiClient";
import PaginatedResponse from "./api/PaginatedResponse";

export {
  MedrunnerApiClient,
  ApiClient,
  ApiResponse,
  PaginatedResponse,
  ApiConfig,
  AccessTokenProvider,
  OidcClientCredentialsTokenProvider,
  DefaultApiConfig,
};

export type {
  OidcClientCredentialsOpenIdClientOptions,
  OidcClientCredentialsTokenProviderOptions,
} from "./api/auth/OidcClientCredentialsTokenProvider";

export * from "./Func";
export * from "./api/ApiRequestFailureLogger";
export { ApiFailureError, normalizeApiFailure } from "./api/ApiErrorDiagnostics";
export type { RecruitmentFailureData, RecruitmentProblemDetails } from "./models/ProblemDetails";

import ApiEndpoint from "./api/endpoints/ApiEndpoint";
import AuthEndpoint from "./api/endpoints/auth/AuthEndpoint";
import TokenManager from "./api/endpoints/auth/TokenManager";
import ChatMessageEndpoint from "./api/endpoints/chatMessage/ChatMessageEndpoint";
import ChatMessageRequest from "./api/endpoints/chatMessage/request/ChatMessageRequest";
import ClientEndpoint from "./api/endpoints/client/ClientEndpoint";
import CodeEndpoint from "./api/endpoints/code/CodeEndpoint";
import EmergencyEndpoint from "./api/endpoints/emergency/EmergencyEndpoint";
import CreateEmergencyRequest from "./api/endpoints/emergency/request/CreateEmergencyRequest";
import TeamDetailsResponse from "./api/endpoints/emergency/response/TeamDetailsResponse";
import OrgSettingsEndpoint from "./api/endpoints/orgSettings/OrgSettingsEndpoint";
import MedalInformation from "./api/endpoints/staff/response/MedalInformation";
import StaffEndpoint from "./api/endpoints/staff/StaffEndpoint";
import WebsocketEndpoint from "./api/endpoints/websocket/WebsocketEndpoint";

export * from "./api/endpoints/emergency/request/CreateEmergencyRequest";
export * from "./api/endpoints/emergency/response/TeamDetailsResponse";

export {
  ApiEndpoint,
  CreateEmergencyRequest,
  TeamDetailsResponse,
  EmergencyEndpoint,
  ChatMessageEndpoint,
  ChatMessageRequest,
  CodeEndpoint,
  OrgSettingsEndpoint,
  AuthEndpoint,
  ClientEndpoint,
  StaffEndpoint,
  MedalInformation,
  WebsocketEndpoint,
  TokenManager,
};

export * from "./models/CancellationReason";
export * from "./models/Class";
export * from "./models/Emergency";
export * from "./models/EmergencyStats";
export * from "./models/MissionStatus";
export * from "./models/Person";
export * from "./models/Level";
export * from "./models/ResponseRating";
export * from "./models/Team";
export * from "./models/TeamDeployment";
export * from "./models/Responder";
export * from "./models/ThreatLevel";
export * from "./models/OrgSettings";
export * from "./models/Deployment";
export * from "./models/PromotionalCode";
export * from "./models/ApiToken";

import ApiToken from "./models/ApiToken";
import ChatMessage from "./models/ChatMessage";
import ClientHistory from "./models/ClientHistory";
import DbItem from "./models/DbItem";
import Deployment from "./models/Deployment";
import Emergency from "./models/Emergency";
import EmergencyStats from "./models/EmergencyStats";
import OrgSettings from "./models/OrgSettings";
import Person from "./models/Person";
import ProblemDetails from "./models/ProblemDetails";
import PromotionalCode from "./models/PromotionalCode";
import Responder from "./models/Responder";
import Team from "./models/Team";
import TokenGrant from "./models/TokenGrant";
import WritableDbItem from "./models/WritableDbItem";

export {
  ApiToken,
  ChatMessage,
  Deployment,
  DbItem,
  Emergency,
  EmergencyStats,
  OrgSettings,
  ClientHistory,
  Person,
  ProblemDetails,
  PromotionalCode,
  Team,
  Responder,
  TokenGrant,
  WritableDbItem,
};

export * from "./contracts/ApiContract";

export type { AttachMessageRequest } from "./api/endpoints/emergency/request/AttachMessageRequest";

export type { PresenceReport, PresenceResult } from "./contracts/generated/events";
export type { PresenceScope, PresenceSnapshot, PresenceCounts } from "./api/presence/PresenceTypes";
export { PresenceClient } from "./api/presence/PresenceClient";

export { createPresenceConnection } from "./api/endpoints/websocket/WebsocketManager";
