// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListEnvironmentVariablesRequest, ListEnvironmentVariablesResponse } from "../models/models_0";
import { ListEnvironmentVariables$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListEnvironmentVariablesCommand}.
 */
export interface ListEnvironmentVariablesCommandInput extends ListEnvironmentVariablesRequest {}
/**
 * @public
 *
 * The output of {@link ListEnvironmentVariablesCommand}.
 */
export interface ListEnvironmentVariablesCommandOutput extends ListEnvironmentVariablesResponse, __MetadataBearer {}

/**
 * <p>Returns a list of the environment variables for an environment of a Gen 3 app.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, ListEnvironmentVariablesCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, ListEnvironmentVariablesCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // ListEnvironmentVariablesRequest
 *   AppName: "STRING_VALUE", // required
 *   EnvironmentName: "STRING_VALUE", // required
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListEnvironmentVariablesCommand(input);
 * const response = await client.send(command);
 * // { // ListEnvironmentVariablesResponse
 * //   EnvironmentVariables: [ // EnvironmentVariableOutputList // required
 * //     { // EnvironmentVariableOutput
 * //       Key: "STRING_VALUE", // required
 * //       Value: "STRING_VALUE",
 * //       Type: "PLAINTEXT" || "SENSITIVE", // required
 * //       Comment: "STRING_VALUE",
 * //       SourceIntegrationArn: "STRING_VALUE",
 * //       Scope: "BUILD" || "RUNTIME" || "ALL" || "BACKEND",
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListEnvironmentVariablesCommandInput - {@link ListEnvironmentVariablesCommandInput}
 * @returns {@link ListEnvironmentVariablesCommandOutput}
 * @see {@link ListEnvironmentVariablesCommandInput} for command's `input` shape.
 * @see {@link ListEnvironmentVariablesCommandOutput} for command's `response` shape.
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
export class ListEnvironmentVariablesCommand extends command<ListEnvironmentVariablesCommandInput, ListEnvironmentVariablesCommandOutput>(
  _ep0,
  _mw0,
  "ListEnvironmentVariables",
  ListEnvironmentVariables$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListEnvironmentVariablesRequest;
      output: ListEnvironmentVariablesResponse;
    };
    sdk: {
      input: ListEnvironmentVariablesCommandInput;
      output: ListEnvironmentVariablesCommandOutput;
    };
  };
}
