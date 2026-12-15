// smithy-typescript generated code
/* eslint-disable */
/**
 * Amazon Web Services Billing and Cost Management Dashboards is a service that enables you to create, manage, and share dashboards that
 * combine multiple visualizations of your Amazon Web Services cost and usage data. You can combine multiple data sources including Cost
 * Explorer, Savings Plans, and Reserved Instance metrics into unified dashboards, helping you analyze spending patterns and share cost
 * insights across your organization.
 *
 * You can use the Amazon Web Services Billing and Cost Management Dashboards API to programmatically create, manage, and share
 * dashboards. This includes creating custom dashboards, configuring widgets, managing dashboard permissions, and sharing dashboards
 * across accounts in your organization.
 *
 * @packageDocumentation
 */
export * from "./BCMDashboardsClient";
export * from "./BCMDashboards";
export type { ClientInputEndpointParameters } from "./endpoint/EndpointParameters";
export type { RuntimeExtension } from "./runtimeExtensions";
export type { BCMDashboardsExtensionConfiguration } from "./extensionConfiguration";
export * from "./commands";
export { Command as $Command } from "@smithy/core/client";
export * from "./pagination";
export * from "./schemas/schemas_0";

export * from "./models/enums";
export * from "./models/errors";
export * from "./models/models_0";

export { BCMDashboardsServiceException } from "./models/BCMDashboardsServiceException";
