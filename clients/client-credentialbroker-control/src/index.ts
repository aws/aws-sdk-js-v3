// smithy-typescript generated code
/* eslint-disable */
/**
 * AWS IAM CredentialBroker Control
 *
 * AWS IAM CredentialBroker obtains, refreshes, authorizes and vaults credentials issued by external identity providers and authorization
 * servers on behalf of your workloads, so the workloads never handle long-lived secrets directly.
 *
 * @packageDocumentation
 */
export * from "./CredentialBrokerControlClient";
export * from "./CredentialBrokerControl";
export type { ClientInputEndpointParameters } from "./endpoint/EndpointParameters";
export type { RuntimeExtension } from "./runtimeExtensions";
export type { CredentialBrokerControlExtensionConfiguration } from "./extensionConfiguration";
export * from "./commands";
export { Command as $Command } from "@smithy/core/client";
export * from "./pagination";
export * from "./waiters";
export * from "./schemas/schemas_0";

export * from "./models/enums";
export * from "./models/errors";
export * from "./models/models_0";

export { CredentialBrokerControlServiceException } from "./models/CredentialBrokerControlServiceException";
