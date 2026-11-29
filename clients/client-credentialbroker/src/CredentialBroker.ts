// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type { HttpHandlerOptions as __HttpHandlerOptions, MetricsRecorder as __MetricsRecorder } from "@smithy/types";

import {
  type CompleteOAuthSessionBindingCommandInput,
  type CompleteOAuthSessionBindingCommandOutput,
  CompleteOAuthSessionBindingCommand,
} from "./commands/CompleteOAuthSessionBindingCommand";
import { type GetApiKeyCommandInput, type GetApiKeyCommandOutput, GetApiKeyCommand } from "./commands/GetApiKeyCommand";
import {
  type GetOAuthTokenCommandInput,
  type GetOAuthTokenCommandOutput,
  GetOAuthTokenCommand,
} from "./commands/GetOAuthTokenCommand";
import {
  type StartOAuthSessionCommandInput,
  type StartOAuthSessionCommandOutput,
  StartOAuthSessionCommand,
} from "./commands/StartOAuthSessionCommand";
import { CredentialBrokerClient } from "./CredentialBrokerClient";

const commands = {
  CompleteOAuthSessionBindingCommand,
  GetApiKeyCommand,
  GetOAuthTokenCommand,
  StartOAuthSessionCommand,
};

/**
 * @public
 */
export interface CredentialBrokerRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface CredentialBroker {
  /**
   * @see {@link CompleteOAuthSessionBindingCommand}
   */
  completeOAuthSessionBinding(
    args: CompleteOAuthSessionBindingCommandInput,
    options?: CredentialBrokerRequestOptions
  ): Promise<CompleteOAuthSessionBindingCommandOutput>;
  completeOAuthSessionBinding(
    args: CompleteOAuthSessionBindingCommandInput,
    cb: (err: any, data?: CompleteOAuthSessionBindingCommandOutput) => void
  ): void;
  completeOAuthSessionBinding(
    args: CompleteOAuthSessionBindingCommandInput,
    options: CredentialBrokerRequestOptions,
    cb: (err: any, data?: CompleteOAuthSessionBindingCommandOutput) => void
  ): void;

  /**
   * @see {@link GetApiKeyCommand}
   */
  getApiKey(
    args: GetApiKeyCommandInput,
    options?: CredentialBrokerRequestOptions
  ): Promise<GetApiKeyCommandOutput>;
  getApiKey(
    args: GetApiKeyCommandInput,
    cb: (err: any, data?: GetApiKeyCommandOutput) => void
  ): void;
  getApiKey(
    args: GetApiKeyCommandInput,
    options: CredentialBrokerRequestOptions,
    cb: (err: any, data?: GetApiKeyCommandOutput) => void
  ): void;

  /**
   * @see {@link GetOAuthTokenCommand}
   */
  getOAuthToken(
    args: GetOAuthTokenCommandInput,
    options?: CredentialBrokerRequestOptions
  ): Promise<GetOAuthTokenCommandOutput>;
  getOAuthToken(
    args: GetOAuthTokenCommandInput,
    cb: (err: any, data?: GetOAuthTokenCommandOutput) => void
  ): void;
  getOAuthToken(
    args: GetOAuthTokenCommandInput,
    options: CredentialBrokerRequestOptions,
    cb: (err: any, data?: GetOAuthTokenCommandOutput) => void
  ): void;

  /**
   * @see {@link StartOAuthSessionCommand}
   */
  startOAuthSession(
    args: StartOAuthSessionCommandInput,
    options?: CredentialBrokerRequestOptions
  ): Promise<StartOAuthSessionCommandOutput>;
  startOAuthSession(
    args: StartOAuthSessionCommandInput,
    cb: (err: any, data?: StartOAuthSessionCommandOutput) => void
  ): void;
  startOAuthSession(
    args: StartOAuthSessionCommandInput,
    options: CredentialBrokerRequestOptions,
    cb: (err: any, data?: StartOAuthSessionCommandOutput) => void
  ): void;
}

/**
 * <fullname>AWS IAM CredentialBroker</fullname> <p>AWS IAM CredentialBroker manages credentials that your workloads use to call non-AWS parties. A workload presents its AWS IAM credentials, and the broker returns a credential obtained from the third party — exchanging and refreshing it against the authorization server on the workload's behalf — so the workload never holds the third party's long-lived secrets. Credential providers are configured with the AWS IAM CredentialBroker Control API. The operations here retrieve credentials from a provider that already exists.</p>
 * @public
 */
export class CredentialBroker extends CredentialBrokerClient implements CredentialBroker {}
createAggregatedClient(commands, CredentialBroker);
