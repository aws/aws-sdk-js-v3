// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DisassociateAccountModelsRequest, DisassociateAccountModelsResult } from "../models/models_0";
import { DisassociateAccountModels$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DisassociateAccountModelsCommand}.
 */
export interface DisassociateAccountModelsCommandInput extends DisassociateAccountModelsRequest {}
/**
 * @public
 *
 * The output of {@link DisassociateAccountModelsCommand}.
 */
export interface DisassociateAccountModelsCommandOutput extends DisassociateAccountModelsResult, __MetadataBearer {}

/**
 * <p>Removes models from your account's model list. The operation ignores models that aren't on the list. WorkSpaces and persona configurations that use a removed model continue to reference it in their configuration, but the service blocks requests to the model. Your account must keep at least one model. If the request would remove the last model, the operation returns <code>ValidationException</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, DisassociateAccountModelsCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, DisassociateAccountModelsCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // DisassociateAccountModelsRequest
 *   ModelIds: [ // AccountModelIdList // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new DisassociateAccountModelsCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DisassociateAccountModelsCommandInput - {@link DisassociateAccountModelsCommandInput}
 * @returns {@link DisassociateAccountModelsCommandOutput}
 * @see {@link DisassociateAccountModelsCommandInput} for command's `input` shape.
 * @see {@link DisassociateAccountModelsCommandOutput} for command's `response` shape.
 * @see {@link WorkSpacesClientResolvedConfig | config} for WorkSpacesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The user is not authorized to access a resource.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of a resource, for example because a name is already in use or the resource is still in use. Resolve the conflict, and then retry your request.</p>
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
 * @example Example – Removing models from an account
 * ```javascript
 * // The following example removes two models from the account's model list.
 * const input = {
 *   ModelIds: [
 *     "anthropic.claude-opus-5-5",
 *     "anthropic.claude-haiku-5-5"
 *   ]
 * };
 * const command = new DisassociateAccountModelsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DisassociateAccountModelsCommand extends command<DisassociateAccountModelsCommandInput, DisassociateAccountModelsCommandOutput>(
  _ep0,
  _mw0,
  "DisassociateAccountModels",
  DisassociateAccountModels$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DisassociateAccountModelsRequest;
      output: {};
    };
    sdk: {
      input: DisassociateAccountModelsCommandInput;
      output: DisassociateAccountModelsCommandOutput;
    };
  };
}
