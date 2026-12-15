// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetAgenticAccountSetupRequest, GetAgenticAccountSetupResult } from "../models/models_0";
import { GetAgenticAccountSetup$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetAgenticAccountSetupCommand}.
 */
export interface GetAgenticAccountSetupCommandInput extends GetAgenticAccountSetupRequest {}
/**
 * @public
 *
 * The output of {@link GetAgenticAccountSetupCommand}.
 */
export interface GetAgenticAccountSetupCommandOutput extends GetAgenticAccountSetupResult, __MetadataBearer {}

/**
 * <p>Describes the agentic setup of your account in the current Region. If you haven't set up your account, the status is <code>NOT_SET_UP</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, GetAgenticAccountSetupCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, GetAgenticAccountSetupCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = {};
 * const command = new GetAgenticAccountSetupCommand(input);
 * const response = await client.send(command);
 * // { // GetAgenticAccountSetupResult
 * //   AgenticAccountSetup: { // AgenticAccountSetup
 * //     Status: "NOT_SET_UP" || "SETTING_UP" || "READY" || "SETUP_FAILED" || "FAILED" || "UPDATING" || "UPDATE_FAILED", // required
 * //     ErrorCode: "INFERENCE_PROVIDER_ACCESS_DENIED" || "GATEWAY_FAILED" || "ROLE_NOT_ASSUMABLE" || "INSUFFICIENT_CAPACITY" || "UNKNOWN" || "INTERNAL_ERROR",
 * //     ErrorMessage: "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param GetAgenticAccountSetupCommandInput - {@link GetAgenticAccountSetupCommandInput}
 * @returns {@link GetAgenticAccountSetupCommandOutput}
 * @see {@link GetAgenticAccountSetupCommandInput} for command's `input` shape.
 * @see {@link GetAgenticAccountSetupCommandOutput} for command's `response` shape.
 * @see {@link WorkSpacesClientResolvedConfig | config} for WorkSpacesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The user is not authorized to access a resource.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled. Retry the request with exponential backoff.</p>
 *
 * @throws {@link WorkSpacesServiceException}
 * <p>Base exception class for all service exceptions from WorkSpaces service.</p>
 *
 *
 * @example Example – Checking the agentic setup status of an account
 * ```javascript
 * // The following example returns the agentic setup status of the calling account.
 * const input = { /* empty *\/ };
 * const command = new GetAgenticAccountSetupCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   AgenticAccountSetup: {
 *     Status: "READY"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetAgenticAccountSetupCommand extends command<GetAgenticAccountSetupCommandInput, GetAgenticAccountSetupCommandOutput>(
  _ep0,
  _mw0,
  "GetAgenticAccountSetup",
  GetAgenticAccountSetup$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: {};
      output: GetAgenticAccountSetupResult;
    };
    sdk: {
      input: GetAgenticAccountSetupCommandInput;
      output: GetAgenticAccountSetupCommandOutput;
    };
  };
}
