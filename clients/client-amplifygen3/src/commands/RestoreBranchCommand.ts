// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { RestoreBranchRequest, RestoreBranchResponse } from "../models/models_0";
import { RestoreBranch$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link RestoreBranchCommand}.
 */
export interface RestoreBranchCommandInput extends RestoreBranchRequest {}
/**
 * @public
 *
 * The output of {@link RestoreBranchCommand}.
 */
export interface RestoreBranchCommandOutput extends RestoreBranchResponse, __MetadataBearer {}

/**
 * <p>Restores the data of the production branch to a point in time in a new branch of the Production environment. The production branch isn't changed, and no deployment uses the new branch. The name of the new branch is production- followed by the restore time in seconds since the epoch. The restore runs asynchronously. To connect to the new branch, call GetBranch with the returned branch ARN until it returns a DatabaseConnection. When you no longer need the branch, delete it with DeleteBranch. A request to restore to the same time as an earlier request returns the branch that the earlier request created.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, RestoreBranchCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, RestoreBranchCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // RestoreBranchRequest
 *   BranchArn: "STRING_VALUE", // required
 *   RestoreToTime: new Date("TIMESTAMP"), // required
 * };
 * const command = new RestoreBranchCommand(input);
 * const response = await client.send(command);
 * // { // RestoreBranchResponse
 * //   BranchArn: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param RestoreBranchCommandInput - {@link RestoreBranchCommandInput}
 * @returns {@link RestoreBranchCommandOutput}
 * @see {@link RestoreBranchCommandInput} for command's `input` shape.
 * @see {@link RestoreBranchCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal error occurred. Retry the request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request would exceed a service quota for your account.</p>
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
export class RestoreBranchCommand extends command<RestoreBranchCommandInput, RestoreBranchCommandOutput>(
  _ep0,
  _mw0,
  "RestoreBranch",
  RestoreBranch$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: RestoreBranchRequest;
      output: RestoreBranchResponse;
    };
    sdk: {
      input: RestoreBranchCommandInput;
      output: RestoreBranchCommandOutput;
    };
  };
}
