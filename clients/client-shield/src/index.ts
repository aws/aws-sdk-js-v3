// smithy-typescript generated code
/* eslint-disable */
/**
 * Shield Advanced
 *
 * This is the *Shield Advanced API Reference*. This guide is for developers who need detailed information about the Shield Advanced API
 * actions, data types, and errors. For detailed information about WAF and Shield Advanced features and an overview of how to use the WAF
 * and Shield Advanced APIs, see the [WAF and Shield Developer Guide](https://docs.aws.amazon.com/waf/latest/developerguide/).
 *
 * @packageDocumentation
 */
export * from "./ShieldClient";
export * from "./Shield";
export type { ClientInputEndpointParameters } from "./endpoint/EndpointParameters";
export type { RuntimeExtension } from "./runtimeExtensions";
export type { ShieldExtensionConfiguration } from "./extensionConfiguration";
export * from "./commands";
export { Command as $Command } from "@smithy/core/client";
export * from "./pagination";
export * from "./schemas/schemas_0";

export * from "./models/enums";
export * from "./models/errors";
export * from "./models/models_0";

export { ShieldServiceException } from "./models/ShieldServiceException";
