// smithy-typescript generated code
/* eslint-disable */
/**
 * Amazon Web Services Account Management provides operations to view and modify the settings of an Amazon Web Services account. You can
 * manage the account name and the primary contact information, and verify the contact phone number. You can also set the alternate
 * contacts for billing, operations, and security. You can update the primary email address and control the Amazon Web Services Regions
 * available to the account.
 *
 * By default, an operation applies to the account that calls it. If you are in an Organizations management account or a delegated
 * administrator account, you can specify the account ID of a member account in the same organization.
 *
 * @packageDocumentation
 */
export * from "./AccountClient";
export * from "./Account";
export type { ClientInputEndpointParameters } from "./endpoint/EndpointParameters";
export type { RuntimeExtension } from "./runtimeExtensions";
export type { AccountExtensionConfiguration } from "./extensionConfiguration";
export * from "./commands";
export { Command as $Command } from "@smithy/core/client";
export * from "./pagination";
export * from "./schemas/schemas_0";

export * from "./models/enums";
export * from "./models/errors";
export * from "./models/models_0";

export { AccountServiceException } from "./models/AccountServiceException";
