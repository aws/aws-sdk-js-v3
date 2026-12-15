// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  GetAgenticWorkspaceConfigurationRequest,
  GetAgenticWorkspaceConfigurationResult,
} from "../models/models_0";
import { GetAgenticWorkspaceConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetAgenticWorkspaceConfigurationCommand}.
 */
export interface GetAgenticWorkspaceConfigurationCommandInput extends GetAgenticWorkspaceConfigurationRequest {}
/**
 * @public
 *
 * The output of {@link GetAgenticWorkspaceConfigurationCommand}.
 */
export interface GetAgenticWorkspaceConfigurationCommandOutput extends GetAgenticWorkspaceConfigurationResult, __MetadataBearer {}

/**
 * <p>Describes the agentic configuration of the specified WorkSpace, including its models, agent runtime, connectors, contexts, enforced policies, and agent health.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, GetAgenticWorkspaceConfigurationCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, GetAgenticWorkspaceConfigurationCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // GetAgenticWorkspaceConfigurationRequest
 *   WorkspaceId: "STRING_VALUE", // required
 * };
 * const command = new GetAgenticWorkspaceConfigurationCommand(input);
 * const response = await client.send(command);
 * // { // GetAgenticWorkspaceConfigurationResult
 * //   AgenticWorkspaceConfiguration: { // AgenticWorkspaceConfiguration
 * //     Models: [ // WorkspaceModelList // required
 * //       { // WorkspaceModel
 * //         Id: "STRING_VALUE", // required
 * //         Name: "STRING_VALUE", // required
 * //       },
 * //     ],
 * //     AgentRuntime: { // WorkspaceAgentRuntime
 * //       Id: "STRING_VALUE", // required
 * //       Name: "STRING_VALUE", // required
 * //     },
 * //     Connectors: [ // WorkspaceAgenticConnectorList
 * //       { // WorkspaceAgenticConnector
 * //         Id: "STRING_VALUE", // required
 * //         Name: "STRING_VALUE", // required
 * //       },
 * //     ],
 * //     Contexts: [ // WorkspaceAgenticContextList
 * //       { // WorkspaceAgenticContext
 * //         Id: "STRING_VALUE", // required
 * //         Name: "STRING_VALUE", // required
 * //         ContextType: "STEERING" || "SKILL" || "WORKFLOW", // required
 * //         FileName: "STRING_VALUE", // required
 * //       },
 * //     ],
 * //     WorkspaceEnforcedPolicy: { // WorkspaceEnforcedPolicyAssociation
 * //       PolicyId: "STRING_VALUE", // required
 * //       SyncStatus: "PENDING_UPDATE" || "IN_SYNC" || "FAILED",
 * //       ErrorCode: "POLICY_APPLY_FAILED",
 * //       ErrorMessage: "STRING_VALUE",
 * //     },
 * //     AgentEnforcedPolicy: { // AgentEnforcedPolicyAssociation
 * //       PolicyId: "STRING_VALUE", // required
 * //       SyncStatus: "PENDING_UPDATE" || "IN_SYNC" || "FAILED",
 * //       ErrorCode: "POLICY_APPLY_FAILED",
 * //       ErrorMessage: "STRING_VALUE",
 * //     },
 * //     AgenticRuntimeState: { // AgenticRuntimeState
 * //       Status: "AVAILABLE" || "PENDING" || "IMPAIRED" || "ERROR" || "UNKNOWN", // required
 * //       ErrorCode: "BOOT" || "INSTALL" || "RECONCILE" || "SELF_UPDATE" || "ROLLBACK" || "AGENT_UPDATE_REQUIRED" || "CREDENTIAL_REFRESH_FAILING" || "PERMISSION_DENIED" || "SESSION_CAPACITY_EXHAUSTED" || "BOOT_TIMED_OUT" || "RECONCILE_TIMED_OUT" || "CODING_AGENT_BINARY_MISSING" || "CODING_AGENT_BINARY_CORRUPT" || "CREDENTIALS_EXPIRED" || "CONFIG_APPLY_FAILED" || "DCV_CHANNEL_UNAVAILABLE" || "WORKSPACE_NOT_RUNNING" || "AGENT_UNREACHABLE",
 * //       ErrorMessage: "STRING_VALUE",
 * //     },
 * //     AgenticManagementMode: "SELF_MANAGED" || "AMAZON_MANAGED",
 * //   },
 * // };
 *
 * ```
 *
 * @param GetAgenticWorkspaceConfigurationCommandInput - {@link GetAgenticWorkspaceConfigurationCommandInput}
 * @returns {@link GetAgenticWorkspaceConfigurationCommandOutput}
 * @see {@link GetAgenticWorkspaceConfigurationCommandInput} for command's `input` shape.
 * @see {@link GetAgenticWorkspaceConfigurationCommandOutput} for command's `response` shape.
 * @see {@link WorkSpacesClientResolvedConfig | config} for WorkSpacesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The user is not authorized to access a resource.</p>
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
 * @example Example – Getting the agentic configuration of a WorkSpace
 * ```javascript
 * // The following example gets the models, agent runtime, connectors, contexts, enforced policies, and agent health of a WorkSpace.
 * const input = {
 *   WorkspaceId: "ws-dk1example1"
 * };
 * const command = new GetAgenticWorkspaceConfigurationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   AgenticWorkspaceConfiguration: {
 *     AgentEnforcedPolicy: {
 *       PolicyId: "wsae-a1b2c3d4",
 *       SyncStatus: "IN_SYNC"
 *     },
 *     AgentRuntime: {
 *       Id: "wsart-claudecode",
 *       Name: "Claude Code"
 *     },
 *     AgenticRuntimeState: {
 *       Status: "AVAILABLE"
 *     },
 *     Connectors: [
 *       {
 *         Id: "wsacn-github",
 *         Name: "github"
 *       }
 *     ],
 *     Contexts: [
 *       {
 *         ContextType: "STEERING",
 *         FileName: "coding-standards.md",
 *         Id: "wsactx-a1b2c3d4",
 *         Name: "coding-standards"
 *       }
 *     ],
 *     Models: [
 *       {
 *         Id: "anthropic.claude-sonnet-5-5",
 *         Name: "Claude Sonnet 5.5"
 *       }
 *     ],
 *     WorkspaceEnforcedPolicy: {
 *       PolicyId: "wsep-a1b2c3d4",
 *       SyncStatus: "IN_SYNC"
 *     }
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetAgenticWorkspaceConfigurationCommand extends command<GetAgenticWorkspaceConfigurationCommandInput, GetAgenticWorkspaceConfigurationCommandOutput>(
  _ep0,
  _mw0,
  "GetAgenticWorkspaceConfiguration",
  GetAgenticWorkspaceConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetAgenticWorkspaceConfigurationRequest;
      output: GetAgenticWorkspaceConfigurationResult;
    };
    sdk: {
      input: GetAgenticWorkspaceConfigurationCommandInput;
      output: GetAgenticWorkspaceConfigurationCommandOutput;
    };
  };
}
