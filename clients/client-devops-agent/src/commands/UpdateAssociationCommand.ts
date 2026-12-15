// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateAssociationInput, UpdateAssociationOutput } from "../models/models_0";
import { UpdateAssociation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateAssociationCommand}.
 */
export interface UpdateAssociationCommandInput extends UpdateAssociationInput {}
/**
 * @public
 *
 * The output of {@link UpdateAssociationCommand}.
 */
export interface UpdateAssociationCommandOutput extends UpdateAssociationOutput, __MetadataBearer {}

/**
 * <p>Partially updates the configuration of an existing service association for an AgentSpace. Present fields are fully replaced; absent fields are left unchanged. Returns 200 OK on success.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { DevOpsAgentClient, UpdateAssociationCommand } from "@aws-sdk/client-devops-agent"; // ES Modules import
 * // const { DevOpsAgentClient, UpdateAssociationCommand } = require("@aws-sdk/client-devops-agent"); // CommonJS import
 * // import type { DevOpsAgentClientConfig } from "@aws-sdk/client-devops-agent";
 * const config = {}; // type is DevOpsAgentClientConfig
 * const client = new DevOpsAgentClient(config);
 * const input = { // UpdateAssociationInput
 *   agentSpaceId: "STRING_VALUE", // required
 *   associationId: "STRING_VALUE", // required
 *   configuration: { // ServiceConfiguration Union: only one key present
 *     sourceAws: { // SourceAwsConfiguration
 *       accountId: "STRING_VALUE", // required
 *       accountType: "source", // required
 *       assumableRoleArn: "STRING_VALUE", // required
 *       externalId: "STRING_VALUE",
 *       agentElevatedRoleArn: "STRING_VALUE",
 *       agentElevatedRoleArnStatus: "valid" || "invalid" || "pending-confirmation",
 *     },
 *     sourceAwsOrg: { // SourceAwsOrgConfiguration
 *       accountType: "source", // required
 *       organizationalUnit: { // SourceAwsOrgUnit
 *         organizationalUnitId: "STRING_VALUE", // required
 *         accountIds: [ // AccountIdList
 *           "STRING_VALUE",
 *         ],
 *       },
 *       deploymentState: { // OrgSourceDeploymentState
 *         deployedAccountCount: Number("int"),
 *         issues: [ // OrgSourceIssueList
 *           { // OrgSourceIssue
 *             reasonCode: "accountSuspended" || "accountNotInScope" || "managementAccountNotSupported" || "stackInstanceInoperable" || "accessDenied" || "deploymentFailed" || "secondaryAccountLimitExceeded", // required
 *             accountCount: Number("int"), // required
 *             accountIds: [ // required
 *               "STRING_VALUE",
 *             ],
 *             message: "STRING_VALUE",
 *           },
 *         ],
 *         lastEvaluatedAt: new Date("TIMESTAMP"),
 *       },
 *     },
 *     aws: { // AWSConfiguration
 *       assumableRoleArn: "STRING_VALUE", // required
 *       accountId: "STRING_VALUE", // required
 *       accountType: "monitor", // required
 *       agentElevatedRoleArn: "STRING_VALUE",
 *       agentElevatedRoleArnStatus: "valid" || "invalid" || "pending-confirmation",
 *       serviceManagementRoleArn: "STRING_VALUE",
 *     },
 *     github: { // GitHubConfiguration
 *       repoName: "STRING_VALUE", // required
 *       repoId: "STRING_VALUE", // required
 *       owner: "STRING_VALUE", // required
 *       ownerType: "organization" || "user", // required
 *       instanceIdentifier: "STRING_VALUE",
 *       runtimeRoleArn: "STRING_VALUE",
 *       releaseManagementAssociationId: "STRING_VALUE",
 *     },
 *     slack: { // SlackConfiguration
 *       workspaceId: "STRING_VALUE", // required
 *       workspaceName: "STRING_VALUE", // required
 *       transmissionTarget: { // SlackTransmissionTarget
 *         opsOncallTarget: { // SlackChannel
 *           channelName: "STRING_VALUE",
 *           channelId: "STRING_VALUE", // required
 *         },
 *         opsSRETarget: {
 *           channelName: "STRING_VALUE",
 *           channelId: "STRING_VALUE", // required
 *         },
 *       },
 *       bidirectional: { // SlackBidirectionalConfiguration
 *         roleArn: "STRING_VALUE", // required
 *         enabled: true || false,
 *       },
 *     },
 *     dynatrace: { // DynatraceConfiguration
 *       envId: "STRING_VALUE", // required
 *       resources: [ // DynatraceResourceList
 *         "STRING_VALUE",
 *       ],
 *     },
 *     servicenow: { // ServiceNowConfiguration
 *       instanceId: "STRING_VALUE",
 *       authScopes: [ // ServiceNowAuthenticationScopeList
 *         "STRING_VALUE",
 *       ],
 *     },
 *     mcpservernewrelic: { // MCPServerNewRelicConfiguration
 *       accountId: "STRING_VALUE", // required
 *       endpoint: "STRING_VALUE", // required
 *     },
 *     mcpserverdatadog: { // MCPServerDatadogConfiguration
 *       enabledElevatedTools: [ // MCPToolDetailsList
 *         { // MCPToolDetail
 *           name: "STRING_VALUE", // required
 *           toolClassification: "READ_ONLY" || "MUTATIVE" || "DESTRUCTIVE",
 *         },
 *       ],
 *     },
 *     mcpserver: { // MCPServerConfiguration
 *       tools: [ // MCPToolsList // required
 *         "STRING_VALUE",
 *       ],
 *       toolDetails: [
 *         {
 *           name: "STRING_VALUE", // required
 *           toolClassification: "READ_ONLY" || "MUTATIVE" || "DESTRUCTIVE",
 *         },
 *       ],
 *     },
 *     gitlab: { // GitLabConfiguration
 *       projectId: "STRING_VALUE", // required
 *       projectPath: "STRING_VALUE", // required
 *       instanceIdentifier: "STRING_VALUE",
 *       runtimeRoleArn: "STRING_VALUE",
 *       releaseManagementAssociationId: "STRING_VALUE",
 *     },
 *     mcpserversplunk: {},
 *     eventChannel: {},
 *     azure: { // AzureConfiguration
 *       subscriptionId: "STRING_VALUE", // required
 *     },
 *     azuredevops: { // AzureDevOpsConfiguration
 *       organizationName: "STRING_VALUE", // required
 *       projectId: "STRING_VALUE", // required
 *       projectName: "STRING_VALUE", // required
 *     },
 *     mcpservergrafana: { // MCPServerGrafanaConfiguration
 *       endpoint: "STRING_VALUE", // required
 *       organizationId: "STRING_VALUE",
 *       tools: [
 *         "STRING_VALUE",
 *       ],
 *       enabledElevatedTools: [
 *         {
 *           name: "STRING_VALUE", // required
 *           toolClassification: "READ_ONLY" || "MUTATIVE" || "DESTRUCTIVE",
 *         },
 *       ],
 *     },
 *     pagerduty: { // PagerDutyConfiguration
 *       services: [ // PagerDutyServicesList // required
 *         "STRING_VALUE",
 *       ],
 *       customerEmail: "STRING_VALUE", // required
 *     },
 *     mcpserversigv4: { // MCPServerSigV4Configuration
 *       tools: [ // required
 *         "STRING_VALUE",
 *       ],
 *       toolDetails: [
 *         {
 *           name: "STRING_VALUE", // required
 *           toolClassification: "READ_ONLY" || "MUTATIVE" || "DESTRUCTIVE",
 *         },
 *       ],
 *     },
 *     remoteagent: {},
 *     remoteagentsigv4: {},
 *     msteams: { // MSTeamsConfiguration
 *       teamId: "STRING_VALUE", // required
 *       teamName: "STRING_VALUE", // required
 *       transmissionTarget: { // MSTeamsTransmissionTarget
 *         opsOncallTarget: { // MSTeamsChannel
 *           channelName: "STRING_VALUE", // required
 *           channelId: "STRING_VALUE", // required
 *         },
 *         opsSRETarget: {
 *           channelName: "STRING_VALUE", // required
 *           channelId: "STRING_VALUE", // required
 *         },
 *       },
 *       bidirectional: { // MSTeamsBidirectionalConfiguration
 *         roleArn: "STRING_VALUE", // required
 *         enabled: true || false,
 *       },
 *     },
 *     agentspace: { // AgentSpaceConfiguration
 *       targetAgentSpaceArn: "STRING_VALUE", // required
 *       relationshipType: "lead" || "member" || "dependency" || "consumer", // required
 *       targetAgentSpaceName: "STRING_VALUE",
 *       targetAgentSpaceDescription: "STRING_VALUE",
 *     },
 *     releaseManagement: { // ReleaseManagementConfiguration
 *       name: "STRING_VALUE", // required
 *       networkAccess: { // NetworkAccessConfiguration Union: only one key present
 *         privateAccess: { // PrivateNetworkAccess
 *           privateConnectionName: "STRING_VALUE", // required
 *           runtimeRoleArn: "STRING_VALUE", // required
 *         },
 *       },
 *     },
 *   },
 *   capabilities: { // AssociationCapabilities
 *     "<keys>": { // CapabilityConfiguration
 *       enabled: true || false,
 *       triggerFilterGroups: [ // TriggerFilterGroups
 *         { // TriggerFilterGroup
 *           events: [ // TriggerEventList
 *             "PULL_REQUEST_READY_FOR_REVIEW" || "PULL_REQUEST_DRAFT",
 *           ],
 *           targetBranches: { // PatternFilter
 *             patterns: [ // TriggerRegexPatternList // required
 *               "STRING_VALUE",
 *             ],
 *           },
 *         },
 *       ],
 *     },
 *   },
 *   notificationPolicy: { // NotificationPolicy
 *     delivery: "ENABLED" || "DISABLED",
 *     filter: { // NotificationFilter
 *       priorities: [ // NotificationFilterPriorityList
 *         "CRITICAL" || "HIGH" || "MEDIUM" || "LOW" || "MINIMAL",
 *       ],
 *       sourceAssociationIds: [ // NotificationFilterAssociationIdList
 *         "STRING_VALUE",
 *       ],
 *       excludedTriageOutcomes: [ // NotificationFilterTriageOutcomeList
 *         "LINKED" || "SKIPPED",
 *       ],
 *     },
 *   },
 * };
 * const command = new UpdateAssociationCommand(input);
 * const response = await client.send(command);
 * // { // UpdateAssociationOutput
 * //   association: { // Association
 * //     agentSpaceId: "STRING_VALUE", // required
 * //     createdAt: new Date("TIMESTAMP"), // required
 * //     updatedAt: new Date("TIMESTAMP"), // required
 * //     status: "valid" || "invalid" || "pending-confirmation",
 * //     associationId: "STRING_VALUE", // required
 * //     serviceId: "STRING_VALUE", // required
 * //     configuration: { // ServiceConfiguration Union: only one key present
 * //       sourceAws: { // SourceAwsConfiguration
 * //         accountId: "STRING_VALUE", // required
 * //         accountType: "source", // required
 * //         assumableRoleArn: "STRING_VALUE", // required
 * //         externalId: "STRING_VALUE",
 * //         agentElevatedRoleArn: "STRING_VALUE",
 * //         agentElevatedRoleArnStatus: "valid" || "invalid" || "pending-confirmation",
 * //       },
 * //       sourceAwsOrg: { // SourceAwsOrgConfiguration
 * //         accountType: "source", // required
 * //         organizationalUnit: { // SourceAwsOrgUnit
 * //           organizationalUnitId: "STRING_VALUE", // required
 * //           accountIds: [ // AccountIdList
 * //             "STRING_VALUE",
 * //           ],
 * //         },
 * //         deploymentState: { // OrgSourceDeploymentState
 * //           deployedAccountCount: Number("int"),
 * //           issues: [ // OrgSourceIssueList
 * //             { // OrgSourceIssue
 * //               reasonCode: "accountSuspended" || "accountNotInScope" || "managementAccountNotSupported" || "stackInstanceInoperable" || "accessDenied" || "deploymentFailed" || "secondaryAccountLimitExceeded", // required
 * //               accountCount: Number("int"), // required
 * //               accountIds: [ // required
 * //                 "STRING_VALUE",
 * //               ],
 * //               message: "STRING_VALUE",
 * //             },
 * //           ],
 * //           lastEvaluatedAt: new Date("TIMESTAMP"),
 * //         },
 * //       },
 * //       aws: { // AWSConfiguration
 * //         assumableRoleArn: "STRING_VALUE", // required
 * //         accountId: "STRING_VALUE", // required
 * //         accountType: "monitor", // required
 * //         agentElevatedRoleArn: "STRING_VALUE",
 * //         agentElevatedRoleArnStatus: "valid" || "invalid" || "pending-confirmation",
 * //         serviceManagementRoleArn: "STRING_VALUE",
 * //       },
 * //       github: { // GitHubConfiguration
 * //         repoName: "STRING_VALUE", // required
 * //         repoId: "STRING_VALUE", // required
 * //         owner: "STRING_VALUE", // required
 * //         ownerType: "organization" || "user", // required
 * //         instanceIdentifier: "STRING_VALUE",
 * //         runtimeRoleArn: "STRING_VALUE",
 * //         releaseManagementAssociationId: "STRING_VALUE",
 * //       },
 * //       slack: { // SlackConfiguration
 * //         workspaceId: "STRING_VALUE", // required
 * //         workspaceName: "STRING_VALUE", // required
 * //         transmissionTarget: { // SlackTransmissionTarget
 * //           opsOncallTarget: { // SlackChannel
 * //             channelName: "STRING_VALUE",
 * //             channelId: "STRING_VALUE", // required
 * //           },
 * //           opsSRETarget: {
 * //             channelName: "STRING_VALUE",
 * //             channelId: "STRING_VALUE", // required
 * //           },
 * //         },
 * //         bidirectional: { // SlackBidirectionalConfiguration
 * //           roleArn: "STRING_VALUE", // required
 * //           enabled: true || false,
 * //         },
 * //       },
 * //       dynatrace: { // DynatraceConfiguration
 * //         envId: "STRING_VALUE", // required
 * //         resources: [ // DynatraceResourceList
 * //           "STRING_VALUE",
 * //         ],
 * //       },
 * //       servicenow: { // ServiceNowConfiguration
 * //         instanceId: "STRING_VALUE",
 * //         authScopes: [ // ServiceNowAuthenticationScopeList
 * //           "STRING_VALUE",
 * //         ],
 * //       },
 * //       mcpservernewrelic: { // MCPServerNewRelicConfiguration
 * //         accountId: "STRING_VALUE", // required
 * //         endpoint: "STRING_VALUE", // required
 * //       },
 * //       mcpserverdatadog: { // MCPServerDatadogConfiguration
 * //         enabledElevatedTools: [ // MCPToolDetailsList
 * //           { // MCPToolDetail
 * //             name: "STRING_VALUE", // required
 * //             toolClassification: "READ_ONLY" || "MUTATIVE" || "DESTRUCTIVE",
 * //           },
 * //         ],
 * //       },
 * //       mcpserver: { // MCPServerConfiguration
 * //         tools: [ // MCPToolsList // required
 * //           "STRING_VALUE",
 * //         ],
 * //         toolDetails: [
 * //           {
 * //             name: "STRING_VALUE", // required
 * //             toolClassification: "READ_ONLY" || "MUTATIVE" || "DESTRUCTIVE",
 * //           },
 * //         ],
 * //       },
 * //       gitlab: { // GitLabConfiguration
 * //         projectId: "STRING_VALUE", // required
 * //         projectPath: "STRING_VALUE", // required
 * //         instanceIdentifier: "STRING_VALUE",
 * //         runtimeRoleArn: "STRING_VALUE",
 * //         releaseManagementAssociationId: "STRING_VALUE",
 * //       },
 * //       mcpserversplunk: {},
 * //       eventChannel: {},
 * //       azure: { // AzureConfiguration
 * //         subscriptionId: "STRING_VALUE", // required
 * //       },
 * //       azuredevops: { // AzureDevOpsConfiguration
 * //         organizationName: "STRING_VALUE", // required
 * //         projectId: "STRING_VALUE", // required
 * //         projectName: "STRING_VALUE", // required
 * //       },
 * //       mcpservergrafana: { // MCPServerGrafanaConfiguration
 * //         endpoint: "STRING_VALUE", // required
 * //         organizationId: "STRING_VALUE",
 * //         tools: [
 * //           "STRING_VALUE",
 * //         ],
 * //         enabledElevatedTools: [
 * //           {
 * //             name: "STRING_VALUE", // required
 * //             toolClassification: "READ_ONLY" || "MUTATIVE" || "DESTRUCTIVE",
 * //           },
 * //         ],
 * //       },
 * //       pagerduty: { // PagerDutyConfiguration
 * //         services: [ // PagerDutyServicesList // required
 * //           "STRING_VALUE",
 * //         ],
 * //         customerEmail: "STRING_VALUE", // required
 * //       },
 * //       mcpserversigv4: { // MCPServerSigV4Configuration
 * //         tools: [ // required
 * //           "STRING_VALUE",
 * //         ],
 * //         toolDetails: [
 * //           {
 * //             name: "STRING_VALUE", // required
 * //             toolClassification: "READ_ONLY" || "MUTATIVE" || "DESTRUCTIVE",
 * //           },
 * //         ],
 * //       },
 * //       remoteagent: {},
 * //       remoteagentsigv4: {},
 * //       msteams: { // MSTeamsConfiguration
 * //         teamId: "STRING_VALUE", // required
 * //         teamName: "STRING_VALUE", // required
 * //         transmissionTarget: { // MSTeamsTransmissionTarget
 * //           opsOncallTarget: { // MSTeamsChannel
 * //             channelName: "STRING_VALUE", // required
 * //             channelId: "STRING_VALUE", // required
 * //           },
 * //           opsSRETarget: {
 * //             channelName: "STRING_VALUE", // required
 * //             channelId: "STRING_VALUE", // required
 * //           },
 * //         },
 * //         bidirectional: { // MSTeamsBidirectionalConfiguration
 * //           roleArn: "STRING_VALUE", // required
 * //           enabled: true || false,
 * //         },
 * //       },
 * //       agentspace: { // AgentSpaceConfiguration
 * //         targetAgentSpaceArn: "STRING_VALUE", // required
 * //         relationshipType: "lead" || "member" || "dependency" || "consumer", // required
 * //         targetAgentSpaceName: "STRING_VALUE",
 * //         targetAgentSpaceDescription: "STRING_VALUE",
 * //       },
 * //       releaseManagement: { // ReleaseManagementConfiguration
 * //         name: "STRING_VALUE", // required
 * //         networkAccess: { // NetworkAccessConfiguration Union: only one key present
 * //           privateAccess: { // PrivateNetworkAccess
 * //             privateConnectionName: "STRING_VALUE", // required
 * //             runtimeRoleArn: "STRING_VALUE", // required
 * //           },
 * //         },
 * //       },
 * //     },
 * //     capabilities: { // AssociationCapabilities
 * //       "<keys>": { // CapabilityConfiguration
 * //         enabled: true || false,
 * //         triggerFilterGroups: [ // TriggerFilterGroups
 * //           { // TriggerFilterGroup
 * //             events: [ // TriggerEventList
 * //               "PULL_REQUEST_READY_FOR_REVIEW" || "PULL_REQUEST_DRAFT",
 * //             ],
 * //             targetBranches: { // PatternFilter
 * //               patterns: [ // TriggerRegexPatternList // required
 * //                 "STRING_VALUE",
 * //               ],
 * //             },
 * //           },
 * //         ],
 * //       },
 * //     },
 * //     notificationPolicy: { // NotificationPolicy
 * //       delivery: "ENABLED" || "DISABLED",
 * //       filter: { // NotificationFilter
 * //         priorities: [ // NotificationFilterPriorityList
 * //           "CRITICAL" || "HIGH" || "MEDIUM" || "LOW" || "MINIMAL",
 * //         ],
 * //         sourceAssociationIds: [ // NotificationFilterAssociationIdList
 * //           "STRING_VALUE",
 * //         ],
 * //         excludedTriageOutcomes: [ // NotificationFilterTriageOutcomeList
 * //           "LINKED" || "SKIPPED",
 * //         ],
 * //       },
 * //     },
 * //   },
 * //   webhook: { // GenericWebhook
 * //     webhookUrl: "STRING_VALUE",
 * //     webhookId: "STRING_VALUE",
 * //     webhookType: "hmac" || "apikey" || "gitlab" || "pagerduty",
 * //     webhookSecret: "STRING_VALUE",
 * //     apiKey: "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param UpdateAssociationCommandInput - {@link UpdateAssociationCommandInput}
 * @returns {@link UpdateAssociationCommandOutput}
 * @see {@link UpdateAssociationCommandInput} for command's `input` shape.
 * @see {@link UpdateAssociationCommandOutput} for command's `response` shape.
 * @see {@link DevOpsAgentClientResolvedConfig | config} for DevOpsAgentClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>This exception is thrown when an unexpected error occurs in the processing of a request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource could not be found.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request would exceed the service quota limit.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The input fails to satisfy the constraints specified by the service.</p>
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>Access to the requested resource is denied due to insufficient permissions.</p>
 *
 * @throws {@link ContentSizeExceededException} (client fault)
 *  <p>This exception is thrown when the content size exceeds the allowed limit.</p>
 *
 * @throws {@link InvalidParameterException} (client fault)
 *  <p>One or more parameters provided in the request are invalid.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled due to too many requests. Please slow down and try again.</p>
 *
 * @throws {@link DevOpsAgentServiceException}
 * <p>Base exception class for all service exceptions from DevOpsAgent service.</p>
 *
 *
 * @public
 */
export class UpdateAssociationCommand extends command<UpdateAssociationCommandInput, UpdateAssociationCommandOutput>(
  _ep0,
  _mw0,
  "UpdateAssociation",
  UpdateAssociation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateAssociationInput;
      output: UpdateAssociationOutput;
    };
    sdk: {
      input: UpdateAssociationCommandInput;
      output: UpdateAssociationCommandOutput;
    };
  };
}
