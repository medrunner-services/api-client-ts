import { type HubConnection, HubConnectionBuilder, ILogger, LogLevel } from "@microsoft/signalr";
import { Logger } from "ts-log";

import { parseEvent } from "../../../contracts/ApiContract";
import TokenManager from "../auth/TokenManager";
import DefaultApiConfig from "../DefaultApiConfig";

class WSLogger implements ILogger {
  constructor(private logger?: Logger) {}

  log(logLevel: LogLevel, message: string): void {
    switch (logLevel) {
      case LogLevel.Trace:
        this.logger?.trace(`Websocket: ${message}`);
        break;
      case LogLevel.Information:
        this.logger?.info(`Websocket: ${message}`);
        break;
      case LogLevel.Warning:
        this.logger?.warn(`Websocket: ${message}`);
        break;
      case LogLevel.Error || LogLevel.Critical:
        this.logger?.error(`Websocket: ${message}`);
        break;
      case LogLevel.Debug:
        this.logger?.debug(`Websocket: ${message}`);
        break;
    }
  }
}

function createHubConnection(
  config: Pick<DefaultApiConfig, "baseUrl" | "cookieAuth">,
  tokenManager: Pick<TokenManager, "getAccessToken">,
  hubPath: string,
  logger?: Logger,
): HubConnection {
  return new HubConnectionBuilder()
    .withAutomaticReconnect({
      nextRetryDelayInMilliseconds: retryContext => {
        if (retryContext.previousRetryCount >= 10) return null;
        return Math.min(500 * Math.pow(2, retryContext.previousRetryCount), 5000);
      },
    })
    .withUrl(`${config.baseUrl}${hubPath}`, {
      withCredentials: config.cookieAuth,

      accessTokenFactory: async (): Promise<string> =>
        (await tokenManager.getAccessToken("WS accessTokenFactory")) ?? "",
    })
    .configureLogging(new WSLogger(logger))
    .build();
}

/** Creates presence transport using an existing session owner, including older staff SDKs. */
export function createPresenceConnection(
  config: Pick<DefaultApiConfig, "baseUrl" | "cookieAuth">,
  tokenManager: Pick<TokenManager, "getAccessToken">,
): HubConnection {
  return createHubConnection(config, tokenManager, "/hub/presence");
}

export default class WebsocketManager {
  private tokenManager: Pick<TokenManager, "getAccessToken">;
  protected readonly logger?: Logger;

  public constructor(
    private readonly config: DefaultApiConfig,
    tokenManager: Pick<TokenManager, "getAccessToken">,
    logger?: Logger,
  ) {
    this.tokenManager = tokenManager;
    this.logger = logger;
  }

  public async establishConnection(hubPath = "/hub/emergency"): Promise<HubConnection> {
    const connection = createHubConnection(this.config, this.tokenManager, hubPath, this.logger);
    const originalOn = connection.on.bind(connection);
    const originalOff = connection.off.bind(connection);
    const wrappers = new Map<string, Map<(...args: unknown[]) => void, (...args: unknown[]) => void>>();
    connection.on = (methodName, handler): void => {
      const name = methodName.toLowerCase();
      const known =
        /^(emergency|team|person|chatmessage|orgsettings)(create|update|delete)$/.test(name) ||
        name === "deploymentcreate";
      if (!known) {
        originalOn(methodName, handler);
        return;
      }
      let handlers = wrappers.get(name);
      if (handlers === undefined) {
        handlers = new Map();
        wrappers.set(name, handlers);
      }
      if (handlers.has(handler)) return;
      const wrapper = (...args: unknown[]): void => {
        try {
          parseEvent(name === "deploymentcreate" ? "Deployment" : "FannedContent", args[0]);
        } catch (error) {
          this.logger?.error(error instanceof Error ? error.message : "Invalid SignalR event");
          return;
        }
        handler(...args);
      };
      handlers.set(handler, wrapper);
      originalOn(methodName, wrapper);
    };
    connection.off = (methodName, handler?): void => {
      const name = methodName.toLowerCase();
      if (handler === undefined) {
        wrappers.delete(name);
        originalOff(methodName);
        return;
      }
      const wrapper = wrappers.get(name)?.get(handler);
      wrappers.get(name)?.delete(handler);
      originalOff(methodName, wrapper ?? handler);
    };
    return connection;
  }
}
