// smithy-typescript generated code
/* eslint-disable */
/**
 * <p>AWS Continuum finds, validates, prioritizes, and remediates code vulnerabilities across the source repositories and AWS resources in your environments. Continuum ingests security findings, confirms which ones are genuinely exploitable, ranks them by risk, and produces patches you can review and apply.</p> <p>An <i>environment</i> is the unit of analysis in AWS Continuum. It brings together the code sources you select from your integrations, an operating policy that governs scanning and patch creation, and the state of the work Continuum performs. An <i>integration</i> connects an environment to an external source provider, such as GitHub or Amazon S3. A <i>collector</i> registers AWS Config in your account and forwards infrastructure state to the environments it is associated with.</p> <p>As Continuum processes an environment, it records <i>scans</i>, <i>findings</i>, and <i>issues</i>. A scan builds the selected source and analyzes it. A finding is a single reported vulnerability, which Continuum validates for exploitability. A confirmed finding is promoted into an issue, a remediation work item that carries severity, validation evidence, and the patches Continuum produces to resolve it.</p> <p>This API reference describes the operations and data types for AWS Continuum.</p> <p>For more information, see the <a href="https://docs.aws.amazon.com/continuum/latest/userguide/what-is-continuum.html">AWS Continuum User Guide</a>. For information about service quotas, see <a href="https://docs.aws.amazon.com/continuum/latest/userguide/quotas.html">Quotas</a>.</p>
 *
 * @packageDocumentation
 */
export * from "./ContinuumClient";
export * from "./Continuum";
export type { ClientInputEndpointParameters } from "./endpoint/EndpointParameters";
export type { RuntimeExtension } from "./runtimeExtensions";
export type { ContinuumExtensionConfiguration } from "./extensionConfiguration";
export * from "./commands";
export { Command as $Command } from "@smithy/core/client";
export * from "./pagination";
export * from "./waiters";
export * from "./schemas/schemas_0";

export * from "./models/enums";
export * from "./models/errors";
export * from "./models/models_0";
export * from "./models/models_1";

export { ContinuumServiceException } from "./models/ContinuumServiceException";
