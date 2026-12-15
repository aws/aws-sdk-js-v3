// smithy-typescript generated code
/* eslint-disable */
/**
 * Amazon Web Services IAM CODA lets a service provider obtain scoped access to a customer's Amazon Web Services accounts with the
 * customer's approval. A service provider uses this API to define capabilities (permission templates, or entitlements that provision no
 * IAM role), bundle them into packages, and offer a package as a delegation to a customer account, or to an organization or
 * organizational units (OUs) in Organizations. The customer uses the same API to accept or reject the delegation. After acceptance, IAM
 * CODA creates a capability grant for each capability in the package in each account that the delegation covers (a linked account), and
 * associates the grants with an access group. An operator is a principal that the access group's resource policy allows to use the
 * grants. To use a grant, an operator calls the IssueGrantContext operation of IAM CODA Access and presents the returned grant context to
 * the STS AssumeRole operation. IAM CODA does not issue credentials.
 *
 * @packageDocumentation
 */
export * from "./CODAClient";
export * from "./CODA";
export type { ClientInputEndpointParameters } from "./endpoint/EndpointParameters";
export type { RuntimeExtension } from "./runtimeExtensions";
export type { CODAExtensionConfiguration } from "./extensionConfiguration";
export * from "./commands";
export { Command as $Command } from "@smithy/core/client";
export * from "./pagination";
export * from "./schemas/schemas_0";

export * from "./models/enums";
export * from "./models/errors";
export * from "./models/models_0";

export { CODAServiceException } from "./models/CODAServiceException";
