// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetSystemTablesConfigurationInput, GetSystemTablesConfigurationOutput } from "../models/models_0";
import { GetSystemTablesConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetSystemTablesConfigurationCommand}.
 */
export interface GetSystemTablesConfigurationCommandInput extends GetSystemTablesConfigurationInput {}
/**
 * @public
 *
 * The output of {@link GetSystemTablesConfigurationCommand}.
 */
export interface GetSystemTablesConfigurationCommandOutput extends GetSystemTablesConfigurationOutput, __MetadataBearer {}

/**
 * <p>Returns the system tables configuration of your account in the current Region. For each Amazon EMR platform, the response shows which system tables are enabled, how they are encrypted, and the status of each table. You can request a single platform.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EMRClient, GetSystemTablesConfigurationCommand } from "@aws-sdk/client-emr"; // ES Modules import
 * // const { EMRClient, GetSystemTablesConfigurationCommand } = require("@aws-sdk/client-emr"); // CommonJS import
 * // import type { EMRClientConfig } from "@aws-sdk/client-emr";
 * const config = {}; // type is EMRClientConfig
 * const client = new EMRClient(config);
 * const input = { // GetSystemTablesConfigurationInput
 *   Platform: "EMR_EC2" || "EMR_SERVERLESS" || "EMR_EKS",
 * };
 * const command = new GetSystemTablesConfigurationCommand(input);
 * const response = await client.send(command);
 * // { // GetSystemTablesConfigurationOutput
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
 * @param GetSystemTablesConfigurationCommandInput - {@link GetSystemTablesConfigurationCommandInput}
 * @returns {@link GetSystemTablesConfigurationCommandOutput}
 * @see {@link GetSystemTablesConfigurationCommandInput} for command's `input` shape.
 * @see {@link GetSystemTablesConfigurationCommandOutput} for command's `response` shape.
 * @see {@link EMRClientResolvedConfig | config} for EMRClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this operation.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>This exception occurs when there is an internal failure in the Amazon EMR
 *          service.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because of request throttling. Retry the request after a delay.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request failed because an input parameter is not valid.</p>
 *
 * @throws {@link EMRServiceException}
 * <p>Base exception class for all service exceptions from EMR service.</p>
 *
 *
 * @public
 */
export class GetSystemTablesConfigurationCommand extends command<GetSystemTablesConfigurationCommandInput, GetSystemTablesConfigurationCommandOutput>(
  _ep0,
  _mw0,
  "GetSystemTablesConfiguration",
  GetSystemTablesConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetSystemTablesConfigurationInput;
      output: GetSystemTablesConfigurationOutput;
    };
    sdk: {
      input: GetSystemTablesConfigurationCommandInput;
      output: GetSystemTablesConfigurationCommandOutput;
    };
  };
}
