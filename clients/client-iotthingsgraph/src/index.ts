// smithy-typescript generated code
/* eslint-disable */
/**
 * AWS IoT Things Graph
 *
 * AWS IoT Things Graph provides an integrated set of tools that enable developers to connect devices and services that use different
 * standards, such as units of measure and communication protocols. AWS IoT Things Graph makes it possible to build IoT applications with
 * little to no code by connecting devices and services and defining how they interact at an abstract level.
 *
 * For more information about how AWS IoT Things Graph works, see the [User
 * Guide](https://docs.aws.amazon.com/thingsgraph/latest/ug/iot-tg-whatis.html).
 *
 * The AWS IoT Things Graph service is discontinued.
 *
 * @packageDocumentation
 */
export * from "./IoTThingsGraphClient";
export * from "./IoTThingsGraph";
export type { ClientInputEndpointParameters } from "./endpoint/EndpointParameters";
export type { RuntimeExtension } from "./runtimeExtensions";
export type { IoTThingsGraphExtensionConfiguration } from "./extensionConfiguration";
export * from "./commands";
export { Command as $Command } from "@smithy/core/client";
export * from "./pagination";
export * from "./schemas/schemas_0";

export * from "./models/enums";
export * from "./models/errors";
export * from "./models/models_0";

export { IoTThingsGraphServiceException } from "./models/IoTThingsGraphServiceException";
