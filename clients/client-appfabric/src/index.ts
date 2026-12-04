// smithy-typescript generated code
/* eslint-disable */
/**
 * <p>
 *             Amazon Web Services AppFabric quickly connects software as a service (SaaS) applications across your
 *          organization. This allows IT and security teams to easily manage and secure applications
 *          using a standard schema, and employees can complete everyday tasks faster using generative
 *          artificial intelligence (AI). You can use these APIs to complete AppFabric tasks, such as
 *          setting up audit log ingestions or viewing user access. For more information about AppFabric,
 *          including the required permissions to use the service, see the <a href="https://docs.aws.amazon.com/appfabric/latest/adminguide/">
 *                Amazon Web Services AppFabric Administration Guide</a>. For more
 *          information about using the Command Line Interface (CLI) to manage your
 *          AppFabric resources, see the <a href="https://docs.aws.amazon.com/cli/latest/reference/appfabric/index.html">AppFabric section of the CLI
 *             Reference</a>.</p>
 *
 * @packageDocumentation
 */
export * from "./AppFabricClient";
export * from "./AppFabric";
export type { ClientInputEndpointParameters } from "./endpoint/EndpointParameters";
export type { RuntimeExtension } from "./runtimeExtensions";
export type { AppFabricExtensionConfiguration } from "./extensionConfiguration";
export * from "./commands";
export { Command as $Command } from "@smithy/core/client";
export * from "./pagination";
export * from "./schemas/schemas_0";

export * from "./models/enums";
export * from "./models/errors";
export * from "./models/models_0";

export { AppFabricServiceException } from "./models/AppFabricServiceException";
