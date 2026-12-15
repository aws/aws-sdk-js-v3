// smithy-typescript generated code
/* eslint-disable */
/**
 * <fullname>AWS IAM CredentialBroker</fullname> <p>AWS IAM CredentialBroker manages credentials that your workloads use to call non-AWS parties. A workload presents its AWS IAM credentials, and the broker returns a credential obtained from the third party — exchanging and refreshing it against the authorization server on the workload's behalf — so the workload never holds the third party's long-lived secrets. Credential providers are configured with the AWS IAM CredentialBroker Control API. The operations here retrieve credentials from a provider that already exists.</p>
 *
 * @packageDocumentation
 */
export * from "./CredentialBrokerClient";
export * from "./CredentialBroker";
export type { ClientInputEndpointParameters } from "./endpoint/EndpointParameters";
export type { RuntimeExtension } from "./runtimeExtensions";
export type { CredentialBrokerExtensionConfiguration } from "./extensionConfiguration";
export * from "./commands";
export { Command as $Command } from "@smithy/core/client";
export * from "./schemas/schemas_0";

export * from "./models/enums";
export * from "./models/errors";
export * from "./models/models_0";

export { CredentialBrokerServiceException } from "./models/CredentialBrokerServiceException";
