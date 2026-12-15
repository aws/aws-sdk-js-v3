// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { StartAgenticAccountSetupRequest, StartAgenticAccountSetupResult } from "../models/models_1";
import { StartAgenticAccountSetup$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StartAgenticAccountSetupCommand}.
 */
export interface StartAgenticAccountSetupCommandInput extends StartAgenticAccountSetupRequest {}
/**
 * @public
 *
 * The output of {@link StartAgenticAccountSetupCommand}.
 */
export interface StartAgenticAccountSetupCommandOutput extends StartAgenticAccountSetupResult, __MetadataBearer {}

/**
 * <p>Starts setting up Agentic WorkSpaces for your account in the current Region. Setup is asynchronous. To track its progress, call <code>GetAgenticAccountSetup</code>. If setup fails, this operation doesn't return an error. Instead, <code>GetAgenticAccountSetup</code> returns the <code>SETUP_FAILED</code> status.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, StartAgenticAccountSetupCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, StartAgenticAccountSetupCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // StartAgenticAccountSetupRequest
 *   ClientToken: "STRING_VALUE",
 * };
 * const command = new StartAgenticAccountSetupCommand(input);
 * const response = await client.send(command);
 * // { // StartAgenticAccountSetupResult
 * //   AgenticAccountSetup: { // AgenticAccountSetup
 * //     Status: "NOT_SET_UP" || "SETTING_UP" || "READY" || "SETUP_FAILED" || "FAILED" || "UPDATING" || "UPDATE_FAILED", // required
 * //     ErrorCode: "INFERENCE_PROVIDER_ACCESS_DENIED" || "GATEWAY_FAILED" || "ROLE_NOT_ASSUMABLE" || "INSUFFICIENT_CAPACITY" || "UNKNOWN" || "INTERNAL_ERROR",
 * //     ErrorMessage: "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param StartAgenticAccountSetupCommandInput - {@link StartAgenticAccountSetupCommandInput}
 * @returns {@link StartAgenticAccountSetupCommandOutput}
 * @see {@link StartAgenticAccountSetupCommandInput} for command's `input` shape.
 * @see {@link StartAgenticAccountSetupCommandOutput} for command's `response` shape.
 * @see {@link WorkSpacesClientResolvedConfig | config} for WorkSpacesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The user is not authorized to access a resource.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled. Retry the request with exponential backoff.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>Your request failed validation. Check the error message for the parameter that isn't valid.</p>
 *
 * @throws {@link WorkSpacesServiceException}
 * <p>Base exception class for all service exceptions from WorkSpaces service.</p>
 *
 *
 * @example Example – Setting up an account for Agentic WorkSpaces
 * ```javascript
 * // The following example starts agentic setup for the calling account. Setup runs asynchronously. To track its progress, call GetAgenticAccountSetup.
 * const input = {
 *   ClientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE11111"
 * };
 * const command = new StartAgenticAccountSetupCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   AgenticAccountSetup: {
 *     Status: "SETTING_UP"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class StartAgenticAccountSetupCommand extends command<StartAgenticAccountSetupCommandInput, StartAgenticAccountSetupCommandOutput>(
  _ep0,
  _mw0,
  "StartAgenticAccountSetup",
  StartAgenticAccountSetup$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StartAgenticAccountSetupRequest;
      output: StartAgenticAccountSetupResult;
    };
    sdk: {
      input: StartAgenticAccountSetupCommandInput;
      output: StartAgenticAccountSetupCommandOutput;
    };
  };
}
