// smithy-typescript generated code
/* eslint-disable */
/**
 * <p>Amazon Web Services IAM CODA Access provides access to the IAM role that a capability grant has in its linked account. An operator is a principal that an access group's resource policy allows to call IssueGrantContext. The operator specifies an access group and a capability grant. If the access group's resource policy allows the operator, the grant is associated with the access group, the grant is <code>ACTIVE</code>, and its delegation is <code>ACCEPTED</code>, IAM CODA returns a grant context, which the operator presents to the STS AssumeRole operation to obtain credentials. No grant context is issued for a <code>DELEGATION_ONLY</code> grant, which has no role. Capability providers call the IssueGrantContext operation of IAM CODA Capability instead. To manage capabilities, delegations, and access groups, use the IAM CODA API.</p>
 *
 * @packageDocumentation
 */
export * from "./CODAAccessClient";
export * from "./CODAAccess";
export type { ClientInputEndpointParameters } from "./endpoint/EndpointParameters";
export type { RuntimeExtension } from "./runtimeExtensions";
export type { CODAAccessExtensionConfiguration } from "./extensionConfiguration";
export * from "./commands";
export { Command as $Command } from "@smithy/core/client";
export * from "./schemas/schemas_0";

export * from "./models/errors";
export * from "./models/models_0";

export { CODAAccessServiceException } from "./models/CODAAccessServiceException";
