// smithy-typescript generated code
/* eslint-disable */
/**
 * AWS Cloud Extensions runs extensions on your hosts. An extension is a WebAssembly module that an AWS service publishes, and the Cloud
 * Extensions Runtime runs it on a host and serves it to local clients. Use this API to find released extensions, add them to profiles as
 * profile entries, and configure each entry's version policy, settings, approved capabilities, and authentication. A Cloud Extensions
 * Runtime syncs one profile and runs that profile's entries.
 *
 * @packageDocumentation
 */
export * from "./CloudExtensionsClient";
export * from "./CloudExtensions";
export type { ClientInputEndpointParameters } from "./endpoint/EndpointParameters";
export type { RuntimeExtension } from "./runtimeExtensions";
export type { CloudExtensionsExtensionConfiguration } from "./extensionConfiguration";
export * from "./commands";
export { Command as $Command } from "@smithy/core/client";
export * from "./pagination";
export * from "./schemas/schemas_0";

export * from "./models/enums";
export * from "./models/errors";
export * from "./models/models_0";

export { CloudExtensionsServiceException } from "./models/CloudExtensionsServiceException";
