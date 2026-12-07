// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  CreateAgenticPersonaConfigurationRequest,
  CreateAgenticPersonaConfigurationResult,
} from "../models/models_0";
import { CreateAgenticPersonaConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateAgenticPersonaConfigurationCommand}.
 */
export interface CreateAgenticPersonaConfigurationCommandInput extends CreateAgenticPersonaConfigurationRequest {}
/**
 * @public
 *
 * The output of {@link CreateAgenticPersonaConfigurationCommand}.
 */
export interface CreateAgenticPersonaConfigurationCommandOutput extends CreateAgenticPersonaConfigurationResult, __MetadataBearer {}

/**
 * <p>Creates an Amazon WorkSpaces agentic persona configuration with the specified models, connectors, contexts, and enforced policies. The name must be unique among the persona configurations in your account.</p>
 *          <p>If the name is in use, the operation returns <code>ConflictException</code>, and its <code>ResourceId</code> identifies the existing persona configuration. If you exceed the persona or tag limit, it returns <code>ServiceQuotaExceededException</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, CreateAgenticPersonaConfigurationCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, CreateAgenticPersonaConfigurationCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // CreateAgenticPersonaConfigurationRequest
 *   ClientToken: "STRING_VALUE",
 *   Name: "STRING_VALUE", // required
 *   Description: "STRING_VALUE",
 *   ModelIds: [ // AgenticModelIdList // required
 *     "STRING_VALUE",
 *   ],
 *   AgenticConnectorIds: [ // AgenticConnectorIdList
 *     "STRING_VALUE",
 *   ],
 *   AgenticContextIds: [ // AgenticContextIdList
 *     "STRING_VALUE",
 *   ],
 *   WorkspaceEnforcedPolicyId: "STRING_VALUE",
 *   AgentEnforcedPolicyId: "STRING_VALUE",
 *   AgenticManagementMode: "SELF_MANAGED" || "AMAZON_MANAGED",
 *   Tags: [ // TagList
 *     { // Tag
 *       Key: "STRING_VALUE", // required
 *       Value: "STRING_VALUE",
 *     },
 *   ],
 * };
 * const command = new CreateAgenticPersonaConfigurationCommand(input);
 * const response = await client.send(command);
 * // { // CreateAgenticPersonaConfigurationResult
 * //   AgenticPersonaConfigurationId: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param CreateAgenticPersonaConfigurationCommandInput - {@link CreateAgenticPersonaConfigurationCommandInput}
 * @returns {@link CreateAgenticPersonaConfigurationCommandOutput}
 * @see {@link CreateAgenticPersonaConfigurationCommandInput} for command's `input` shape.
 * @see {@link CreateAgenticPersonaConfigurationCommandOutput} for command's `response` shape.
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
 * @example Example – Creating a persona configuration
 * ```javascript
 * // The following example creates a persona configuration with two models, a connector, a context, and both enforced policies.
 * const input = {
 *   AgentEnforcedPolicyId: "wsae-a1b2c3d4",
 *   AgenticConnectorIds: [
 *     "wsacn-github"
 *   ],
 *   AgenticContextIds: [
 *     "wsactx-a1b2c3d4"
 *   ],
 *   ClientToken: "a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   Description: "Persona for backend developers.",
 *   ModelIds: [
 *     "anthropic.claude-sonnet-5-5",
 *     "anthropic.claude-opus-5-5"
 *   ],
 *   Name: "backend-developer",
 *   Tags: [
 *     {
 *       Key: "team",
 *       Value: "platform"
 *     }
 *   ],
 *   WorkspaceEnforcedPolicyId: "wsep-a1b2c3d4"
 * };
 * const command = new CreateAgenticPersonaConfigurationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   AgenticPersonaConfigurationId: "wsapc-a1b2c3d4"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateAgenticPersonaConfigurationCommand extends command<CreateAgenticPersonaConfigurationCommandInput, CreateAgenticPersonaConfigurationCommandOutput>(
  _ep0,
  _mw0,
  "CreateAgenticPersonaConfiguration",
  CreateAgenticPersonaConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateAgenticPersonaConfigurationRequest;
      output: CreateAgenticPersonaConfigurationResult;
    };
    sdk: {
      input: CreateAgenticPersonaConfigurationCommandInput;
      output: CreateAgenticPersonaConfigurationCommandOutput;
    };
  };
}
