// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteEnvironmentVariablesRequest, DeleteEnvironmentVariablesResponse } from "../models/models_0";
import { DeleteEnvironmentVariables$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteEnvironmentVariablesCommand}.
 */
export interface DeleteEnvironmentVariablesCommandInput extends DeleteEnvironmentVariablesRequest {}
/**
 * @public
 *
 * The output of {@link DeleteEnvironmentVariablesCommand}.
 */
export interface DeleteEnvironmentVariablesCommandOutput extends DeleteEnvironmentVariablesResponse, __MetadataBearer {}

/**
 * <p>Deletes environment variables for an environment of a Gen 3 app.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, DeleteEnvironmentVariablesCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, DeleteEnvironmentVariablesCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // DeleteEnvironmentVariablesRequest
 *   AppName: "STRING_VALUE", // required
 *   EnvironmentName: "STRING_VALUE", // required
 *   Keys: [ // EnvironmentVariableKeyList // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new DeleteEnvironmentVariablesCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteEnvironmentVariablesCommandInput - {@link DeleteEnvironmentVariablesCommandInput}
 * @returns {@link DeleteEnvironmentVariablesCommandOutput}
 * @see {@link DeleteEnvironmentVariablesCommandInput} for command's `input` shape.
 * @see {@link DeleteEnvironmentVariablesCommandOutput} for command's `response` shape.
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
export class DeleteEnvironmentVariablesCommand extends command<DeleteEnvironmentVariablesCommandInput, DeleteEnvironmentVariablesCommandOutput>(
  _ep0,
  _mw0,
  "DeleteEnvironmentVariables",
  DeleteEnvironmentVariables$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteEnvironmentVariablesRequest;
      output: {};
    };
    sdk: {
      input: DeleteEnvironmentVariablesCommandInput;
      output: DeleteEnvironmentVariablesCommandOutput;
    };
  };
}
