// smithy-typescript generated code
/* eslint-disable */
/**
 * With Amazon CloudWatch RUM, you can perform real-user monitoring to collect client-side data about your web application performance
 * from actual user sessions in real time. The data collected includes page load times, client-side errors, and user behavior. When you
 * view this data, you can see it all aggregated together and also see breakdowns by the browsers and devices that your customers use.
 *
 * You can use the collected data to quickly identify and debug client-side performance issues. CloudWatch RUM helps you visualize
 * anomalies in your application performance and find relevant debugging data such as error messages, stack traces, and user sessions. You
 * can also use RUM to understand the range of end-user impact including the number of users, geolocations, and browsers used.
 *
 * @packageDocumentation
 */
export * from "./RUMClient";
export * from "./RUM";
export type { ClientInputEndpointParameters } from "./endpoint/EndpointParameters";
export type { RuntimeExtension } from "./runtimeExtensions";
export type { RUMExtensionConfiguration } from "./extensionConfiguration";
export * from "./commands";
export { Command as $Command } from "@smithy/core/client";
export * from "./pagination";
export * from "./schemas/schemas_0";

export * from "./models/enums";
export * from "./models/errors";
export * from "./models/models_0";

export { RUMServiceException } from "./models/RUMServiceException";
