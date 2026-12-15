// smithy-typescript generated code
/* eslint-disable */
/**
 * <p>This is an interface reference for Amazon Aurora DSQL. It contains documentation for one of the programming or command line interfaces you can use to manage Amazon Aurora DSQL.</p> <p>Amazon Aurora DSQL is a serverless, distributed SQL database suitable for workloads of any size. Aurora DSQL is available in both single-Region and multi-Region configurations, so your clusters and databases are always available even if an Availability Zone or an Amazon Web Services Region are unavailable. Aurora DSQL lets you focus on using your data to acquire new insights for your business and customers.</p> <p>To investigate cluster cost and performance, such as database load, top SQL statements, and wait events, use Amazon CloudWatch Database Insights. For more information, see <a href="https://docs.aws.amazon.com/aurora-dsql/latest/userguide/dsql-db-insights.html">Monitoring Aurora DSQL clusters with Aurora DSQL Database Insights</a> in the <i>Aurora DSQL User Guide</i>.</p>
 *
 * @packageDocumentation
 */
export * from "./DSQLClient";
export * from "./DSQL";
export type { ClientInputEndpointParameters } from "./endpoint/EndpointParameters";
export type { RuntimeExtension } from "./runtimeExtensions";
export type { DSQLExtensionConfiguration } from "./extensionConfiguration";
export * from "./commands";
export { Command as $Command } from "@smithy/core/client";
export * from "./pagination";
export * from "./waiters";
export * from "./schemas/schemas_0";

export * from "./models/enums";
export * from "./models/errors";
export * from "./models/models_0";

export { DSQLServiceException } from "./models/DSQLServiceException";
