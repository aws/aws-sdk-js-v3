// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetBranchRequest, GetBranchResponse } from "../models/models_0";
import { GetBranch$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetBranchCommand}.
 */
export interface GetBranchCommandInput extends GetBranchRequest {}
/**
 * @public
 *
 * The output of {@link GetBranchCommand}.
 */
export interface GetBranchCommandOutput extends GetBranchResponse, __MetadataBearer {}

/**
 * <p>Returns information about a branch of an environment.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, GetBranchCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, GetBranchCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // GetBranchRequest
 *   AppName: "STRING_VALUE", // required
 *   EnvironmentName: "STRING_VALUE", // required
 *   BranchName: "STRING_VALUE", // required
 * };
 * const command = new GetBranchCommand(input);
 * const response = await client.send(command);
 * // { // GetBranchResponse
 * //   AppName: "STRING_VALUE", // required
 * //   EnvironmentName: "STRING_VALUE", // required
 * //   BranchName: "STRING_VALUE", // required
 * //   BranchArn: "STRING_VALUE", // required
 * //   GitBranchName: "STRING_VALUE",
 * //   CreatedAt: new Date("TIMESTAMP"), // required
 * //   Backend: { // BranchBackend
 * //     Url: "STRING_VALUE",
 * //     Status: "READY" || "CREATING" || "DELETING" || "FAILED_TO_CREATE" || "PAUSING" || "PAUSED" || "RESUMING",
 * //     DatabaseConfig: { // BranchDatabaseConfiguration
 * //       MaxBackendCapacityUnits: Number("int"),
 * //       BackupRetentionDays: Number("int"),
 * //     },
 * //     Auth: "STRING_VALUE",
 * //     DatabaseUsage: { // BranchDatabaseUsage
 * //       StorageBytes: Number("long"),
 * //       Connections: Number("int"),
 * //       LastUsedAt: new Date("TIMESTAMP"),
 * //       SampledAt: new Date("TIMESTAMP"),
 * //       MonthlyBackendCapacityUnitHours: Number("double"),
 * //     },
 * //     DatabaseConnection: { // BranchDatabaseConnection
 * //       Host: "STRING_VALUE", // required
 * //       Port: Number("int"), // required
 * //       Username: "STRING_VALUE", // required
 * //       DatabaseName: "STRING_VALUE", // required
 * //     },
 * //   },
 * //   SourceBranch: { // RestoreSourceBranch
 * //     BranchName: "STRING_VALUE", // required
 * //     BranchArn: "STRING_VALUE", // required
 * //     RestoreToTime: new Date("TIMESTAMP"), // required
 * //   },
 * // };
 *
 * ```
 *
 * @param GetBranchCommandInput - {@link GetBranchCommandInput}
 * @returns {@link GetBranchCommandOutput}
 * @see {@link GetBranchCommandInput} for command's `input` shape.
 * @see {@link GetBranchCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal error occurred. Retry the request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because the request rate exceeds the allowed limit.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request contains invalid parameters or is otherwise malformed.</p>
 *
 * @throws {@link AmplifyGen3ServiceException}
 * <p>Base exception class for all service exceptions from AmplifyGen3 service.</p>
 *
 *
 * @public
 */
export class GetBranchCommand extends command<GetBranchCommandInput, GetBranchCommandOutput>(
  _ep0,
  _mw0,
  "GetBranch",
  GetBranch$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetBranchRequest;
      output: GetBranchResponse;
    };
    sdk: {
      input: GetBranchCommandInput;
      output: GetBranchCommandOutput;
    };
  };
}
