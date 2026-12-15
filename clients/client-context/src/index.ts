// smithy-typescript generated code
/* eslint-disable */
/**
 * AWS Context is a service that connects to your data where it already lives and builds an agent context that maps your business: what
 * your terms mean, how your numbers are calculated, and which rules apply. AI agents use an agent context to find and interpret the
 * information they need. This API reference describes the operations that you use to connect data sources, create agent contexts,
 * describe your data with ontologies, govern changes with curation policies and proposals, and search, traverse, query, or ask questions
 * of an agent context.
 *
 * @packageDocumentation
 */
export * from "./ContextClient";
export * from "./Context";
export type { ClientInputEndpointParameters } from "./endpoint/EndpointParameters";
export type { RuntimeExtension } from "./runtimeExtensions";
export type { ContextExtensionConfiguration } from "./extensionConfiguration";
export * from "./commands";
export { Command as $Command } from "@smithy/core/client";
export * from "./pagination";
export * from "./schemas/schemas_0";

export * from "./models/enums";
export * from "./models/errors";
export * from "./models/models_0";

export { ContextServiceException } from "./models/ContextServiceException";
