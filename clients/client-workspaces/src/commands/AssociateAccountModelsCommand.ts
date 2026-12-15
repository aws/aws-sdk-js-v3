// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { AssociateAccountModelsRequest, AssociateAccountModelsResult } from "../models/models_0";
import { AssociateAccountModels$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AssociateAccountModelsCommand}.
 */
export interface AssociateAccountModelsCommandInput extends AssociateAccountModelsRequest {}
/**
 * @public
 *
 * The output of {@link AssociateAccountModelsCommand}.
 */
export interface AssociateAccountModelsCommandOutput extends AssociateAccountModelsResult, __MetadataBearer {}

/**
 * <p>Adds models from the supported model catalog to your account's model list. The operation ignores models that are already on the list. You can specify up to 25 models in a request. If a model isn't in the supported model catalog, the operation returns an error. If the request would exceed the maximum number of models on your account's model list, the operation returns <code>ServiceQuotaExceededException</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, AssociateAccountModelsCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, AssociateAccountModelsCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // AssociateAccountModelsRequest
 *   ModelIds: [ // AccountModelIdList // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new AssociateAccountModelsCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param AssociateAccountModelsCommandInput - {@link AssociateAccountModelsCommandInput}
 * @returns {@link AssociateAccountModelsCommandOutput}
 * @see {@link AssociateAccountModelsCommandInput} for command's `input` shape.
 * @see {@link AssociateAccountModelsCommandOutput} for command's `response` shape.
 * @see {@link WorkSpacesClientResolvedConfig | config} for WorkSpacesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The user is not authorized to access a resource.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of a resource, for example because a name is already in use or the resource is still in use. Resolve the conflict, and then retry your request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The resource could not be found.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request would exceed a service quota. Request a quota increase or reduce the number of resources in your request.</p>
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
 * @example Example – Adding models to an account's model list
 * ```javascript
 * // The following example adds three models to the account's model list.
 * const input = {
 *   ModelIds: [
 *     "anthropic.claude-sonnet-5-5",
 *     "anthropic.claude-opus-5-5",
 *     "anthropic.claude-haiku-5-5"
 *   ]
 * };
 * const command = new AssociateAccountModelsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class AssociateAccountModelsCommand extends command<AssociateAccountModelsCommandInput, AssociateAccountModelsCommandOutput>(
  _ep0,
  _mw0,
  "AssociateAccountModels",
  AssociateAccountModels$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AssociateAccountModelsRequest;
      output: {};
    };
    sdk: {
      input: AssociateAccountModelsCommandInput;
      output: AssociateAccountModelsCommandOutput;
    };
  };
}
