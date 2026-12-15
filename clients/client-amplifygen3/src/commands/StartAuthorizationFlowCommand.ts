// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { StartAuthorizationFlowRequest, StartAuthorizationFlowResponse } from "../models/models_0";
import { StartAuthorizationFlow$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StartAuthorizationFlowCommand}.
 */
export interface StartAuthorizationFlowCommandInput extends StartAuthorizationFlowRequest {}
/**
 * @public
 *
 * The output of {@link StartAuthorizationFlowCommand}.
 */
export interface StartAuthorizationFlowCommandOutput extends StartAuthorizationFlowResponse, __MetadataBearer {}

/**
 * <p>Starts connecting a GitHub or GitLab account to your AWS account. The returned URL opens the Git provider page where you sign in and grant access. The AWS Management Console uses this operation when you connect a Git provider account.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, StartAuthorizationFlowCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, StartAuthorizationFlowCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // StartAuthorizationFlowRequest
 *   Provider: "GITHUB" || "GITLAB", // required
 *   RedirectUrl: "STRING_VALUE", // required
 * };
 * const command = new StartAuthorizationFlowCommand(input);
 * const response = await client.send(command);
 * // { // StartAuthorizationFlowResponse
 * //   GitProviderAuthorizationUrl: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param StartAuthorizationFlowCommandInput - {@link StartAuthorizationFlowCommandInput}
 * @returns {@link StartAuthorizationFlowCommandOutput}
 * @see {@link StartAuthorizationFlowCommandInput} for command's `input` shape.
 * @see {@link StartAuthorizationFlowCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal error occurred. Retry the request.</p>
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
export class StartAuthorizationFlowCommand extends command<StartAuthorizationFlowCommandInput, StartAuthorizationFlowCommandOutput>(
  _ep0,
  _mw0,
  "StartAuthorizationFlow",
  StartAuthorizationFlow$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StartAuthorizationFlowRequest;
      output: StartAuthorizationFlowResponse;
    };
    sdk: {
      input: StartAuthorizationFlowCommandInput;
      output: StartAuthorizationFlowCommandOutput;
    };
  };
}
