// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetRestoreWindowRequest, GetRestoreWindowResponse } from "../models/models_0";
import { GetRestoreWindow$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetRestoreWindowCommand}.
 */
export interface GetRestoreWindowCommandInput extends GetRestoreWindowRequest {}
/**
 * @public
 *
 * The output of {@link GetRestoreWindowCommand}.
 */
export interface GetRestoreWindowCommandOutput extends GetRestoreWindowResponse, __MetadataBearer {}

/**
 * Returns the point-in-time restore window for the production branch. The window is the range of times that you can specify in a
 * RestoreBranch request. The latest restorable time advances continuously. If no restore window is available yet, for example because the
 * production branch has no completed deployment, the response omits both times.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, GetRestoreWindowCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, GetRestoreWindowCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // GetRestoreWindowRequest
 *   BranchArn: "STRING_VALUE", // required
 * };
 * const command = new GetRestoreWindowCommand(input);
 * const response = await client.send(command);
 * // { // GetRestoreWindowResponse
 * //   EarliestRestorableTime: new Date("TIMESTAMP"),
 * //   LatestRestorableTime: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param GetRestoreWindowCommandInput - {@link GetRestoreWindowCommandInput}
 * @returns {@link GetRestoreWindowCommandOutput}
 * @see {@link GetRestoreWindowCommandInput} for command's `input` shape.
 * @see {@link GetRestoreWindowCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient permissions to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal error occurred. Retry the request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The requested resource was not found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied because the request rate exceeds the allowed limit.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request contains invalid parameters or is otherwise malformed.
 *
 * @throws {@link AmplifyGen3ServiceException}
 *
 * Base exception class for all service exceptions from AmplifyGen3 service.
 *
 * @public
 */
export class GetRestoreWindowCommand extends command<GetRestoreWindowCommandInput, GetRestoreWindowCommandOutput>(
  _ep0,
  _mw0,
  "GetRestoreWindow",
  GetRestoreWindow$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetRestoreWindowRequest;
      output: GetRestoreWindowResponse;
    };
    sdk: {
      input: GetRestoreWindowCommandInput;
      output: GetRestoreWindowCommandOutput;
    };
  };
}
