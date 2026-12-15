// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  BatchGetAgenticPersonaConfigurationRequest,
  BatchGetAgenticPersonaConfigurationResult,
} from "../models/models_0";
import { BatchGetAgenticPersonaConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link BatchGetAgenticPersonaConfigurationCommand}.
 */
export interface BatchGetAgenticPersonaConfigurationCommandInput extends BatchGetAgenticPersonaConfigurationRequest {}
/**
 * @public
 *
 * The output of {@link BatchGetAgenticPersonaConfigurationCommand}.
 */
export interface BatchGetAgenticPersonaConfigurationCommandOutput extends BatchGetAgenticPersonaConfigurationResult, __MetadataBearer {}

/**
 * <p>Describes the specified agentic persona configurations. If you don't have permission to describe any one of the specified persona configurations, the operation returns <code>AccessDeniedException</code> and no results.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, BatchGetAgenticPersonaConfigurationCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, BatchGetAgenticPersonaConfigurationCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // BatchGetAgenticPersonaConfigurationRequest
 *   AgenticPersonaConfigurationIds: [ // AgenticPersonaConfigurationLookupIdList // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new BatchGetAgenticPersonaConfigurationCommand(input);
 * const response = await client.send(command);
 * // { // BatchGetAgenticPersonaConfigurationResult
 * //   AgenticPersonaConfigurations: [ // AgenticPersonaConfigurationList // required
 * //     { // AgenticPersonaConfiguration
 * //       Id: "STRING_VALUE", // required
 * //       Name: "STRING_VALUE", // required
 * //       Description: "STRING_VALUE",
 * //       AgentRuntimeId: "STRING_VALUE", // required
 * //       ModelIds: [ // AgenticModelIdList // required
 * //         "STRING_VALUE",
 * //       ],
 * //       AgenticConnectorIds: [ // AgenticConnectorIdList
 * //         "STRING_VALUE",
 * //       ],
 * //       AgenticContextIds: [ // AgenticContextIdList
 * //         "STRING_VALUE",
 * //       ],
 * //       CreatedAt: new Date("TIMESTAMP"), // required
 * //       WorkspaceEnforcedPolicyId: "STRING_VALUE",
 * //       AgentEnforcedPolicyId: "STRING_VALUE",
 * //       AgenticManagementMode: "SELF_MANAGED" || "AMAZON_MANAGED",
 * //     },
 * //   ],
 * //   Errors: [ // AgenticPersonaConfigurationErrorList // required
 * //     { // AgenticPersonaConfigurationError
 * //       AgenticPersonaConfigurationId: "STRING_VALUE", // required
 * //       ErrorCode: "NOT_FOUND", // required
 * //       Message: "STRING_VALUE", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param BatchGetAgenticPersonaConfigurationCommandInput - {@link BatchGetAgenticPersonaConfigurationCommandInput}
 * @returns {@link BatchGetAgenticPersonaConfigurationCommandOutput}
 * @see {@link BatchGetAgenticPersonaConfigurationCommandInput} for command's `input` shape.
 * @see {@link BatchGetAgenticPersonaConfigurationCommandOutput} for command's `response` shape.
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
 * @example Example – Getting a persona configuration
 * ```javascript
 * // The following example gets a persona configuration.
 * const input = {
 *   AgenticPersonaConfigurationIds: [
 *     "wsapc-a1b2c3d4"
 *   ]
 * };
 * const command = new BatchGetAgenticPersonaConfigurationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   AgenticPersonaConfigurations: [
 *     {
 *       AgentEnforcedPolicyId: "wsae-a1b2c3d4",
 *       AgentRuntimeId: "wsart-claudecode",
 *       AgenticConnectorIds: [
 *         "wsacn-github"
 *       ],
 *       AgenticContextIds: [
 *         "wsactx-a1b2c3d4"
 *       ],
 *       CreatedAt: "2026-11-01T17:00:00Z",
 *       Description: "Persona for backend developers.",
 *       Id: "wsapc-a1b2c3d4",
 *       ModelIds: [
 *         "anthropic.claude-sonnet-5-5",
 *         "anthropic.claude-opus-5-5"
 *       ],
 *       Name: "backend-developer",
 *       WorkspaceEnforcedPolicyId: "wsep-a1b2c3d4"
 *     }
 *   ],
 *   Errors:   []
 * }
 * *\/
 * ```
 *
 * @public
 */
export class BatchGetAgenticPersonaConfigurationCommand extends command<BatchGetAgenticPersonaConfigurationCommandInput, BatchGetAgenticPersonaConfigurationCommandOutput>(
  _ep0,
  _mw0,
  "BatchGetAgenticPersonaConfiguration",
  BatchGetAgenticPersonaConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: BatchGetAgenticPersonaConfigurationRequest;
      output: BatchGetAgenticPersonaConfigurationResult;
    };
    sdk: {
      input: BatchGetAgenticPersonaConfigurationCommandInput;
      output: BatchGetAgenticPersonaConfigurationCommandOutput;
    };
  };
}
