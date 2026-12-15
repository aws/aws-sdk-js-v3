// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutSystemTablesConfigurationInput, PutSystemTablesConfigurationOutput } from "../models/models_0";
import { PutSystemTablesConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutSystemTablesConfigurationCommand}.
 */
export interface PutSystemTablesConfigurationCommandInput extends PutSystemTablesConfigurationInput {}
/**
 * @public
 *
 * The output of {@link PutSystemTablesConfigurationCommand}.
 */
export interface PutSystemTablesConfigurationCommandOutput extends PutSystemTablesConfigurationOutput, __MetadataBearer {}

/**
 * Enables or disables system tables for one or more Amazon EMR platforms in your account in the current Region. System tables store
 * Amazon EMR operational data as Apache Iceberg tables in Amazon S3 Tables in your account. For each platform in the request, the
 * operation replaces that platform's system tables configuration; platforms that you don't specify are unchanged. The operation isn't
 * atomic across platforms: if it returns an error, some of the platforms in the request might already be updated. Call
 * `GetSystemTablesConfiguration` to see the current configuration of each platform before you retry. Tables are set up asynchronously: a
 * table that you enable reports `PROVISIONING` until it is ready. Use `GetSystemTablesConfiguration` to check its status. If the storage
 * for your system tables is still transitioning after a recent deletion, the operation returns a `ConflictException`. Wait a few minutes
 * and retry.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EMRClient, PutSystemTablesConfigurationCommand } from "@aws-sdk/client-emr"; // ES Modules import
 * // const { EMRClient, PutSystemTablesConfigurationCommand } = require("@aws-sdk/client-emr"); // CommonJS import
 * // import type { EMRClientConfig } from "@aws-sdk/client-emr";
 * const config = {}; // type is EMRClientConfig
 * const client = new EMRClient(config);
 * const input = { // PutSystemTablesConfigurationInput
 *   Platforms: [ // SystemTablesConfigurationList // required
 *     { // SystemTablesConfiguration
 *       Platform: "EMR_EC2" || "EMR_SERVERLESS" || "EMR_EKS", // required
 *       SystemTables: { // SystemTablesSelection
 *         Mode: "ALL" || "NONE", // required
 *       },
 *       EncryptionConfiguration: { // SystemTablesEncryptionConfiguration
 *         KmsKeyArn: "STRING_VALUE",
 *       },
 *     },
 *   ],
 * };
 * const command = new PutSystemTablesConfigurationCommand(input);
 * const response = await client.send(command);
 * // { // PutSystemTablesConfigurationOutput
 * //   Configurations: [ // SystemTablesConfigurationSummaryList // required
 * //     { // SystemTablesConfigurationSummary
 * //       Platform: "EMR_EC2" || "EMR_SERVERLESS" || "EMR_EKS", // required
 * //       SystemTables: { // SystemTablesSelection
 * //         Mode: "ALL" || "NONE", // required
 * //       },
 * //       EncryptionConfiguration: { // SystemTablesEncryptionConfiguration
 * //         KmsKeyArn: "STRING_VALUE",
 * //       },
 * //       Tables: [ // SystemTableList // required
 * //         { // SystemTable
 * //           TableType: "JOB_RUNS" || "JOB_LIFECYCLE" || "SESSIONS" || "SESSION_LIFECYCLE", // required
 * //           Status: "DISABLED" || "PROVISIONING" || "ACTIVE" || "FAILED", // required
 * //           StatusReason: "STRING_VALUE",
 * //         },
 * //       ],
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param PutSystemTablesConfigurationCommandInput - {@link PutSystemTablesConfigurationCommandInput}
 * @returns {@link PutSystemTablesConfigurationCommandOutput}
 * @see {@link PutSystemTablesConfigurationCommandInput} for command's `input` shape.
 * @see {@link PutSystemTablesConfigurationCommandOutput} for command's `response` shape.
 * @see {@link EMRClientResolvedConfig | config} for EMRClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient permissions to perform this operation.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request conflicts with the current state of the resource.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * This exception occurs when there is an internal failure in the Amazon EMR service.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied because of request throttling. Retry the request after a delay.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request failed because an input parameter is not valid.
 *
 * @throws {@link EMRServiceException}
 *
 * Base exception class for all service exceptions from EMR service.
 *
 * @public
 */
export class PutSystemTablesConfigurationCommand extends command<PutSystemTablesConfigurationCommandInput, PutSystemTablesConfigurationCommandOutput>(
  _ep0,
  _mw0,
  "PutSystemTablesConfiguration",
  PutSystemTablesConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutSystemTablesConfigurationInput;
      output: PutSystemTablesConfigurationOutput;
    };
    sdk: {
      input: PutSystemTablesConfigurationCommandInput;
      output: PutSystemTablesConfigurationCommandOutput;
    };
  };
}
