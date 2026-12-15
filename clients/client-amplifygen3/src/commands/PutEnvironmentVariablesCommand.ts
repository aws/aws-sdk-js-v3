// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutEnvironmentVariablesRequest, PutEnvironmentVariablesResponse } from "../models/models_0";
import { PutEnvironmentVariables$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutEnvironmentVariablesCommand}.
 */
export interface PutEnvironmentVariablesCommandInput extends PutEnvironmentVariablesRequest {}
/**
 * @public
 *
 * The output of {@link PutEnvironmentVariablesCommand}.
 */
export interface PutEnvironmentVariablesCommandOutput extends PutEnvironmentVariablesResponse, __MetadataBearer {}

/**
 * <p>Updates environment variables for an environment of a Gen 3 app.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, PutEnvironmentVariablesCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, PutEnvironmentVariablesCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // PutEnvironmentVariablesRequest
 *   AppName: "STRING_VALUE", // required
 *   EnvironmentName: "STRING_VALUE", // required
 *   EnvironmentVariables: [ // EnvironmentVariableInputList // required
 *     { // EnvironmentVariableInput
 *       Key: "STRING_VALUE", // required
 *       Value: "STRING_VALUE", // required
 *       Type: "PLAINTEXT" || "SENSITIVE", // required
 *       Comment: "STRING_VALUE",
 *       Scope: "BUILD" || "RUNTIME" || "ALL" || "BACKEND",
 *     },
 *   ],
 * };
 * const command = new PutEnvironmentVariablesCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param PutEnvironmentVariablesCommandInput - {@link PutEnvironmentVariablesCommandInput}
 * @returns {@link PutEnvironmentVariablesCommandOutput}
 * @see {@link PutEnvironmentVariablesCommandInput} for command's `input` shape.
 * @see {@link PutEnvironmentVariablesCommandOutput} for command's `response` shape.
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
export class PutEnvironmentVariablesCommand extends command<PutEnvironmentVariablesCommandInput, PutEnvironmentVariablesCommandOutput>(
  _ep0,
  _mw0,
  "PutEnvironmentVariables",
  PutEnvironmentVariables$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutEnvironmentVariablesRequest;
      output: {};
    };
    sdk: {
      input: PutEnvironmentVariablesCommandInput;
      output: PutEnvironmentVariablesCommandOutput;
    };
  };
}
