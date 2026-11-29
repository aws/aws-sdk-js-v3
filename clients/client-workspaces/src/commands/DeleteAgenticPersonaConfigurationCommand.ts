// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DeleteAgenticPersonaConfigurationRequest,
  DeleteAgenticPersonaConfigurationResult,
} from "../models/models_0";
import { DeleteAgenticPersonaConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteAgenticPersonaConfigurationCommand}.
 */
export interface DeleteAgenticPersonaConfigurationCommandInput extends DeleteAgenticPersonaConfigurationRequest {}
/**
 * @public
 *
 * The output of {@link DeleteAgenticPersonaConfigurationCommand}.
 */
export interface DeleteAgenticPersonaConfigurationCommandOutput extends DeleteAgenticPersonaConfigurationResult, __MetadataBearer {}

/**
 * <p>Deletes an agentic persona configuration. You can't undo this action. Deleting a persona configuration doesn't affect WorkSpaces that you already created with it. If another request is already deleting the persona configuration, the operation returns <code>ConflictException</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, DeleteAgenticPersonaConfigurationCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, DeleteAgenticPersonaConfigurationCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // DeleteAgenticPersonaConfigurationRequest
 *   AgenticPersonaConfigurationId: "STRING_VALUE", // required
 * };
 * const command = new DeleteAgenticPersonaConfigurationCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteAgenticPersonaConfigurationCommandInput - {@link DeleteAgenticPersonaConfigurationCommandInput}
 * @returns {@link DeleteAgenticPersonaConfigurationCommandOutput}
 * @see {@link DeleteAgenticPersonaConfigurationCommandInput} for command's `input` shape.
 * @see {@link DeleteAgenticPersonaConfigurationCommandOutput} for command's `response` shape.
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
 * @example Example – Deleting a persona configuration
 * ```javascript
 * // The following example deletes a persona configuration.
 * const input = {
 *   AgenticPersonaConfigurationId: "wsapc-a1b2c3d4"
 * };
 * const command = new DeleteAgenticPersonaConfigurationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteAgenticPersonaConfigurationCommand extends command<DeleteAgenticPersonaConfigurationCommandInput, DeleteAgenticPersonaConfigurationCommandOutput>(
  _ep0,
  _mw0,
  "DeleteAgenticPersonaConfiguration",
  DeleteAgenticPersonaConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteAgenticPersonaConfigurationRequest;
      output: {};
    };
    sdk: {
      input: DeleteAgenticPersonaConfigurationCommandInput;
      output: DeleteAgenticPersonaConfigurationCommandOutput;
    };
  };
}
