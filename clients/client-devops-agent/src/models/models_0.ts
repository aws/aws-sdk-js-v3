// smithy-typescript generated code
import type { DocumentType as __DocumentType } from "@smithy/types";

import type {
  AgentSpacePreferenceKey,
  AgentSpaceRelationshipType,
  ApprovalActionType,
  ApprovalStatus,
  AuthFlow,
  AwsSourceMode,
  CapabilityType,
  ChatArchiveStatus,
  DayOfWeek,
  EventChannelType,
  ExecutionStatus,
  GithubRepoOwnerType,
  GitLabTokenType,
  GoalStatus,
  GoalType,
  IncludedData,
  IpAddressType,
  MCPServerAuthorizationMethod,
  MonitorAccountType,
  NewRelicRegion,
  NotificationDeliveryStatus,
  NotificationFilterPriority,
  NotificationFilterTriageOutcome,
  OrderType,
  OrgSourceAccountReasonCode,
  PostRegisterServiceSupportedService,
  Priority,
  PrivateConnectionStatus,
  PrivateConnectionType,
  RecommendationPriority,
  RecommendationStatus,
  RemoteAgentAuthorizationMethod,
  ResourceConfigDnsResolution,
  SchedulerState,
  Service,
  SourceAccountType,
  TaskSortField,
  TaskSortOrder,
  TaskStatus,
  TaskType,
  ToolClassification,
  TriggerEvent,
  UserType,
  ValidationStatus,
  WebhookType,
} from "./enums";

/**
 * <p>Contains the configuration details for a service of type AgentSpace that has been registered.</p>
 * @public
 */
export interface RegisteredAgentSpaceServiceDetails {
  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role that AWS DevOps Agent assumes as this AgentSpace's identity when it calls linked AgentSpaces.</p>
   * @public
   */
  assumableRoleArn: string | undefined;
}

/**
 * <p>Details specific to a registered Azure DevOps service.</p>
 * @public
 */
export interface RegisteredAzureDevOpsServiceDetails {
  /**
   * <p>The Azure DevOps Organization name associated with the service.</p>
   * @public
   */
  organizationName: string | undefined;
}

/**
 * <p>Details specific to a registered Azure identity using AWS Outbound Identity Federation.</p>
 * @public
 */
export interface RegisteredAzureIdentityDetails {
  /**
   * <p>The Azure Active Directory tenant ID for the identity.</p>
   * @public
   */
  tenantId: string | undefined;

  /**
   * <p>The client ID of the service principal or managed identity used for authentication.</p>
   * @public
   */
  clientId: string | undefined;

  /**
   * <p>The role ARN to be assumed by DevOps Agent for requesting Web Identity Token.</p>
   * @public
   */
  webIdentityRoleArn: string | undefined;

  /**
   * <p>The audiences for the Web Identity Token.</p>
   * @public
   */
  webIdentityTokenAudiences: string[] | undefined;
}

/**
 * <p>Details specific to a registered GitHub service.</p>
 * @public
 */
export interface RegisteredGithubServiceDetails {
  /**
   * <p>The GitHub repository owner name.</p>
   * @public
   */
  owner: string | undefined;

  /**
   * <p>The GitHub repository owner type.</p>
   * @public
   */
  ownerType: GithubRepoOwnerType | undefined;

  /**
   * <p>The GitHub Enterprise Server instance URL (absent for github.com).</p>
   * @public
   */
  targetUrl?: string | undefined;
}

/**
 * <p>Details specific to a registered GitLab instance.</p>
 * @public
 */
export interface RegisteredGitLabServiceDetails {
  /**
   * <p>The GitLab instance URL.</p>
   * @public
   */
  targetUrl: string | undefined;

  /**
   * <p>Type of GitLab access token</p>
   * @public
   */
  tokenType: GitLabTokenType | undefined;

  /**
   * <p>Optional GitLab group ID for group-level access tokens</p>
   * @public
   */
  groupId?: string | undefined;
}

/**
 * <p>Details specific to a registered MCP (Model Context Protocol) server.</p>
 * @public
 */
export interface RegisteredMCPServerDetails {
  /**
   * <p>The MCP server name.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The MCP server endpoint URL.</p>
   * @public
   */
  endpoint: string | undefined;

  /**
   * <p>The MCP server uses this authorization method.</p>
   * @public
   */
  authorizationMethod: MCPServerAuthorizationMethod | undefined;

  /**
   * <p>Optional description for the MCP server.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>If the MCP server uses API key authentication, these details are provided.</p>
   * @public
   */
  apiKeyHeader?: string | undefined;

  /**
   * <p>The configured custom authentication header names when the MCP server uses custom-header authentication. Secret values are not returned.</p>
   * @public
   */
  customHeaderNames?: string[] | undefined;
}

/**
 * <p>Details specific to a registered Grafana server, used by the built-in MCP server.</p>
 * @public
 */
export interface RegisteredGrafanaServerDetails {
  /**
   * <p>Grafana instance URL (e.g., https://your-instance.grafana.net)</p>
   * @public
   */
  endpoint: string | undefined;

  /**
   * <p>The authz method used by the MCP server.</p>
   * @public
   */
  authorizationMethod: MCPServerAuthorizationMethod | undefined;
}

/**
 * <p>Details specific to a registered NewRelic instance.</p>
 * @public
 */
export interface RegisteredNewRelicDetails {
  /**
   * <p>The NewRelic account ID.</p>
   * @public
   */
  accountId: string | undefined;

  /**
   * <p>The NewRelic region (determines API endpoint).</p>
   * @public
   */
  region: NewRelicRegion | undefined;

  /**
   * <p>Optional user description.</p>
   * @public
   */
  description?: string | undefined;
}

/**
 * <p>Details specific to a registered SigV4-authenticated MCP server.</p>
 * @public
 */
export interface RegisteredMCPServerSigV4Details {
  /**
   * <p>MCP server name.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>MCP server endpoint URL.</p>
   * @public
   */
  endpoint: string | undefined;

  /**
   * <p>Optional description for the MCP server.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>AWS region for SigV4 signing. Use '*' for SigV4a multi-region signing.</p>
   * @public
   */
  region: string | undefined;

  /**
   * <p>AWS service name for SigV4 signing.</p>
   * @public
   */
  service: string | undefined;

  /**
   * <p>IAM role ARN to assume for SigV4 signing.</p>
   *
   * @deprecated (since 2026-05-27) Use mcpRoleArn instead.
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>AWS IAM role ARN.</p>
   * @public
   */
  mcpRoleArn?: string | undefined;

  /**
   * <p>Custom headers for the SigV4 MCP server.</p>
   * @public
   */
  customHeaders?: Record<string, string> | undefined;
}

/**
 * <p>Details specific to a registered PagerDuty service.</p>
 * @public
 */
export interface RegisteredPagerDutyDetails {
  /**
   * <p>The scopes that were assigned to the service</p>
   * @public
   */
  scopes: string[] | undefined;
}

/**
 * <p>Details specific to a registered token-based remote A2A agent.</p>
 * @public
 */
export interface RegisteredRemoteAgentDetails {
  /**
   * <p>Name identifier for a remote A2A agent.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>HTTPS endpoint URL for a remote A2A agent.</p>
   * @public
   */
  endpoint: string | undefined;

  /**
   * <p>Description field</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The authorization method used by the remote agent.</p>
   * @public
   */
  authorizationMethod: RemoteAgentAuthorizationMethod | undefined;

  /**
   * <p>If the remote agent uses API key authentication, the header name.</p>
   * @public
   */
  apiKeyHeader?: string | undefined;
}

/**
 * <p>Details specific to a registered SigV4-authenticated remote A2A agent.</p>
 * @public
 */
export interface RegisteredRemoteAgentSigV4Details {
  /**
   * <p>Name identifier for a remote A2A agent.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>HTTPS endpoint URL for a remote A2A agent.</p>
   * @public
   */
  endpoint: string | undefined;

  /**
   * <p>Description field</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>AWS region identifier or wildcard (*) for SigV4a multi-region signing.</p>
   * @public
   */
  region: string | undefined;

  /**
   * <p>The AWS service name for SigV4 signing.</p>
   * @public
   */
  service: string | undefined;

  /**
   * <p>AWS IAM role ARN.</p>
   * @public
   */
  roleArn?: string | undefined;
}

/**
 * <p>Details specific to a registered ServiceNow instance.</p>
 * @public
 */
export interface RegisteredServiceNowDetails {
  /**
   * <p>The ServiceNow instance url</p>
   * @public
   */
  instanceUrl?: string | undefined;
}

/**
 * <p>Details specific to a registered Slack workspace.</p>
 * @public
 */
export interface RegisteredSlackServiceDetails {
  /**
   * <p>The Slack team ID.</p>
   * @public
   */
  teamId: string | undefined;

  /**
   * <p>The Slack team name.</p>
   * @public
   */
  teamName: string | undefined;
}

/**
 * <p>Union of service-specific details for different service types.</p>
 * @public
 */
export type AdditionalServiceDetails =
  | AdditionalServiceDetails.AgentspaceMember
  | AdditionalServiceDetails.AzuredevopsMember
  | AdditionalServiceDetails.AzureidentityMember
  | AdditionalServiceDetails.GithubMember
  | AdditionalServiceDetails.GitlabMember
  | AdditionalServiceDetails.McpserverMember
  | AdditionalServiceDetails.McpserverdatadogMember
  | AdditionalServiceDetails.McpservergrafanaMember
  | AdditionalServiceDetails.McpservernewrelicMember
  | AdditionalServiceDetails.Mcpserversigv4Member
  | AdditionalServiceDetails.McpserversplunkMember
  | AdditionalServiceDetails.PagerdutyMember
  | AdditionalServiceDetails.RemoteagentMember
  | AdditionalServiceDetails.Remoteagentsigv4Member
  | AdditionalServiceDetails.ServicenowMember
  | AdditionalServiceDetails.SlackMember
  | AdditionalServiceDetails.$UnknownMember;

/**
 * @public
 */
export namespace AdditionalServiceDetails {
  /**
   * <p>GitHub-specific service details.</p>
   * @public
   */
  export interface GithubMember {
    github: RegisteredGithubServiceDetails;
    slack?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    servicenow?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    azuredevops?: never;
    azureidentity?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>Slack-specific service details.</p>
   * @public
   */
  export interface SlackMember {
    github?: never;
    slack: RegisteredSlackServiceDetails;
    mcpserverdatadog?: never;
    mcpserver?: never;
    servicenow?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    azuredevops?: never;
    azureidentity?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>Datadog MCP server-specific service details.</p>
   * @public
   */
  export interface McpserverdatadogMember {
    github?: never;
    slack?: never;
    mcpserverdatadog: RegisteredMCPServerDetails;
    mcpserver?: never;
    servicenow?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    azuredevops?: never;
    azureidentity?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>MCP server-specific service details.</p>
   * @public
   */
  export interface McpserverMember {
    github?: never;
    slack?: never;
    mcpserverdatadog?: never;
    mcpserver: RegisteredMCPServerDetails;
    servicenow?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    azuredevops?: never;
    azureidentity?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>ServiceNow-specific service details.</p>
   * @public
   */
  export interface ServicenowMember {
    github?: never;
    slack?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    servicenow: RegisteredServiceNowDetails;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    azuredevops?: never;
    azureidentity?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>GitLab-specific service details.</p>
   * @public
   */
  export interface GitlabMember {
    github?: never;
    slack?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    servicenow?: never;
    gitlab: RegisteredGitLabServiceDetails;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    azuredevops?: never;
    azureidentity?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>Splunk MCP server-specific service details.</p>
   * @public
   */
  export interface McpserversplunkMember {
    github?: never;
    slack?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    servicenow?: never;
    gitlab?: never;
    mcpserversplunk: RegisteredMCPServerDetails;
    mcpservernewrelic?: never;
    azuredevops?: never;
    azureidentity?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>New Relic MCP server-specific service details.</p>
   * @public
   */
  export interface McpservernewrelicMember {
    github?: never;
    slack?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    servicenow?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic: RegisteredNewRelicDetails;
    azuredevops?: never;
    azureidentity?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>Azure DevOps specific service details.</p>
   * @public
   */
  export interface AzuredevopsMember {
    github?: never;
    slack?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    servicenow?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    azuredevops: RegisteredAzureDevOpsServiceDetails;
    azureidentity?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>Azure identity details for services using Azure authentication.</p>
   * @public
   */
  export interface AzureidentityMember {
    github?: never;
    slack?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    servicenow?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    azuredevops?: never;
    azureidentity: RegisteredAzureIdentityDetails;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>Grafana MCP server-specific service details.</p>
   * @public
   */
  export interface McpservergrafanaMember {
    github?: never;
    slack?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    servicenow?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    azuredevops?: never;
    azureidentity?: never;
    mcpservergrafana: RegisteredGrafanaServerDetails;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>Pagerduty service details.</p>
   * @public
   */
  export interface PagerdutyMember {
    github?: never;
    slack?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    servicenow?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    azuredevops?: never;
    azureidentity?: never;
    mcpservergrafana?: never;
    pagerduty: RegisteredPagerDutyDetails;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>SigV4-authenticated MCP server-specific service details.</p>
   * @public
   */
  export interface Mcpserversigv4Member {
    github?: never;
    slack?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    servicenow?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    azuredevops?: never;
    azureidentity?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4: RegisteredMCPServerSigV4Details;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>Remote A2A agent-specific service details (token-based auth).</p>
   * @public
   */
  export interface RemoteagentMember {
    github?: never;
    slack?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    servicenow?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    azuredevops?: never;
    azureidentity?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent: RegisteredRemoteAgentDetails;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>Remote A2A agent-specific service details (SigV4 auth).</p>
   * @public
   */
  export interface Remoteagentsigv4Member {
    github?: never;
    slack?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    servicenow?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    azuredevops?: never;
    azureidentity?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4: RegisteredRemoteAgentSigV4Details;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>The registered AgentSpace service details. This member is present when the associated or registered service is of type AgentSpace.</p>
   * @public
   */
  export interface AgentspaceMember {
    github?: never;
    slack?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    servicenow?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    azuredevops?: never;
    azureidentity?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace: RegisteredAgentSpaceServiceDetails;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    github?: never;
    slack?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    servicenow?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    azuredevops?: never;
    azureidentity?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    github: (value: RegisteredGithubServiceDetails) => T;
    slack: (value: RegisteredSlackServiceDetails) => T;
    mcpserverdatadog: (value: RegisteredMCPServerDetails) => T;
    mcpserver: (value: RegisteredMCPServerDetails) => T;
    servicenow: (value: RegisteredServiceNowDetails) => T;
    gitlab: (value: RegisteredGitLabServiceDetails) => T;
    mcpserversplunk: (value: RegisteredMCPServerDetails) => T;
    mcpservernewrelic: (value: RegisteredNewRelicDetails) => T;
    azuredevops: (value: RegisteredAzureDevOpsServiceDetails) => T;
    azureidentity: (value: RegisteredAzureIdentityDetails) => T;
    mcpservergrafana: (value: RegisteredGrafanaServerDetails) => T;
    pagerduty: (value: RegisteredPagerDutyDetails) => T;
    mcpserversigv4: (value: RegisteredMCPServerSigV4Details) => T;
    remoteagent: (value: RegisteredRemoteAgentDetails) => T;
    remoteagentsigv4: (value: RegisteredRemoteAgentSigV4Details) => T;
    agentspace: (value: RegisteredAgentSpaceServiceDetails) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Details for completing OAuth authorization step.</p>
 * @public
 */
export interface OAuthAdditionalStepDetails {
  /**
   * <p>The URL to redirect the user to for OAuth authorization.</p>
   * @public
   */
  authorizationUrl: string | undefined;
}

/**
 * <p>Additional steps required to complete service registration.</p>
 * @public
 */
export type AdditionalServiceRegistrationStep =
  | AdditionalServiceRegistrationStep.OauthMember
  | AdditionalServiceRegistrationStep.$UnknownMember;

/**
 * @public
 */
export namespace AdditionalServiceRegistrationStep {
  /**
   * <p>OAuth authorization step required.</p>
   * @public
   */
  export interface OauthMember {
    oauth: OAuthAdditionalStepDetails;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    oauth?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    oauth: (value: OAuthAdditionalStepDetails) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Represents a complete AgentSpace with all its properties, timestamps, encryption settings, and unique identifier.</p>
 * @public
 */
export interface AgentSpace {
  /**
   * <p>The name of the AgentSpace.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the AgentSpace.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The locale for the AgentSpace, which determines the language used in agent responses.</p>
   * @public
   */
  locale?: string | undefined;

  /**
   * <p>The timestamp when the resource was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the resource was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The ARN of the AWS Key Management Service (AWS KMS) customer managed key that's used to encrypt resources.</p>
   * @public
   */
  kmsKeyArn?: string | undefined;

  /**
   * <p>The unique identifier of the AgentSpace</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The preferences configured on the agent space. Preferences that are not set take their default values.</p>
   * @public
   */
  preferences?: Partial<Record<AgentSpacePreferenceKey, boolean>> | undefined;

  /**
   * <p>The Amazon Web Services source mode for the AgentSpace, indicating whether its Amazon Web Services source configuration targets an individual Amazon Web Services account or an Amazon Web Services Organization.</p>
   * @public
   */
  awsSourceMode?: AwsSourceMode | undefined;
}

/**
 * <p>Configuration for linking this AgentSpace to another AgentSpace. Specify the target AgentSpace and the type of relationship to establish.</p>
 * @public
 */
export interface AgentSpaceConfiguration {
  /**
   * The Amazon Resource Name (ARN) of the target AgentSpace resource to associate.
   * @public
   */
  targetAgentSpaceArn: string | undefined;

  /**
   * The type of relationship to establish with the target AgentSpace.
   * @public
   */
  relationshipType: AgentSpaceRelationshipType | undefined;

  /**
   * The name of the target AgentSpace resource.
   * @public
   */
  targetAgentSpaceName?: string | undefined;

  /**
   * The description of the target AgentSpace resource.
   * @public
   */
  targetAgentSpaceDescription?: string | undefined;
}

/**
 * <p>A regex-based match condition. Passes when the value matches any pattern.</p>
 * @public
 */
export interface PatternFilter {
  /**
   * <p>Anchored full-match regex patterns. The condition passes when the value matches at least one pattern.</p>
   * @public
   */
  patterns: string[] | undefined;
}

/**
 * <p>A group of trigger conditions. The group matches when ALL present conditions pass. A group cannot be empty: at least one condition must be present.</p>
 * @public
 */
export interface TriggerFilterGroup {
  /**
   * <p>Passes when the webhook event is one of the listed events.</p>
   * @public
   */
  events?: TriggerEvent[] | undefined;

  /**
   * <p>Passes when the change request target branch matches. Applicable to RELEASE_READINESS_REVIEW only.</p>
   * @public
   */
  targetBranches?: PatternFilter | undefined;
}

/**
 * <p>Capability configuration for the AWS DevOps Agent.</p>
 * @public
 */
export interface CapabilityConfiguration {
  /**
   * <p>Whether the capability is enabled.</p>
   * @public
   */
  enabled?: boolean | undefined;

  /**
   * <p>Optional trigger filter groups. Evaluated only when enabled=true; retained while the capability is disabled, so re-enabling restores the prior trigger behavior.</p>
   * @public
   */
  triggerFilterGroups?: TriggerFilterGroup[] | undefined;
}

/**
 * <p>Configuration for AWS monitor account integration, allowing AIDevOps to monitor AWS resources.</p>
 * @public
 */
export interface AWSConfiguration {
  /**
   * <p>Role ARN to be assumed by AIDevOps to operate on behalf of customer.</p>
   * @public
   */
  assumableRoleArn: string | undefined;

  /**
   * <p>AWS Account Id corresponding to provided resources.</p>
   * @public
   */
  accountId: string | undefined;

  /**
   * <p>Account Type 'monitor' for AIDevOps monitoring.</p>
   * @public
   */
  accountType: MonitorAccountType | undefined;

  /**
   * <p>Optional IAM role ARN to be assumed by AIDevOps for elevated directed actions on behalf of the customer. Used for mutating operations gated by elevatedActionsEnabled on the AgentSpace. When not provided, only non-elevated directed actions are available for this AWS account.</p>
   * @public
   */
  agentElevatedRoleArn?: string | undefined;

  /**
   * <p>Validation status of the agentElevatedRoleArn. Updated asynchronously after the customer registers an elevated role. Possible values: PENDING_CONFIRMATION (validation in progress), VALID (role validated), INVALID (validation failed).</p>
   * @public
   */
  agentElevatedRoleArnStatus?: ValidationStatus | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Organizations service-managed role that AIDevOps uses to deploy and manage resources across the accounts in your Amazon Web Services Organization.</p>
   * @public
   */
  serviceManagementRoleArn?: string | undefined;
}

/**
 * <p>Configuration for Azure subscription integration.</p>
 * @public
 */
export interface AzureConfiguration {
  /**
   * <p>Azure subscription ID corresponding to provided resources.</p>
   * @public
   */
  subscriptionId: string | undefined;
}

/**
 * <p>Configuration for Azure DevOps project integration.</p>
 * @public
 */
export interface AzureDevOpsConfiguration {
  /**
   * <p>Azure DevOps organization name.</p>
   * @public
   */
  organizationName: string | undefined;

  /**
   * <p>Azure DevOps project ID.</p>
   * @public
   */
  projectId: string | undefined;

  /**
   * <p>Azure DevOps project name.</p>
   * @public
   */
  projectName: string | undefined;
}

/**
 * <p>Configuration for Dynatrace monitoring integration.</p>
 * @public
 */
export interface DynatraceConfiguration {
  /**
   * <p>Dynatrace environment id</p>
   * @public
   */
  envId: string | undefined;

  /**
   * <p>List of Dynatrace resources to monitor</p>
   * @public
   */
  resources?: string[] | undefined;
}

/**
 * <p>Configuration for Event Channel integration.</p>
 * @public
 */
export interface EventChannelConfiguration {}

/**
 * <p>Configuration for GitHub repository integration.</p>
 * @public
 */
export interface GitHubConfiguration {
  /**
   * <p>Associated Github repo name</p>
   * @public
   */
  repoName: string | undefined;

  /**
   * <p>Associated Github repo ID</p>
   * @public
   */
  repoId: string | undefined;

  /**
   * <p>The GitHub repository owner name.</p>
   * @public
   */
  owner: string | undefined;

  /**
   * <p>Type of GitHub repository owner.</p>
   * @public
   */
  ownerType: GithubRepoOwnerType | undefined;

  /**
   * <p>GitHub instance identifier (e.g., github.com or github.enterprise.com)</p>
   * @public
   */
  instanceIdentifier?: string | undefined;

  /**
   * <p>Optional role ARN that AIDevOps assumes at runtime for automatic verification testing and VPC connectivity on this association.</p>
   *
   * @deprecated (since 2026-08-04) Superseded by the ReleaseManagement association. Configure the runtime role on the ReleaseManagement association and reference it via releaseManagementAssociationId.
   * @public
   */
  runtimeRoleArn?: string | undefined;

  /**
   * <p>The identifier of the release management association that this repository maps to for automatic verification testing.</p>
   * @public
   */
  releaseManagementAssociationId?: string | undefined;
}

/**
 * <p>Configuration for GitLab project integration.</p>
 * @public
 */
export interface GitLabConfiguration {
  /**
   * <p>GitLab numeric project ID.</p>
   * @public
   */
  projectId: string | undefined;

  /**
   * <p>Full GitLab project path (e.g., namespace/project-name).</p>
   * @public
   */
  projectPath: string | undefined;

  /**
   * <p>GitLab instance identifier (e.g., gitlab.com or e2e.gamma.dev.us-east-1.gitlab.falco.ai.aws.dev)</p>
   * @public
   */
  instanceIdentifier?: string | undefined;

  /**
   * <p>Optional role ARN that AIDevOps assumes at runtime for automatic verification testing and VPC connectivity on this association.</p>
   *
   * @deprecated (since 2026-08-04) Superseded by the ReleaseManagement association. Configure the runtime role on the ReleaseManagement association and reference it via releaseManagementAssociationId.
   * @public
   */
  runtimeRoleArn?: string | undefined;

  /**
   * <p>The identifier of the release management association that this project maps to for automatic verification testing.</p>
   * @public
   */
  releaseManagementAssociationId?: string | undefined;
}

/**
 * <p>An MCP tool together with its access categorization.</p>
 * @public
 */
export interface MCPToolDetail {
  /**
   * <p>The name of the MCP tool.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The access categorization of the MCP tool.</p>
   * @public
   */
  toolClassification?: ToolClassification | undefined;
}

/**
 * <p>Configuration for Model Context Protocol (MCP) server integration.</p>
 * @public
 */
export interface MCPServerConfiguration {
  /**
   * <p>List of MCP tools can be used with the association.</p>
   * @public
   */
  tools: string[] | undefined;

  /**
   * <p>List of MCP tools with their access categorization. When provided, the tool names must match those in the tools member.</p>
   * @public
   */
  toolDetails?: MCPToolDetail[] | undefined;
}

/**
 * <p>Mixin for webhook update support.</p>
 * @public
 */
export interface MCPServerDatadogConfiguration {
  /**
   * <p>The subset of elevated-access tools enabled for this integration.</p>
   * @public
   */
  enabledElevatedTools?: MCPToolDetail[] | undefined;
}

/**
 * <p>Configuration for Grafana MCP server integration, used with an AWS-hosted MCP server.</p>
 * @public
 */
export interface MCPServerGrafanaConfiguration {
  /**
   * <p>Grafana instance URL (e.g., https://your-instance.grafana.net)</p>
   * @public
   */
  endpoint: string | undefined;

  /**
   * <p>The Grafana organization ID that can be used.</p>
   * @public
   */
  organizationId?: string | undefined;

  /**
   * <p>List of MCP tools that can be used.</p>
   * @public
   */
  tools?: string[] | undefined;

  /**
   * <p>The subset of elevated-access tools enabled for this integration.</p>
   * @public
   */
  enabledElevatedTools?: MCPToolDetail[] | undefined;
}

/**
 * <p>Mixin for webhook update support.</p>
 * @public
 */
export interface MCPServerNewRelicConfiguration {
  /**
   * <p>New Relic Account ID</p>
   * @public
   */
  accountId: string | undefined;

  /**
   * <p>MCP server endpoint URL (e.g., https://mcp.newrelic.com/mcp/)</p>
   * @public
   */
  endpoint: string | undefined;
}

/**
 * <p>Configuration for SigV4-authenticated MCP server integration.</p>
 * @public
 */
export interface MCPServerSigV4Configuration {
  /**
   * <p>List of MCP tools available for the association.</p>
   * @public
   */
  tools: string[] | undefined;

  /**
   * <p>List of MCP tools with their access categorization. When provided, the tool names must match those in the tools member.</p>
   * @public
   */
  toolDetails?: MCPToolDetail[] | undefined;
}

/**
 * <p>Mixin for webhook update support.</p>
 * @public
 */
export interface MCPServerSplunkConfiguration {}

/**
 * <p>Configuration for bidirectional communication with a Microsoft Teams channel. When enabled, the agent receives and responds to mentions in the configured channel in addition to sending notifications.</p>
 * @public
 */
export interface MSTeamsBidirectionalConfiguration {
  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role that the agent assumes to exchange messages with the Microsoft Teams team for this association.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>Specifies whether bidirectional communication is enabled for this association. If you set this value to <code>true</code>, you can mention the agent in the configured Microsoft Teams channel and it responds in that channel. If you omit this parameter or set it to <code>false</code>, the agent only sends one-way notifications.</p>
   * @public
   */
  enabled?: boolean | undefined;
}

/**
 * <p>Represents a channel in a Microsoft Teams team that the DevOps Agent service can send notifications to.</p>
 * @public
 */
export interface MSTeamsChannel {
  /**
   * <p>The name of the Microsoft Teams channel.</p>
   * @public
   */
  channelName: string | undefined;

  /**
   * <p>The unique identifier of the Microsoft Teams channel, for example 19:abc123def456@thread.tacv2.</p>
   * @public
   */
  channelId: string | undefined;
}

/**
 * <p>Specifies the Microsoft Teams channels that receive different types of agent notifications.</p>
 * @public
 */
export interface MSTeamsTransmissionTarget {
  /**
   * <p>The Microsoft Teams channel that receives notifications from the On-call Agent.</p>
   * @public
   */
  opsOncallTarget?: MSTeamsChannel | undefined;

  /**
   * <p>The Microsoft Teams channel that receives notifications from the SRE Agent.</p>
   * @public
   */
  opsSRETarget?: MSTeamsChannel | undefined;
}

/**
 * <p>Configuration for connecting a Microsoft Teams team to the DevOps Agent service. Use this configuration to specify which team to connect and how to route agent notifications to channels within that team.</p>
 * @public
 */
export interface MSTeamsConfiguration {
  /**
   * <p>The identifier of the Microsoft Teams team to connect to the DevOps Agent service.</p>
   * @public
   */
  teamId: string | undefined;

  /**
   * <p>The name of the Microsoft Teams team to connect to the DevOps Agent service.</p>
   * @public
   */
  teamName: string | undefined;

  /**
   * <p>The Microsoft Teams channels that receive agent notifications.</p>
   * @public
   */
  transmissionTarget: MSTeamsTransmissionTarget | undefined;

  /**
   * <p>The bidirectional communication configuration for the Microsoft Teams integration. Provide this configuration with <code>enabled</code> set to <code>true</code> to allow users to interact with the agent directly from Microsoft Teams.</p>
   * @public
   */
  bidirectional?: MSTeamsBidirectionalConfiguration | undefined;
}

/**
 * <p>Configuration for Pagerduty integration.</p>
 * @public
 */
export interface PagerDutyConfiguration {
  /**
   * <p>List of Pagerduty service available for the association.</p>
   * @public
   */
  services: string[] | undefined;

  /**
   * <p>Email to be used in Pagerduty API header</p>
   * @public
   */
  customerEmail: string | undefined;
}

/**
 * <p>Private network access to the resource inside a VPC, using a private connection.</p>
 * @public
 */
export interface PrivateNetworkAccess {
  /**
   * <p>Name of the private connection that supplies the VPC configuration for this release management environment.</p>
   * @public
   */
  privateConnectionName: string | undefined;

  /**
   * <p>Role ARN that AWS DevOps Agent assumes at runtime to connect to your VPC.</p>
   * @public
   */
  runtimeRoleArn: string | undefined;
}

/**
 * <p>Specifies how AWS DevOps Agent reaches your application using a Release Management Environment</p>
 * @public
 */
export type NetworkAccessConfiguration =
  | NetworkAccessConfiguration.PrivateAccessMember
  | NetworkAccessConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace NetworkAccessConfiguration {
  /**
   * <p>Private network access to the resource inside a VPC, using a private connection.</p>
   * @public
   */
  export interface PrivateAccessMember {
    privateAccess: PrivateNetworkAccess;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    privateAccess?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    privateAccess: (value: PrivateNetworkAccess) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Configuration for a release management environment.</p>
 * @public
 */
export interface ReleaseManagementConfiguration {
  /**
   * <p>The name for this release management environment.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>Specifies how AWS DevOps Agent reaches your application using a Release Management Environment</p>
   * @public
   */
  networkAccess: NetworkAccessConfiguration | undefined;
}

/**
 * <p>Configuration for token-based remote A2A agent integration.</p>
 * @public
 */
export interface RemoteAgentConfiguration {}

/**
 * <p>Configuration for SigV4-authenticated remote A2A agent integration.</p>
 * @public
 */
export interface RemoteAgentSigV4Configuration {}

/**
 * <p>Configuration for ServiceNow instance integration.</p>
 * @public
 */
export interface ServiceNowConfiguration {
  /**
   * <p>ServiceNow instance ID</p>
   * @public
   */
  instanceId?: string | undefined;

  /**
   * <p>Scoped down authentication scopes for fine grained control</p>
   * @public
   */
  authScopes?: string[] | undefined;
}

/**
 * <p>Configuration for bidirectional Slack communication.</p>
 * @public
 */
export interface SlackBidirectionalConfiguration {
  /**
   * <p>IAM role ARN that AWS DevOps Agent assumes to exchange messages with your Slack workspace on behalf of this association.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>Whether bidirectional communication is enabled for this association. When you set this value to true, you can mention the agent in a configured Slack channel and it responds in that channel. When you omit this value or set it to false, the agent ignores mentions and only sends notifications.</p>
   * @public
   */
  enabled?: boolean | undefined;
}

/**
 * <p>Represents a Slack channel with its ID and optional name.</p>
 * @public
 */
export interface SlackChannel {
  /**
   * <p>Slack channel name</p>
   * @public
   */
  channelName?: string | undefined;

  /**
   * <p>Slack channel ID</p>
   * @public
   */
  channelId: string | undefined;
}

/**
 * <p>Defines Slack channels for different types of agent notifications.</p>
 * @public
 */
export interface SlackTransmissionTarget {
  /**
   * <p>Destination for On-call Agent (Ops1)</p>
   * @public
   */
  opsOncallTarget: SlackChannel | undefined;

  /**
   * <p>Destination for SRE Agent (Ops1.5)</p>
   * @public
   */
  opsSRETarget?: SlackChannel | undefined;
}

/**
 * <p>Configuration for Slack workspace integration.</p>
 * @public
 */
export interface SlackConfiguration {
  /**
   * <p>Associated Slack workspace ID</p>
   * @public
   */
  workspaceId: string | undefined;

  /**
   * <p>Associated Slack workspace name</p>
   * @public
   */
  workspaceName: string | undefined;

  /**
   * <p>Transmission targets for agent notifications</p>
   * @public
   */
  transmissionTarget: SlackTransmissionTarget | undefined;

  /**
   * <p>Optional bidirectional communication configuration. Supply this configuration and set enabled to true so you can interact with the agent directly from Slack.</p>
   * @public
   */
  bidirectional?: SlackBidirectionalConfiguration | undefined;
}

/**
 * <p>Configuration for AWS source account integration. Setting the role ARNs on this configuration requires the caller to have at least the iam:PassRole permission (see assumableRoleArn).</p>
 * @public
 */
export interface SourceAwsConfiguration {
  /**
   * <p>AWS Account Id corresponding to provided resources.</p>
   * @public
   */
  accountId: string | undefined;

  /**
   * <p>Account Type 'source' for AIDevOps monitoring.</p>
   * @public
   */
  accountType: SourceAccountType | undefined;

  /**
   * <p>Role ARN to be assumed by AIDevOps to operate on behalf of customer. To set this role ARN on AssociateService or UpdateAssociation, the caller must have at least the iam:PassRole permission on arn:aws:iam::&lt;account-id&gt;:role/* in the caller's own account, with the condition iam:PassedToService set to aidevops.amazonaws.com. A broader iam:PassRole grant also satisfies this requirement.</p>
   * @public
   */
  assumableRoleArn: string | undefined;

  /**
   * <p>External ID for additional security when assuming the role. Used to prevent the confused deputy problem.</p>
   * @public
   */
  externalId?: string | undefined;

  /**
   * <p>Optional IAM role ARN to be assumed by AIDevOps for elevated directed actions on behalf of the customer. Used for mutating operations gated by elevatedActionsEnabled on the AgentSpace. When not provided, only non-elevated directed actions are available for this AWS account. Setting this role is subject to the same minimum iam:PassRole requirement described on assumableRoleArn.</p>
   * @public
   */
  agentElevatedRoleArn?: string | undefined;

  /**
   * <p>Validation status of the agentElevatedRoleArn. Updated asynchronously after the customer registers an elevated role. Possible values: PENDING_CONFIRMATION (validation in progress), VALID (role validated), INVALID (validation failed).</p>
   * @public
   */
  agentElevatedRoleArnStatus?: ValidationStatus | undefined;
}

/**
 * <p>Describes an issue encountered while deploying or evaluating an Amazon Web Services Organization source configuration.</p>
 * @public
 */
export interface OrgSourceIssue {
  /**
   * <p>A code that identifies the reason for the issue.</p>
   * @public
   */
  reasonCode: OrgSourceAccountReasonCode | undefined;

  /**
   * <p>The number of accounts affected by this issue.</p>
   * @public
   */
  accountCount: number | undefined;

  /**
   * <p>The Amazon Web Services account IDs affected by this issue.</p>
   * @public
   */
  accountIds: string[] | undefined;

  /**
   * <p>A description of the issue.</p>
   * @public
   */
  message?: string | undefined;
}

/**
 * <p>Describes the current rollout state of an Amazon Web Services Organization source configuration, including the number of accounts that have been deployed to and any issues encountered during deployment.</p>
 * @public
 */
export interface OrgSourceDeploymentState {
  /**
   * <p>The number of accounts in the targeted Amazon Web Services Organization or organizational unit that have successfully been deployed to.</p>
   * @public
   */
  deployedAccountCount?: number | undefined;

  /**
   * <p>The issues encountered while deploying the source configuration across the accounts in the Amazon Web Services Organization.</p>
   * @public
   */
  issues?: OrgSourceIssue[] | undefined;

  /**
   * <p>The timestamp of the most recent evaluation of the organization-wide deployment state.</p>
   * @public
   */
  lastEvaluatedAt?: Date | undefined;
}

/**
 * <p>Identifies an Organizations organizational unit and its member accounts that are targeted for source monitoring.</p>
 * @public
 */
export interface SourceAwsOrgUnit {
  /**
   * <p>The identifier of the Organizations organizational unit.</p>
   * @public
   */
  organizationalUnitId: string | undefined;

  /**
   * <p>The Amazon Web Services account IDs that belong to this organizational unit and are targeted for source monitoring.</p>
   * @public
   */
  accountIds?: string[] | undefined;
}

/**
 * <p>Configuration for Amazon Web Services Organization-wide source account integration. Use this configuration to monitor Amazon Web Services resources across multiple accounts within an organization or within targeted organizational units.</p>
 * @public
 */
export interface SourceAwsOrgConfiguration {
  /**
   * <p>The account type for this configuration. For Amazon Web Services Organization-level configurations, this value is <code>source</code>.</p>
   * @public
   */
  accountType: SourceAccountType | undefined;

  /**
   * <p>The organizational units within the Amazon Web Services Organization that are targeted for source monitoring.</p>
   * @public
   */
  organizationalUnit: SourceAwsOrgUnit | undefined;

  /**
   * <p>The current deployment state of the Amazon Web Services Organization-wide source configuration.</p>
   * @public
   */
  deploymentState?: OrgSourceDeploymentState | undefined;
}

/**
 * <p>Union of all supported service configuration types. Each service has its own specific configuration structure.</p>
 * @public
 */
export type ServiceConfiguration =
  | ServiceConfiguration.AgentspaceMember
  | ServiceConfiguration.AwsMember
  | ServiceConfiguration.AzureMember
  | ServiceConfiguration.AzuredevopsMember
  | ServiceConfiguration.DynatraceMember
  | ServiceConfiguration.EventChannelMember
  | ServiceConfiguration.GithubMember
  | ServiceConfiguration.GitlabMember
  | ServiceConfiguration.McpserverMember
  | ServiceConfiguration.McpserverdatadogMember
  | ServiceConfiguration.McpservergrafanaMember
  | ServiceConfiguration.McpservernewrelicMember
  | ServiceConfiguration.Mcpserversigv4Member
  | ServiceConfiguration.McpserversplunkMember
  | ServiceConfiguration.MsteamsMember
  | ServiceConfiguration.PagerdutyMember
  | ServiceConfiguration.ReleaseManagementMember
  | ServiceConfiguration.RemoteagentMember
  | ServiceConfiguration.Remoteagentsigv4Member
  | ServiceConfiguration.ServicenowMember
  | ServiceConfiguration.SlackMember
  | ServiceConfiguration.SourceAwsMember
  | ServiceConfiguration.SourceAwsOrgMember
  | ServiceConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace ServiceConfiguration {
  /**
   * <p>AWS source account configuration for monitoring resources.</p>
   * @public
   */
  export interface SourceAwsMember {
    sourceAws: SourceAwsConfiguration;
    sourceAwsOrg?: never;
    aws?: never;
    github?: never;
    slack?: never;
    dynatrace?: never;
    servicenow?: never;
    mcpservernewrelic?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    eventChannel?: never;
    azure?: never;
    azuredevops?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    msteams?: never;
    agentspace?: never;
    releaseManagement?: never;
    $unknown?: never;
  }

  /**
   * <p>The Amazon Web Services Organization source configuration used to monitor resources across an entire Amazon Web Services Organization or specified organizational units.</p>
   * @public
   */
  export interface SourceAwsOrgMember {
    sourceAws?: never;
    sourceAwsOrg: SourceAwsOrgConfiguration;
    aws?: never;
    github?: never;
    slack?: never;
    dynatrace?: never;
    servicenow?: never;
    mcpservernewrelic?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    eventChannel?: never;
    azure?: never;
    azuredevops?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    msteams?: never;
    agentspace?: never;
    releaseManagement?: never;
    $unknown?: never;
  }

  /**
   * <p>AWS monitor account configuration.</p>
   * @public
   */
  export interface AwsMember {
    sourceAws?: never;
    sourceAwsOrg?: never;
    aws: AWSConfiguration;
    github?: never;
    slack?: never;
    dynatrace?: never;
    servicenow?: never;
    mcpservernewrelic?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    eventChannel?: never;
    azure?: never;
    azuredevops?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    msteams?: never;
    agentspace?: never;
    releaseManagement?: never;
    $unknown?: never;
  }

  /**
   * <p>GitHub repository integration configuration.</p>
   * @public
   */
  export interface GithubMember {
    sourceAws?: never;
    sourceAwsOrg?: never;
    aws?: never;
    github: GitHubConfiguration;
    slack?: never;
    dynatrace?: never;
    servicenow?: never;
    mcpservernewrelic?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    eventChannel?: never;
    azure?: never;
    azuredevops?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    msteams?: never;
    agentspace?: never;
    releaseManagement?: never;
    $unknown?: never;
  }

  /**
   * <p>Slack workspace integration configuration.</p>
   * @public
   */
  export interface SlackMember {
    sourceAws?: never;
    sourceAwsOrg?: never;
    aws?: never;
    github?: never;
    slack: SlackConfiguration;
    dynatrace?: never;
    servicenow?: never;
    mcpservernewrelic?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    eventChannel?: never;
    azure?: never;
    azuredevops?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    msteams?: never;
    agentspace?: never;
    releaseManagement?: never;
    $unknown?: never;
  }

  /**
   * <p>Dynatrace monitoring integration configuration.</p>
   * @public
   */
  export interface DynatraceMember {
    sourceAws?: never;
    sourceAwsOrg?: never;
    aws?: never;
    github?: never;
    slack?: never;
    dynatrace: DynatraceConfiguration;
    servicenow?: never;
    mcpservernewrelic?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    eventChannel?: never;
    azure?: never;
    azuredevops?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    msteams?: never;
    agentspace?: never;
    releaseManagement?: never;
    $unknown?: never;
  }

  /**
   * <p>ServiceNow instance integration configuration.</p>
   * @public
   */
  export interface ServicenowMember {
    sourceAws?: never;
    sourceAwsOrg?: never;
    aws?: never;
    github?: never;
    slack?: never;
    dynatrace?: never;
    servicenow: ServiceNowConfiguration;
    mcpservernewrelic?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    eventChannel?: never;
    azure?: never;
    azuredevops?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    msteams?: never;
    agentspace?: never;
    releaseManagement?: never;
    $unknown?: never;
  }

  /**
   * <p>NewRelic instance integration configuration.</p>
   * @public
   */
  export interface McpservernewrelicMember {
    sourceAws?: never;
    sourceAwsOrg?: never;
    aws?: never;
    github?: never;
    slack?: never;
    dynatrace?: never;
    servicenow?: never;
    mcpservernewrelic: MCPServerNewRelicConfiguration;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    eventChannel?: never;
    azure?: never;
    azuredevops?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    msteams?: never;
    agentspace?: never;
    releaseManagement?: never;
    $unknown?: never;
  }

  /**
   * <p>Datadog MCP server integration configuration.</p>
   * @public
   */
  export interface McpserverdatadogMember {
    sourceAws?: never;
    sourceAwsOrg?: never;
    aws?: never;
    github?: never;
    slack?: never;
    dynatrace?: never;
    servicenow?: never;
    mcpservernewrelic?: never;
    mcpserverdatadog: MCPServerDatadogConfiguration;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    eventChannel?: never;
    azure?: never;
    azuredevops?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    msteams?: never;
    agentspace?: never;
    releaseManagement?: never;
    $unknown?: never;
  }

  /**
   * <p>MCP (Model Context Protocol) server integration configuration.</p>
   * @public
   */
  export interface McpserverMember {
    sourceAws?: never;
    sourceAwsOrg?: never;
    aws?: never;
    github?: never;
    slack?: never;
    dynatrace?: never;
    servicenow?: never;
    mcpservernewrelic?: never;
    mcpserverdatadog?: never;
    mcpserver: MCPServerConfiguration;
    gitlab?: never;
    mcpserversplunk?: never;
    eventChannel?: never;
    azure?: never;
    azuredevops?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    msteams?: never;
    agentspace?: never;
    releaseManagement?: never;
    $unknown?: never;
  }

  /**
   * <p>GitLab project integration configuration.</p>
   * @public
   */
  export interface GitlabMember {
    sourceAws?: never;
    sourceAwsOrg?: never;
    aws?: never;
    github?: never;
    slack?: never;
    dynatrace?: never;
    servicenow?: never;
    mcpservernewrelic?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab: GitLabConfiguration;
    mcpserversplunk?: never;
    eventChannel?: never;
    azure?: never;
    azuredevops?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    msteams?: never;
    agentspace?: never;
    releaseManagement?: never;
    $unknown?: never;
  }

  /**
   * <p>Splunk MCP server integration configuration.</p>
   * @public
   */
  export interface McpserversplunkMember {
    sourceAws?: never;
    sourceAwsOrg?: never;
    aws?: never;
    github?: never;
    slack?: never;
    dynatrace?: never;
    servicenow?: never;
    mcpservernewrelic?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk: MCPServerSplunkConfiguration;
    eventChannel?: never;
    azure?: never;
    azuredevops?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    msteams?: never;
    agentspace?: never;
    releaseManagement?: never;
    $unknown?: never;
  }

  /**
   * <p>Event Channel instance integration configuration.</p>
   * @public
   */
  export interface EventChannelMember {
    sourceAws?: never;
    sourceAwsOrg?: never;
    aws?: never;
    github?: never;
    slack?: never;
    dynatrace?: never;
    servicenow?: never;
    mcpservernewrelic?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    eventChannel: EventChannelConfiguration;
    azure?: never;
    azuredevops?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    msteams?: never;
    agentspace?: never;
    releaseManagement?: never;
    $unknown?: never;
  }

  /**
   * <p>Azure subscription integration configuration.</p>
   * @public
   */
  export interface AzureMember {
    sourceAws?: never;
    sourceAwsOrg?: never;
    aws?: never;
    github?: never;
    slack?: never;
    dynatrace?: never;
    servicenow?: never;
    mcpservernewrelic?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    eventChannel?: never;
    azure: AzureConfiguration;
    azuredevops?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    msteams?: never;
    agentspace?: never;
    releaseManagement?: never;
    $unknown?: never;
  }

  /**
   * <p>Azure DevOps project integration configuration.</p>
   * @public
   */
  export interface AzuredevopsMember {
    sourceAws?: never;
    sourceAwsOrg?: never;
    aws?: never;
    github?: never;
    slack?: never;
    dynatrace?: never;
    servicenow?: never;
    mcpservernewrelic?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    eventChannel?: never;
    azure?: never;
    azuredevops: AzureDevOpsConfiguration;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    msteams?: never;
    agentspace?: never;
    releaseManagement?: never;
    $unknown?: never;
  }

  /**
   * <p>Grafana MCP server integration configuration.</p>
   * @public
   */
  export interface McpservergrafanaMember {
    sourceAws?: never;
    sourceAwsOrg?: never;
    aws?: never;
    github?: never;
    slack?: never;
    dynatrace?: never;
    servicenow?: never;
    mcpservernewrelic?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    eventChannel?: never;
    azure?: never;
    azuredevops?: never;
    mcpservergrafana: MCPServerGrafanaConfiguration;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    msteams?: never;
    agentspace?: never;
    releaseManagement?: never;
    $unknown?: never;
  }

  /**
   * <p>PagerDuty integration configuration</p>
   * @public
   */
  export interface PagerdutyMember {
    sourceAws?: never;
    sourceAwsOrg?: never;
    aws?: never;
    github?: never;
    slack?: never;
    dynatrace?: never;
    servicenow?: never;
    mcpservernewrelic?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    eventChannel?: never;
    azure?: never;
    azuredevops?: never;
    mcpservergrafana?: never;
    pagerduty: PagerDutyConfiguration;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    msteams?: never;
    agentspace?: never;
    releaseManagement?: never;
    $unknown?: never;
  }

  /**
   * <p>SigV4-authenticated MCP server integration configuration.</p>
   * @public
   */
  export interface Mcpserversigv4Member {
    sourceAws?: never;
    sourceAwsOrg?: never;
    aws?: never;
    github?: never;
    slack?: never;
    dynatrace?: never;
    servicenow?: never;
    mcpservernewrelic?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    eventChannel?: never;
    azure?: never;
    azuredevops?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4: MCPServerSigV4Configuration;
    remoteagent?: never;
    remoteagentsigv4?: never;
    msteams?: never;
    agentspace?: never;
    releaseManagement?: never;
    $unknown?: never;
  }

  /**
   * <p>Remote A2A agent integration configuration (token-based auth).</p>
   * @public
   */
  export interface RemoteagentMember {
    sourceAws?: never;
    sourceAwsOrg?: never;
    aws?: never;
    github?: never;
    slack?: never;
    dynatrace?: never;
    servicenow?: never;
    mcpservernewrelic?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    eventChannel?: never;
    azure?: never;
    azuredevops?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent: RemoteAgentConfiguration;
    remoteagentsigv4?: never;
    msteams?: never;
    agentspace?: never;
    releaseManagement?: never;
    $unknown?: never;
  }

  /**
   * <p>Remote A2A agent integration configuration (SigV4 auth).</p>
   * @public
   */
  export interface Remoteagentsigv4Member {
    sourceAws?: never;
    sourceAwsOrg?: never;
    aws?: never;
    github?: never;
    slack?: never;
    dynatrace?: never;
    servicenow?: never;
    mcpservernewrelic?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    eventChannel?: never;
    azure?: never;
    azuredevops?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4: RemoteAgentSigV4Configuration;
    msteams?: never;
    agentspace?: never;
    releaseManagement?: never;
    $unknown?: never;
  }

  /**
   * <p>The configuration for connecting a Microsoft Teams team to the DevOps Agent service.</p>
   * @public
   */
  export interface MsteamsMember {
    sourceAws?: never;
    sourceAwsOrg?: never;
    aws?: never;
    github?: never;
    slack?: never;
    dynatrace?: never;
    servicenow?: never;
    mcpservernewrelic?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    eventChannel?: never;
    azure?: never;
    azuredevops?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    msteams: MSTeamsConfiguration;
    agentspace?: never;
    releaseManagement?: never;
    $unknown?: never;
  }

  /**
   * <p>The configuration for a service of type AgentSpace. Specify this configuration when associating or registering another AgentSpace as a service.</p>
   * @public
   */
  export interface AgentspaceMember {
    sourceAws?: never;
    sourceAwsOrg?: never;
    aws?: never;
    github?: never;
    slack?: never;
    dynatrace?: never;
    servicenow?: never;
    mcpservernewrelic?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    eventChannel?: never;
    azure?: never;
    azuredevops?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    msteams?: never;
    agentspace: AgentSpaceConfiguration;
    releaseManagement?: never;
    $unknown?: never;
  }

  /**
   * <p>Release management network environment configuration</p>
   * @public
   */
  export interface ReleaseManagementMember {
    sourceAws?: never;
    sourceAwsOrg?: never;
    aws?: never;
    github?: never;
    slack?: never;
    dynatrace?: never;
    servicenow?: never;
    mcpservernewrelic?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    eventChannel?: never;
    azure?: never;
    azuredevops?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    msteams?: never;
    agentspace?: never;
    releaseManagement: ReleaseManagementConfiguration;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    sourceAws?: never;
    sourceAwsOrg?: never;
    aws?: never;
    github?: never;
    slack?: never;
    dynatrace?: never;
    servicenow?: never;
    mcpservernewrelic?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    eventChannel?: never;
    azure?: never;
    azuredevops?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    msteams?: never;
    agentspace?: never;
    releaseManagement?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    sourceAws: (value: SourceAwsConfiguration) => T;
    sourceAwsOrg: (value: SourceAwsOrgConfiguration) => T;
    aws: (value: AWSConfiguration) => T;
    github: (value: GitHubConfiguration) => T;
    slack: (value: SlackConfiguration) => T;
    dynatrace: (value: DynatraceConfiguration) => T;
    servicenow: (value: ServiceNowConfiguration) => T;
    mcpservernewrelic: (value: MCPServerNewRelicConfiguration) => T;
    mcpserverdatadog: (value: MCPServerDatadogConfiguration) => T;
    mcpserver: (value: MCPServerConfiguration) => T;
    gitlab: (value: GitLabConfiguration) => T;
    mcpserversplunk: (value: MCPServerSplunkConfiguration) => T;
    eventChannel: (value: EventChannelConfiguration) => T;
    azure: (value: AzureConfiguration) => T;
    azuredevops: (value: AzureDevOpsConfiguration) => T;
    mcpservergrafana: (value: MCPServerGrafanaConfiguration) => T;
    pagerduty: (value: PagerDutyConfiguration) => T;
    mcpserversigv4: (value: MCPServerSigV4Configuration) => T;
    remoteagent: (value: RemoteAgentConfiguration) => T;
    remoteagentsigv4: (value: RemoteAgentSigV4Configuration) => T;
    msteams: (value: MSTeamsConfiguration) => T;
    agentspace: (value: AgentSpaceConfiguration) => T;
    releaseManagement: (value: ReleaseManagementConfiguration) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Criteria that choose which investigations post to an integration, by priority, source integration and triage outcome. A field that you omit doesn't filter.</p>
 * @public
 */
export interface NotificationFilter {
  /**
   * <p>The investigation priorities that post to the integration. AWS DevOps Agent doesn't post updates about an investigation whose priority isn't in this list.</p>
   * @public
   */
  priorities?: NotificationFilterPriority[] | undefined;

  /**
   * <p>The IDs of the associations, in the same agent space, whose investigations post to the integration. An investigation's source is the integration that started it. An investigation without a source always matches. Valid only on Slack and Microsoft Teams associations.</p>
   * @public
   */
  sourceAssociationIds?: string[] | undefined;

  /**
   * <p>The triage outcomes whose notices AWS DevOps Agent leaves out. <code>LINKED</code> leaves out notices that triage linked an incident to another investigation, and <code>SKIPPED</code> leaves out notices that triage skipped one. A left-out outcome also leaves out the later notice when the incident is unlinked, unskipped or canceled.</p>
   * @public
   */
  excludedTriageOutcomes?: NotificationFilterTriageOutcome[] | undefined;
}

/**
 * <p>Controls the notifications that AWS DevOps Agent posts to an integration: whether it posts, and which investigations it posts. An association without a notification policy receives every notification.</p>
 * @public
 */
export interface NotificationPolicy {
  /**
   * <p>Whether AWS DevOps Agent posts notifications to the integration. <code>DISABLED</code> stops investigation updates, mitigation updates, custom agent notifications and triage notices. If you omit this field, notifications are on.</p>
   * @public
   */
  delivery?: NotificationDeliveryStatus | undefined;

  /**
   * <p>Chooses which investigations post to the integration. A post goes to the integration only when it matches every field that you set. If you omit this field, every investigation posts. The filter doesn't apply to custom agent notifications.</p>
   * @public
   */
  filter?: NotificationFilter | undefined;
}

/**
 * <p>Input for creating a new service association within an AgentSpace.</p>
 * @public
 */
export interface AssociateServiceInput {
  /**
   * <p>The unique identifier of the AgentSpace</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier of the service.</p>
   * @public
   */
  serviceId: string | undefined;

  /**
   * <p>The configuration that directs how AgentSpace interacts with the given service.</p>
   * @public
   */
  configuration: ServiceConfiguration | undefined;

  /**
   * <p>Enabled capabilities for this association.</p>
   * @public
   */
  capabilities?: Partial<Record<CapabilityType, CapabilityConfiguration>> | undefined;

  /**
   * <p>The notification policy to set on the new association. If you omit it, the association receives every notification.</p>
   * @public
   */
  notificationPolicy?: NotificationPolicy | undefined;
}

/**
 * <p>Represents a service association within an AgentSpace, defining how the agent interacts with external services.</p>
 * @public
 */
export interface Association {
  /**
   * <p>The unique identifier of the AgentSpace</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The timestamp when the resource was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the resource was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>Validation status</p>
   * @public
   */
  status?: ValidationStatus | undefined;

  /**
   * <p>The unique identifier of the given association.</p>
   * @public
   */
  associationId: string | undefined;

  /**
   * <p>The identifier for associated service</p>
   * @public
   */
  serviceId: string | undefined;

  /**
   * <p>The configuration that directs how AgentSpace interacts with the given service.</p>
   * @public
   */
  configuration: ServiceConfiguration | undefined;

  /**
   * <p>Enabled capabilities for this association.</p>
   * @public
   */
  capabilities?: Partial<Record<CapabilityType, CapabilityConfiguration>> | undefined;

  /**
   * <p>The notification policy stored on the association, if it has one.</p>
   * @public
   */
  notificationPolicy?: NotificationPolicy | undefined;
}

/**
 * <p>Generic webhook configuration for services that support webhook notifications.</p>
 * @public
 */
export interface GenericWebhook {
  /**
   * <p>The webhook URL endpoint</p>
   * @public
   */
  webhookUrl?: string | undefined;

  /**
   * <p>The unique webhook identifier</p>
   * @public
   */
  webhookId?: string | undefined;

  /**
   * <p>The webhook authentication type</p>
   * @public
   */
  webhookType?: WebhookType | undefined;

  /**
   * <p>The webhook secret for authentication</p>
   * @public
   */
  webhookSecret?: string | undefined;

  /**
   * <p>API Key for API Key webhook authentication</p>
   * @public
   */
  apiKey?: string | undefined;
}

/**
 * <p>Output containing the newly created association and optional webhook configuration.</p>
 * @public
 */
export interface AssociateServiceOutput {
  /**
   * <p>Represents a service association within an AgentSpace, defining how the agent interacts with external services.</p>
   * @public
   */
  association: Association | undefined;

  /**
   * <p>Generic webhook configuration</p>
   * @public
   */
  webhook?: GenericWebhook | undefined;
}

/**
 * <p>Describes one specific validation failure for an input member.</p>
 * @public
 */
export interface ValidationExceptionField {
  /**
   * <p>A JSONPointer expression to the structure member whose value failed to satisfy the modeled constraints.</p>
   * @public
   */
  path: string | undefined;

  /**
   * <p>A detailed description of the validation failure.</p>
   * @public
   */
  message: string | undefined;
}

/**
 * <p>Input for removing a service association from an AgentSpace.</p>
 * @public
 */
export interface DisassociateServiceInput {
  /**
   * <p>The unique identifier of the AgentSpace</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier of the given association.</p>
   * @public
   */
  associationId: string | undefined;
}

/**
 * <p>Empty output for successful service disassociation.</p>
 * @public
 */
export interface DisassociateServiceOutput {}

/**
 * <p>Input for retrieving a specific service association.</p>
 * @public
 */
export interface GetAssociationInput {
  /**
   * <p>The unique identifier of the AgentSpace</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier of the given association.</p>
   * @public
   */
  associationId: string | undefined;
}

/**
 * <p>Output containing the requested association details.</p>
 * @public
 */
export interface GetAssociationOutput {
  /**
   * <p>Represents a service association within an AgentSpace, defining how the agent interacts with external services.</p>
   * @public
   */
  association: Association | undefined;
}

/**
 * <p>Input for listing service associations within an AgentSpace.</p>
 * @public
 */
export interface ListAssociationsInput {
  /**
   * <p>The unique identifier of the AgentSpace</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>Maximum number of results to return in a single call.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Token for the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>A comma-separated list of service types to filter list associations output</p>
   * @public
   */
  filterServiceTypes?: string | undefined;
}

/**
 * <p>Output containing a list of service associations and pagination token.</p>
 * @public
 */
export interface ListAssociationsOutput {
  /**
   * <p>Token to retrieve the next page of results, if there are more results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The list of associations.</p>
   * @public
   */
  associations: Association[] | undefined;
}

/**
 * <p>Input for listing service webhooks within an association.</p>
 * @public
 */
export interface ListWebhooksInput {
  /**
   * <p>The unique identifier of the AgentSpace</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier of the given association.</p>
   * @public
   */
  associationId: string | undefined;
}

/**
 * <p>Represents a complete Webhook with all its properties, and unique identifier.</p>
 * @public
 */
export interface Webhook {
  /**
   * <p>Webhook endpoint URL.</p>
   * @public
   */
  webhookUrl: string | undefined;

  /**
   * <p>Webhook authentication type.</p>
   * @public
   */
  webhookType?: WebhookType | undefined;

  /**
   * <p>The unique identifier of the Webhook</p>
   * @public
   */
  webhookId: string | undefined;
}

/**
 * <p>Output containing a list of service association webhooks.</p>
 * @public
 */
export interface ListWebhooksOutput {
  /**
   * <p>The list of association webhooks.</p>
   * @public
   */
  webhooks: Webhook[] | undefined;
}

/**
 * <p>Input for updating an existing service association. Present fields are fully replaced; absent fields are left unchanged.</p>
 * @public
 */
export interface UpdateAssociationInput {
  /**
   * <p>The unique identifier of the AgentSpace</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier of the given association.</p>
   * @public
   */
  associationId: string | undefined;

  /**
   * <p>The configuration that directs how AgentSpace interacts with the given service. The entire configuration is replaced on update.</p>
   * @public
   */
  configuration: ServiceConfiguration | undefined;

  /**
   * <p>Enabled capabilities for this association.</p>
   * @public
   */
  capabilities?: Partial<Record<CapabilityType, CapabilityConfiguration>> | undefined;

  /**
   * <p>The notification policy to set on the association. It replaces the stored policy: a policy without <code>delivery</code> turns notifications on, and one without <code>filter</code> removes the filter. If you omit this field, the stored policy doesn't change.</p>
   * @public
   */
  notificationPolicy?: NotificationPolicy | undefined;
}

/**
 * <p>Output containing the updated association and optional webhook configuration.</p>
 * @public
 */
export interface UpdateAssociationOutput {
  /**
   * <p>Represents a service association within an AgentSpace, defining how the agent interacts with external services.</p>
   * @public
   */
  association: Association | undefined;

  /**
   * <p>Generic webhook configuration</p>
   * @public
   */
  webhook?: GenericWebhook | undefined;
}

/**
 * <p>Input for validating an aws association</p>
 * @public
 */
export interface ValidateAwsAssociationsInput {
  /**
   * <p>The unique identifier of the AgentSpace</p>
   * @public
   */
  agentSpaceId: string | undefined;
}

/**
 * <p>Empty Output for successful validating an aws association</p>
 * @public
 */
export interface ValidateAwsAssociationsOutput {}

/**
 * <p>Input for creating a new AgentSpace.</p>
 * @public
 */
export interface CreateAgentSpaceInput {
  /**
   * <p>The name of the AgentSpace.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The description of the AgentSpace.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The locale for the AgentSpace, which determines the language used in agent responses.</p>
   * @public
   */
  locale?: string | undefined;

  /**
   * <p>The ARN of the AWS Key Management Service (AWS KMS) customer managed key that's used to encrypt resources.</p>
   * @public
   */
  kmsKeyArn?: string | undefined;

  /**
   * <p>Client-provided token to ensure request idempotency. When the same token is provided in subsequent calls, the same response is returned within a 8-hour window.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>Tags to add to the AgentSpace at creation time.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The preferences to configure on the agent space. Preferences not provided take their default values.</p>
   * @public
   */
  preferences?: Partial<Record<AgentSpacePreferenceKey, boolean>> | undefined;

  /**
   * <p>Specifies whether the AgentSpace's Amazon Web Services source configuration targets an individual Amazon Web Services account or an Amazon Web Services Organization.</p>
   * @public
   */
  awsSourceMode?: AwsSourceMode | undefined;
}

/**
 * <p>Output containing the newly created AgentSpace.</p>
 * @public
 */
export interface CreateAgentSpaceOutput {
  /**
   * <p>Represents a complete AgentSpace with all its properties, timestamps, encryption settings, and unique identifier.</p>
   * @public
   */
  agentSpace: AgentSpace | undefined;

  /**
   * <p>Tags associated with the created AgentSpace.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>Input for deleting an AgentSpace.</p>
 * @public
 */
export interface DeleteAgentSpaceInput {
  /**
   * <p>The unique identifier of the AgentSpace</p>
   * @public
   */
  agentSpaceId: string | undefined;
}

/**
 * <p>Empty output for successful AgentSpace deletion.</p>
 * @public
 */
export interface DeleteAgentSpaceOutput {}

/**
 * <p>Input for disabling the Operator App for an AgentSpace.</p>
 * @public
 */
export interface DisableOperatorAppInput {
  /**
   * <p>The unique identifier of the AgentSpace</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The authentication flow configured for the operator App. e.g. idc</p>
   * @public
   */
  authFlow?: AuthFlow | undefined;
}

/**
 * <p>Input for enabling the Operator App for an AgentSpace.</p>
 * @public
 */
export interface EnableOperatorAppInput {
  /**
   * <p>The unique identifier of the AgentSpace</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The authentication flow configured for the operator App. e.g. iam or idc</p>
   * @public
   */
  authFlow: AuthFlow | undefined;

  /**
   * <p>The IAM role end users assume to access AIDevOps APIs</p>
   * @public
   */
  operatorAppRoleArn: string | undefined;

  /**
   * <p>The IdC instance Arn used to create an IdC auth application</p>
   * @public
   */
  idcInstanceArn?: string | undefined;

  /**
   * <p>The OIDC issuer URL of the external Identity Provider</p>
   * @public
   */
  issuerUrl?: string | undefined;

  /**
   * <p>The OIDC client ID for the IdP application</p>
   * @public
   */
  idpClientId?: string | undefined;

  /**
   * <p>The OIDC client secret for the IdP application</p>
   * @public
   */
  idpClientSecret?: string | undefined;

  /**
   * <p>The Identity Provider name (e.g., Entra, Okta, Google)</p>
   * @public
   */
  provider?: string | undefined;
}

/**
 * <p>Configuration for IAM-based authentication flow for the Operator App.</p>
 * @public
 */
export interface IamAuthConfiguration {
  /**
   * <p>The IAM role end users assume to access AIDevOps APIs</p>
   * @public
   */
  operatorAppRoleArn: string | undefined;

  /**
   * <p>The timestamp when the Operator App IAM auth flow was enabled.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the Operator App IAM auth flow was updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * <p>Configuration for AWS Identity Center (IdC) authentication flow for the Operator App.</p>
 * @public
 */
export interface IdcAuthConfiguration {
  /**
   * <p>The IAM role end users assume to access AIDevOps APIs</p>
   * @public
   */
  operatorAppRoleArn: string | undefined;

  /**
   * <p>The IdC instance Arn used to create an IdC auth application</p>
   * @public
   */
  idcInstanceArn: string | undefined;

  /**
   * <p>The IdC application Arn created for IdC auth</p>
   * @public
   */
  idcApplicationArn?: string | undefined;

  /**
   * <p>The timestamp when the Operator App IdC auth flow was enabled.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the Operator App IdC auth flow was updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * <p>Configuration for external Identity Provider OIDC authentication flow for the Operator App.</p>
 * @public
 */
export interface IdpAuthConfiguration {
  /**
   * <p>The OIDC issuer URL of the external Identity Provider</p>
   * @public
   */
  issuerUrl: string | undefined;

  /**
   * <p>The OIDC client ID for the IdP application</p>
   * @public
   */
  clientId: string | undefined;

  /**
   * <p>The IAM role end users assume to access AIDevOps APIs</p>
   * @public
   */
  operatorAppRoleArn: string | undefined;

  /**
   * <p>The Identity Provider name (e.g., Entra, Okta, Google)</p>
   * @public
   */
  provider: string | undefined;

  /**
   * <p>The timestamp when the Operator App IdP auth flow was enabled.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the Operator App IdP auth flow was updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * <p>Output containing the enabled Operator App configuration.</p>
 * @public
 */
export interface EnableOperatorAppOutput {
  /**
   * <p>The unique identifier of the AgentSpace</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The URL for operators to access the Operator App</p>
   * @public
   */
  operatorAppUrl?: string | undefined;

  /**
   * <p>Configuration for IAM-based authentication flow for the Operator App.</p>
   * @public
   */
  iam?: IamAuthConfiguration | undefined;

  /**
   * <p>Configuration for AWS Identity Center (IdC) authentication flow for the Operator App.</p>
   * @public
   */
  idc?: IdcAuthConfiguration | undefined;

  /**
   * <p>Configuration for external Identity Provider OIDC authentication flow for the Operator App.</p>
   * @public
   */
  idp?: IdpAuthConfiguration | undefined;
}

/**
 * <p>Input for retrieving a specific AgentSpace by ID.</p>
 * @public
 */
export interface GetAgentSpaceInput {
  /**
   * <p>The unique identifier of the AgentSpace</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>How much data to include in the response.</p>
   * @public
   */
  includedData?: IncludedData | undefined;
}

/**
 * <p>Output containing the requested AgentSpace details.</p>
 * @public
 */
export interface GetAgentSpaceOutput {
  /**
   * <p>Represents a complete AgentSpace with all its properties, timestamps, encryption settings, and unique identifier.</p>
   * @public
   */
  agentSpace: AgentSpace | undefined;

  /**
   * <p>Tags associated with the AgentSpace.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>Input for retrieving Operator App configuration.</p>
 * @public
 */
export interface GetOperatorAppInput {
  /**
   * <p>The unique identifier of the AgentSpace</p>
   * @public
   */
  agentSpaceId: string | undefined;
}

/**
 * <p>Output containing the Operator App configuration including authentication details.</p>
 * @public
 */
export interface GetOperatorAppOutput {
  /**
   * <p>The URL for operators to access the Operator App</p>
   * @public
   */
  operatorAppUrl?: string | undefined;

  /**
   * <p>Configuration for IAM-based authentication flow for the Operator App.</p>
   * @public
   */
  iam?: IamAuthConfiguration | undefined;

  /**
   * <p>Configuration for AWS Identity Center (IdC) authentication flow for the Operator App.</p>
   * @public
   */
  idc?: IdcAuthConfiguration | undefined;

  /**
   * <p>Configuration for external Identity Provider OIDC authentication flow for the Operator App.</p>
   * @public
   */
  idp?: IdpAuthConfiguration | undefined;
}

/**
 * <p>Input for listing AgentSpaces with pagination support.</p>
 * @public
 */
export interface ListAgentSpacesInput {
  /**
   * <p>Maximum number of results to return in a single call.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Token for the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>How much data to include in the response.</p>
   * @public
   */
  includedData?: IncludedData | undefined;
}

/**
 * <p>Output containing a list of AgentSpaces and pagination token.</p>
 * @public
 */
export interface ListAgentSpacesOutput {
  /**
   * <p>Token to retrieve the next page of results, if there are more results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The list of AgentSpaces.</p>
   * @public
   */
  agentSpaces: AgentSpace[] | undefined;
}

/**
 * <p>Input for updating an existing AgentSpace's properties. All fields except agentSpaceId are optional for partial updates.</p>
 * @public
 */
export interface UpdateAgentSpaceInput {
  /**
   * <p>The unique identifier of the AgentSpace</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The updated name of the AgentSpace.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The updated description of the AgentSpace.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The updated locale for the AgentSpace, which determines the language used in agent responses.</p>
   * @public
   */
  locale?: string | undefined;

  /**
   * <p>The preferences to configure on the agent space. When provided, this replaces the full set of configured preferences; preferences not included revert to their default values. When omitted, the current preferences are left unchanged.</p>
   * @public
   */
  preferences?: Partial<Record<AgentSpacePreferenceKey, boolean>> | undefined;

  /**
   * <p>Specifies whether the AgentSpace's Amazon Web Services source configuration targets an individual Amazon Web Services account or an Amazon Web Services Organization. Use this parameter to switch an existing AgentSpace between source modes.</p>
   * @public
   */
  awsSourceMode?: AwsSourceMode | undefined;
}

/**
 * <p>Output containing the updated AgentSpace.</p>
 * @public
 */
export interface UpdateAgentSpaceOutput {
  /**
   * <p>Represents a complete AgentSpace with all its properties, timestamps, encryption settings, and unique identifier.</p>
   * @public
   */
  agentSpace: AgentSpace | undefined;
}

/**
 * <p>Input for updating the external Identity Provider configuration for the Operator App.</p>
 * @public
 */
export interface UpdateOperatorAppIdpConfigInput {
  /**
   * <p>The unique identifier of the AgentSpace</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The OIDC client secret for the IdP application</p>
   * @public
   */
  idpClientSecret?: string | undefined;
}

/**
 * <p>Output containing the updated IdP configuration.</p>
 * @public
 */
export interface UpdateOperatorAppIdpConfigOutput {
  /**
   * <p>The unique identifier of the AgentSpace</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>Configuration for external Identity Provider OIDC authentication flow for the Operator App.</p>
   * @public
   */
  idp: IdpAuthConfiguration | undefined;
}

/**
 * <p>Contains the service details for an AgentSpace integration, including the role that AWS DevOps Agent assumes as this AgentSpace's identity when it calls linked AgentSpaces.</p>
 * @public
 */
export interface AgentSpaceServiceDetails {
  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role that AWS DevOps Agent assumes as this AgentSpace's identity when it calls linked AgentSpaces.</p>
   * @public
   */
  assumableRoleArn: string | undefined;
}

/**
 * <p>An approval decision supplied when resuming a paused agent execution. When an agent execution pauses to request approval for an elevated action, SendMessage streams an approval request carrying interrupt identifiers. This structure carries the decision back to the service — which paused tool invocation is being resumed, the opaque interrupt identifier that resumes it, the identifier of the approval request being resolved, optional display text of the control the user chose, and the action taken (APPROVED or REJECTED) — so the service can resume the paused execution. All members are optional on the wire; service-side validation is applied against the populated subset.</p>
 * @public
 */
export interface ApprovalAction {
  /**
   * <p>Identifier of the specific paused tool invocation that requested approval. Correlates the approval decision back to the paused invocation.</p>
   * @public
   */
  toolUseId?: string | undefined;

  /**
   * <p>An opaque resume identifier issued by the service when an agent execution pauses for approval. Provide it when resuming so the service can resume the correct paused execution.</p>
   * @public
   */
  interruptId?: string | undefined;

  /**
   * <p>Identifier of the approval request being resolved.</p>
   * @public
   */
  approvalId?: string | undefined;

  /**
   * <p>Optional display text of the UI control the user chose (for example, "Approve Exact", "Approve Broader", or "Reject"), provided as auxiliary decision context.</p>
   * @public
   */
  buttonText?: string | undefined;

  /**
   * <p>The action taken on the approval request — APPROVED or REJECTED.</p>
   * @public
   */
  action?: ApprovalActionType | undefined;
}

/**
 * <p>Tool-invocation pattern primitive used to express both an agent-requested approval and a finalized approval. The primitive is uniform across AWS and third-party tools: a tool identifier plus a map of argument pins that narrow which invocations the pattern matches.</p>
 * @public
 */
export interface ApprovalPattern {
  /**
   * <p>Identifier of the tool the pattern applies to (e.g. `use_aws` for AWS actions, or a third-party tool name).</p>
   * @public
   */
  tool: string | undefined;

  /**
   * <p>Argument constraints that narrow which tool invocations the pattern matches. For AWS tools, the map must include `operation` (the IAM action, e.g. `ec2:AuthorizeSecurityGroupIngress`) and `resource_arn` (the resource ARN or ARN glob); additional narrowing arguments go in further pin keys. The same `\{tool, argumentPins\}` shape is used uniformly for AWS and third-party tools, with tool-specific keys for third-party tools. Requests whose argument pins are collectively too large are rejected with a ValidationException.</p>
   * @public
   */
  argumentPins: Record<string, string> | undefined;
}

/**
 * <p>Represents an asset in an agent space, including its identifier, type, metadata, version, and timestamps.</p>
 * @public
 */
export interface Asset {
  /**
   * <p>The unique identifier for this asset</p>
   * @public
   */
  assetId: string | undefined;

  /**
   * <p>The type of this asset</p>
   * @public
   */
  assetType: string | undefined;

  /**
   * <p>The metadata for this asset</p>
   * @public
   */
  metadata: __DocumentType | undefined;

  /**
   * <p>The version number of this asset</p>
   * @public
   */
  version: number | undefined;

  /**
   * <p>Timestamp when this asset was created</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>Timestamp when this asset was last updated</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * <p>Content of an individual asset file</p>
 * @public
 */
export type AssetFileBody =
  | AssetFileBody.BytesMember
  | AssetFileBody.TextMember
  | AssetFileBody.$UnknownMember;

/**
 * @public
 */
export namespace AssetFileBody {
  /**
   * <p>Binary file content</p>
   * @public
   */
  export interface BytesMember {
    bytes: Uint8Array;
    text?: never;
    $unknown?: never;
  }

  /**
   * <p>Text file content</p>
   * @public
   */
  export interface TextMember {
    bytes?: never;
    text: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    bytes?: never;
    text?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    bytes: (value: Uint8Array) => T;
    text: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>A single file with path and content</p>
 * @public
 */
export interface AssetFileContent {
  /**
   * <p>The path of the file within the asset</p>
   * @public
   */
  path: string | undefined;

  /**
   * <p>The file content</p>
   * @public
   */
  body: AssetFileBody | undefined;

  /**
   * <p>Optional metadata for this file</p>
   * @public
   */
  metadata?: __DocumentType | undefined;
}

/**
 * <p>Content for an asset sourced from an external URL.</p>
 * @public
 */
export interface AssetSourceUrlContent {
  /**
   * <p>The source URL to import asset content from.</p>
   * @public
   */
  url: string | undefined;
}

/**
 * <p>A zip file containing asset files</p>
 * @public
 */
export interface AssetZipContent {
  /**
   * <p>The zip file bytes</p>
   * @public
   */
  zipFile: Uint8Array | undefined;
}

/**
 * <p>Content for an asset: a single file, a zip bundle, or a source URL to import from</p>
 * @public
 */
export type AssetContent =
  | AssetContent.FileMember
  | AssetContent.SourceUrlMember
  | AssetContent.ZipMember
  | AssetContent.$UnknownMember;

/**
 * @public
 */
export namespace AssetContent {
  /**
   * <p>A single file with path and content</p>
   * @public
   */
  export interface FileMember {
    file: AssetFileContent;
    zip?: never;
    sourceUrl?: never;
    $unknown?: never;
  }

  /**
   * <p>A zip file containing multiple files</p>
   * @public
   */
  export interface ZipMember {
    file?: never;
    zip: AssetZipContent;
    sourceUrl?: never;
    $unknown?: never;
  }

  /**
   * <p>A source URL to import asset content from</p>
   * @public
   */
  export interface SourceUrlMember {
    file?: never;
    zip?: never;
    sourceUrl: AssetSourceUrlContent;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    file?: never;
    zip?: never;
    sourceUrl?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    file: (value: AssetFileContent) => T;
    zip: (value: AssetZipContent) => T;
    sourceUrl: (value: AssetSourceUrlContent) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Represents a single file within an asset, including its path, content, version, and timestamps.</p>
 * @public
 */
export interface AssetFile {
  /**
   * <p>The path of this file within the asset</p>
   * @public
   */
  path: string | undefined;

  /**
   * <p>The content of this file</p>
   * @public
   */
  content: AssetFileBody | undefined;

  /**
   * <p>The metadata for this file</p>
   * @public
   */
  metadata?: __DocumentType | undefined;

  /**
   * <p>The asset version this file belongs to</p>
   * @public
   */
  version: number | undefined;

  /**
   * <p>Timestamp when this file was created</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>Timestamp when this file was last updated</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * <p>Summary of a file within an asset, including its path, version, and timestamps.</p>
 * @public
 */
export interface AssetFileSummary {
  /**
   * <p>The path of this file within the asset</p>
   * @public
   */
  path: string | undefined;

  /**
   * <p>The metadata for this file</p>
   * @public
   */
  metadata?: __DocumentType | undefined;

  /**
   * <p>The asset version this file belongs to</p>
   * @public
   */
  version: number | undefined;

  /**
   * <p>Timestamp when this file was created</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>Timestamp when this file was last updated</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * <p>Summary of an asset type, including its identifier and description.</p>
 * @public
 */
export interface AssetTypeSummary {
  /**
   * <p>The asset type identifier</p>
   * @public
   */
  assetType: string | undefined;

  /**
   * <p>A description of the asset type</p>
   * @public
   */
  description: string | undefined;
}

/**
 * <p>Metadata for a single version of an asset, including the version number and timestamps.</p>
 * @public
 */
export interface AssetVersionMetadata {
  /**
   * <p>The version number of this asset</p>
   * @public
   */
  version: number | undefined;

  /**
   * <p>Timestamp when this asset version was created</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>Timestamp when this asset version was last updated</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * <p>A block of content in an assistant message.</p>
 * @public
 */
export type AssistantMessageBlock =
  | AssistantMessageBlock.TextMember
  | AssistantMessageBlock.ToolUseMember
  | AssistantMessageBlock.$UnknownMember;

/**
 * @public
 */
export namespace AssistantMessageBlock {
  /**
   * <p>Text content from the assistant.</p>
   * @public
   */
  export interface TextMember {
    text: string;
    toolUse?: never;
    $unknown?: never;
  }

  /**
   * <p>Tool use request from the assistant.</p>
   * @public
   */
  export interface ToolUseMember {
    text?: never;
    toolUse: __DocumentType;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    text?: never;
    toolUse?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    text: (value: string) => T;
    toolUse: (value: __DocumentType) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>A single chat execution summary</p>
 * @public
 */
export interface ChatExecution {
  /**
   * <p>The unique identifier for the execution</p>
   * @public
   */
  executionId: string | undefined;

  /**
   * <p>Timestamp when the chat was created</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>Timestamp when the chat was last updated</p>
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * <p>Summary or title of the chat</p>
   * @public
   */
  summary?: string | undefined;

  /**
   * <p>Indicates whether the chat execution is archived or active.</p>
   * @public
   */
  archiveStatus?: ChatArchiveStatus | undefined;
}

/**
 * <p>Request structure for creating a new asset</p>
 * @public
 */
export interface CreateAssetRequest {
  /**
   * <p>The unique identifier for the agent space where the asset will be created</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The type of asset to create</p>
   * @public
   */
  assetType: string | undefined;

  /**
   * <p>The metadata describing this asset</p>
   * @public
   */
  metadata?: __DocumentType | undefined;

  /**
   * <p>The content for the asset. Provide a single file, a zip bundle, or a sourceUrl to import from an external source.</p>
   * @public
   */
  content: AssetContent | undefined;

  /**
   * <p>A unique, case-sensitive identifier used for idempotent asset creation</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * <p>Response structure for creating a new asset</p>
 * @public
 */
export interface CreateAssetResponse {
  /**
   * <p>The asset object</p>
   * @public
   */
  asset: Asset | undefined;
}

/**
 * <p>Request structure for creating an asset file</p>
 * @public
 */
export interface CreateAssetFileRequest {
  /**
   * <p>The unique identifier for the agent space containing the asset</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier of the asset to create the file in</p>
   * @public
   */
  assetId: string | undefined;

  /**
   * <p>The path of the file within the asset</p>
   * @public
   */
  path: string | undefined;

  /**
   * <p>The content of the file to create</p>
   * @public
   */
  content: AssetFileBody | undefined;

  /**
   * <p>Optional metadata describing this file</p>
   * @public
   */
  metadata?: __DocumentType | undefined;

  /**
   * <p>A unique, case-sensitive identifier used for idempotent asset file creation</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * <p>Response structure for creating an asset file</p>
 * @public
 */
export interface CreateAssetFileResponse {
  /**
   * <p>The asset file object</p>
   * @public
   */
  file: AssetFile | undefined;
}

/**
 * <p>Reference information linking a task to external systems - for input with validation</p>
 * @public
 */
export interface ReferenceInput {
  /**
   * <p>The name of the external system</p>
   * @public
   */
  system: string | undefined;

  /**
   * <p>Optional title for the reference</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>The unique identifier in the external system</p>
   * @public
   */
  referenceId: string | undefined;

  /**
   * <p>URL to access the reference in the external system</p>
   * @public
   */
  referenceUrl: string | undefined;

  /**
   * <p>Association identifier of the external system</p>
   * @public
   */
  associationId: string | undefined;
}

/**
 * <p>Request structure for creating a new backlog task</p>
 * @public
 */
export interface CreateBacklogTaskRequest {
  /**
   * <p>The unique identifier for the agent space where the task will be created</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>Optional reference information for the task</p>
   * @public
   */
  reference?: ReferenceInput | undefined;

  /**
   * <p>The type of task being created</p>
   * @public
   */
  taskType: TaskType | undefined;

  /**
   * <p>The title of the backlog task</p>
   * @public
   */
  title: string | undefined;

  /**
   * <p>Optional detailed description of the task</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The priority level of the task</p>
   * @public
   */
  priority: Priority | undefined;

  /**
   * <p>Client-provided token for idempotent operations</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * <p>Reference information linking a task to external systems - for output without validation</p>
 * @public
 */
export interface ReferenceOutput {
  /**
   * <p>The name of the external system</p>
   * @public
   */
  system: string | undefined;

  /**
   * <p>Optional title for the reference</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>The unique identifier in the external system</p>
   * @public
   */
  referenceId: string | undefined;

  /**
   * <p>URL to access the reference in the external system</p>
   * @public
   */
  referenceUrl: string | undefined;

  /**
   * <p>Association identifier of the external system</p>
   * @public
   */
  associationId: string | undefined;
}

/**
 * <p>Represents a backlog task with all its properties and metadata</p>
 * @public
 */
export interface Task {
  /**
   * <p>The unique identifier for the agent space containing this task</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier for this task</p>
   * @public
   */
  taskId: string | undefined;

  /**
   * <p>The execution ID associated with this task, if any</p>
   * @public
   */
  executionId?: string | undefined;

  /**
   * <p>The title of the task</p>
   * @public
   */
  title: string | undefined;

  /**
   * <p>Optional detailed description of the task</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Optional reference information linking this task to external systems</p>
   * @public
   */
  reference?: ReferenceOutput | undefined;

  /**
   * <p>The type of this task</p>
   * @public
   */
  taskType: TaskType | undefined;

  /**
   * <p>The priority level of this task</p>
   * @public
   */
  priority: Priority | undefined;

  /**
   * <p>The current status of this task</p>
   * @public
   */
  status: TaskStatus | undefined;

  /**
   * <p>Timestamp when this task was created</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>Timestamp when this task was last updated</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>Version number for optimistic locking</p>
   * @public
   */
  version: number | undefined;

  /**
   * <p>Optional support metadata for the task</p>
   * @public
   */
  supportMetadata?: __DocumentType | undefined;

  /**
   * <p>Optional metadata for the task</p>
   * @public
   */
  metadata?: __DocumentType | undefined;

  /**
   * <p>The task ID of the primary investigation this task is linked to</p>
   * @public
   */
  primaryTaskId?: string | undefined;

  /**
   * <p>Explanation for why the task status was changed (e.g., linked reason)</p>
   * @public
   */
  statusReason?: string | undefined;

  /**
   * <p>Indicates if this task has other tasks linked to it</p>
   * @public
   */
  hasLinkedTasks?: boolean | undefined;
}

/**
 * <p>Response structure containing the created backlog task</p>
 * @public
 */
export interface CreateBacklogTaskResponse {
  /**
   * <p>The newly created task object</p>
   * @public
   */
  task: Task | undefined;
}

/**
 * <p>Request structure for creating a new chat</p>
 * @public
 */
export interface CreateChatRequest {
  /**
   * <p>The unique identifier for the agent space where the chat will be created.</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The user identifier for the chat. This field is deprecated and will be ignored — the service resolves user identity from the authenticated session.</p>
   *
   * @deprecated (since 2026-04-15) userId is managed by the service and should not be provided by the caller.
   * @public
   */
  userId?: string | undefined;

  /**
   * <p>The authentication type of the user</p>
   * @public
   */
  userType?: UserType | undefined;
}

/**
 * <p>Response structure for creating a new chat</p>
 * @public
 */
export interface CreateChatResponse {
  /**
   * <p>The unique identifier for the created execution</p>
   * @public
   */
  executionId: string | undefined;

  /**
   * <p>Timestamp when the chat was created</p>
   * @public
   */
  createdAt: Date | undefined;
}

/**
 * <p>Configuration for a self-managed Private Connection.</p>
 * @public
 */
export interface SelfManagedInput {
  /**
   * <p>The ID or ARN of the resource configuration.</p>
   * @public
   */
  resourceConfigurationId: string | undefined;

  /**
   * <p>Certificate for the Private Connection.</p>
   * @public
   */
  certificate?: string | undefined;
}

/**
 * <p>Configuration for a service-managed Private Connection.</p>
 * @public
 */
export interface ServiceManagedInput {
  /**
   * <p>IP address or DNS name of the target resource.</p>
   * @public
   */
  hostAddress: string | undefined;

  /**
   * <p>VPC to create the service-managed Resource Gateway in.</p>
   * @public
   */
  vpcId: string | undefined;

  /**
   * <p>Subnets that the service-managed Resource Gateway will span.</p>
   * @public
   */
  subnetIds: string[] | undefined;

  /**
   * <p>Security groups to attach to the service-managed Resource Gateway. If not specified, a default security group is created.</p>
   * @public
   */
  securityGroupIds?: string[] | undefined;

  /**
   * <p>IP address type of the service-managed Resource Gateway.</p>
   * @public
   */
  ipAddressType?: IpAddressType | undefined;

  /**
   * <p>Number of IPv4 addresses in each ENI for the service-managed Resource Gateway.</p>
   * @public
   */
  ipv4AddressesPerEni?: number | undefined;

  /**
   * <p>TCP port ranges that a consumer can use to access the resource.</p>
   * @public
   */
  portRanges?: string[] | undefined;

  /**
   * <p>Certificate for the Private Connection.</p>
   * @public
   */
  certificate?: string | undefined;

  /**
   * <p>DNS resolution mode for the resource gateway. Defaults to PUBLIC when not set.</p>
   * @public
   */
  dnsResolution?: ResourceConfigDnsResolution | undefined;
}

/**
 * <p>Private Connection mode — either service-managed or self-managed.</p>
 * @public
 */
export type PrivateConnectionMode =
  | PrivateConnectionMode.SelfManagedMember
  | PrivateConnectionMode.ServiceManagedMember
  | PrivateConnectionMode.$UnknownMember;

/**
 * @public
 */
export namespace PrivateConnectionMode {
  /**
   * <p>Service manages the Resource Gateway lifecycle.</p>
   * @public
   */
  export interface ServiceManagedMember {
    serviceManaged: ServiceManagedInput;
    selfManaged?: never;
    $unknown?: never;
  }

  /**
   * <p>Caller manages their own resource configuration.</p>
   * @public
   */
  export interface SelfManagedMember {
    serviceManaged?: never;
    selfManaged: SelfManagedInput;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    serviceManaged?: never;
    selfManaged?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    serviceManaged: (value: ServiceManagedInput) => T;
    selfManaged: (value: SelfManagedInput) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Input for creating a new Private Connection.</p>
 * @public
 */
export interface CreatePrivateConnectionInput {
  /**
   * <p>Unique name for this Private Connection within the account.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>Private Connection mode configuration.</p>
   * @public
   */
  mode: PrivateConnectionMode | undefined;

  /**
   * <p>Tags to add to the Private Connection at creation time.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>Output containing the newly created Private Connection summary.</p>
 * @public
 */
export interface CreatePrivateConnectionOutput {
  /**
   * <p>The name of the Private Connection.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The type of the Private Connection.</p>
   * @public
   */
  type: PrivateConnectionType | undefined;

  /**
   * <p>The service-managed Resource Gateway ARN. Only present for service-managed Private Connections.</p>
   * @public
   */
  resourceGatewayId?: string | undefined;

  /**
   * <p>IP address or DNS name of the target resource. Only present for service-managed Private Connections.</p>
   * @public
   */
  hostAddress?: string | undefined;

  /**
   * <p>VPC identifier of the service-managed Resource Gateway. Only present for service-managed Private Connections.</p>
   * @public
   */
  vpcId?: string | undefined;

  /**
   * <p>The Resource Configuration ARN. Only present for self-managed Private Connections.</p>
   * @public
   */
  resourceConfigurationId?: string | undefined;

  /**
   * <p>The status of the Private Connection.</p>
   * @public
   */
  status: PrivateConnectionStatus | undefined;

  /**
   * <p>The expiry time of the certificate associated with the Private Connection. Only present when a certificate is associated.</p>
   * @public
   */
  certificateExpiryTime?: Date | undefined;

  /**
   * <p>DNS resolution mode for the Private Connection's resource gateway.</p>
   * @public
   */
  dnsResolution?: ResourceConfigDnsResolution | undefined;

  /**
   * <p>Message describing the reason for a failed Private Connection creation, if applicable.</p>
   * @public
   */
  failureMessage?: string | undefined;

  /**
   * <p>Tags associated with the created Private Connection.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>Cron or rate schedule. Trigger-created custom-agent schedules use an EventBridge flexible window of up to 30 minutes for load distribution.</p>
 * @public
 */
export interface CronSchedule {
  /**
   * <p>EventBridge cron or rate expression that anchors the flexible window</p>
   * @public
   */
  expression: string | undefined;
}

/**
 * <p>Daily recurrence</p>
 * @public
 */
export interface DailyRecurrence {}

/**
 * <p>Monthly recurrence</p>
 * @public
 */
export interface MonthlyRecurrence {
  /**
   * <p>Day of month the window recurs on</p>
   * @public
   */
  dayOfMonth: number | undefined;
}

/**
 * <p>Weekly recurrence</p>
 * @public
 */
export interface WeeklyRecurrence {
  /**
   * <p>Day of week the window recurs on</p>
   * @public
   */
  dayOfWeek: DayOfWeek | undefined;
}

/**
 * <p>Recurrence cadence for a time-range schedule</p>
 * @public
 */
export type Recurrence =
  | Recurrence.DailyMember
  | Recurrence.MonthlyMember
  | Recurrence.WeeklyMember
  | Recurrence.$UnknownMember;

/**
 * @public
 */
export namespace Recurrence {
  /**
   * <p>The window recurs every day</p>
   * @public
   */
  export interface DailyMember {
    daily: DailyRecurrence;
    weekly?: never;
    monthly?: never;
    $unknown?: never;
  }

  /**
   * <p>The window recurs once per week</p>
   * @public
   */
  export interface WeeklyMember {
    daily?: never;
    weekly: WeeklyRecurrence;
    monthly?: never;
    $unknown?: never;
  }

  /**
   * <p>The window recurs once per month</p>
   * @public
   */
  export interface MonthlyMember {
    daily?: never;
    weekly?: never;
    monthly: MonthlyRecurrence;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    daily?: never;
    weekly?: never;
    monthly?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    daily: (value: DailyRecurrence) => T;
    weekly: (value: WeeklyRecurrence) => T;
    monthly: (value: MonthlyRecurrence) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Recurring time-of-day window in UTC. The service derives an EventBridge expression anchored at startAfter and a flexible-window width from the interval to startBefore. A startBefore earlier than startAfter wraps past midnight.</p>
 * @public
 */
export interface TimeRangeSchedule {
  /**
   * <p>Earliest time of day the trigger may fire</p>
   * @public
   */
  startAfter: string | undefined;

  /**
   * <p>Latest time of day the trigger may fire</p>
   * @public
   */
  startBefore: string | undefined;

  /**
   * <p>How the window recurs</p>
   * @public
   */
  recurrence: Recurrence | undefined;
}

/**
 * <p>Structured schedule specification. Select exactly one schedule form.</p>
 * @public
 */
export type ScheduleSpec =
  | ScheduleSpec.CronMember
  | ScheduleSpec.TimeRangeMember
  | ScheduleSpec.$UnknownMember;

/**
 * @public
 */
export namespace ScheduleSpec {
  /**
   * <p>Runs on an EventBridge cron or rate cadence</p>
   * @public
   */
  export interface CronMember {
    cron: CronSchedule;
    timeRange?: never;
    $unknown?: never;
  }

  /**
   * <p>Runs within a recurring time-of-day window</p>
   * @public
   */
  export interface TimeRangeMember {
    cron?: never;
    timeRange: TimeRangeSchedule;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    cron?: never;
    timeRange?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    cron: (value: CronSchedule) => T;
    timeRange: (value: TimeRangeSchedule) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Expression-based schedule condition. CreateTrigger callers using this condition supply expression and omit spec. Trigger responses always use this condition, include the persisted or derived expression, and also include spec when the trigger was created from a structured schedule.</p>
 * @public
 */
export interface ScheduleCondition {
  /**
   * <p>EventBridge cron or rate expression. Required for existing request and response compatibility. For a structured schedule response, this is the expression derived by Backlog.</p>
   * @public
   */
  expression?: string | undefined;

  /**
   * <p>Structured schedule source of truth (cron | timeRange). On CreateTrigger supply exactly one of spec or expression. Present in responses together with the derived expression for structured triggers.</p>
   * @public
   */
  spec?: ScheduleSpec | undefined;
}

/**
 * <p>Defines how a Trigger fires.</p>
 * @public
 */
export type TriggerCondition =
  | TriggerCondition.ScheduleMember
  | TriggerCondition.$UnknownMember;

/**
 * @public
 */
export namespace TriggerCondition {
  /**
   * <p>Schedule-based firing condition. On CreateTrigger supply exactly one of the schedule condition's expression or spec.</p>
   * @public
   */
  export interface ScheduleMember {
    schedule: ScheduleCondition;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    schedule?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    schedule: (value: ScheduleCondition) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Request structure for creating a new Trigger</p>
 * @public
 */
export interface CreateTriggerRequest {
  /**
   * <p>The unique identifier for the agent space where the Trigger will be created</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>How the new Trigger fires</p>
   * @public
   */
  type: string | undefined;

  /**
   * <p>The condition that fires the new Trigger</p>
   * @public
   */
  condition: TriggerCondition | undefined;

  /**
   * <p>The action the new Trigger performs when it fires</p>
   * @public
   */
  action: __DocumentType | undefined;

  /**
   * <p>The initial status of the Trigger</p>
   * @public
   */
  status?: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier used for idempotent Trigger creation</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * <p>A Trigger fires on a schedule and invokes an agent</p>
 * @public
 */
export interface Trigger {
  /**
   * <p>The unique identifier for this Trigger</p>
   * @public
   */
  triggerId: string | undefined;

  /**
   * <p>The agent space this Trigger belongs to</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>How this Trigger fires</p>
   * @public
   */
  type: string | undefined;

  /**
   * <p>The condition that fires this Trigger</p>
   * @public
   */
  condition: TriggerCondition | undefined;

  /**
   * <p>The action this Trigger performs when it fires</p>
   * @public
   */
  action: __DocumentType | undefined;

  /**
   * <p>The status of this Trigger</p>
   * @public
   */
  status: string | undefined;

  /**
   * <p>Timestamp when this Trigger was created</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>Timestamp when this Trigger was last updated</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * <p>Response structure for creating a new Trigger</p>
 * @public
 */
export interface CreateTriggerResponse {
  /**
   * <p>The Trigger object</p>
   * @public
   */
  trigger: Trigger | undefined;
}

/**
 * <p>Authorization discovery configuration for MCP server.</p>
 * @public
 */
export interface MCPServerAuthorizationDiscoveryConfig {
  /**
   * <p>The endpoint to return to after OAuth flow completes (must be AWS console domain)</p>
   * @public
   */
  returnToEndpoint: string | undefined;
}

/**
 * <p>Authorization configuration for Datadog MCP server (uses authorization discovery only).</p>
 * @public
 */
export type DatadogAuthorizationConfig =
  | DatadogAuthorizationConfig.AuthorizationDiscoveryMember
  | DatadogAuthorizationConfig.$UnknownMember;

/**
 * @public
 */
export namespace DatadogAuthorizationConfig {
  /**
   * <p>Datadog MCP server authorization discovery configuration.</p>
   * @public
   */
  export interface AuthorizationDiscoveryMember {
    authorizationDiscovery: MCPServerAuthorizationDiscoveryConfig;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    authorizationDiscovery?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    authorizationDiscovery: (value: MCPServerAuthorizationDiscoveryConfig) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Complete service details for Datadog MCP server integration.</p>
 * @public
 */
export interface DatadogServiceDetails {
  /**
   * <p>MCP server name.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>MCP server endpoint URL.</p>
   * @public
   */
  endpoint: string | undefined;

  /**
   * <p>Optional description for the MCP server.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Datadog MCP server authorization configuration (only authorization discovery is supported).</p>
   * @public
   */
  authorizationConfig: DatadogAuthorizationConfig | undefined;
}

/**
 * <p>Request structure for deleting an asset</p>
 * @public
 */
export interface DeleteAssetRequest {
  /**
   * <p>The unique identifier for the agent space containing the asset</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier of the asset to delete</p>
   * @public
   */
  assetId: string | undefined;
}

/**
 * <p>Response structure for deleting an asset</p>
 * @public
 */
export interface DeleteAssetResponse {}

/**
 * <p>Request structure for deleting an asset file</p>
 * @public
 */
export interface DeleteAssetFileRequest {
  /**
   * <p>The unique identifier for the agent space containing the asset</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier of the asset containing the file</p>
   * @public
   */
  assetId: string | undefined;

  /**
   * <p>The path of the file within the asset to delete</p>
   * @public
   */
  path: string | undefined;
}

/**
 * <p>Response structure for deleting an asset file</p>
 * @public
 */
export interface DeleteAssetFileResponse {}

/**
 * <p>Input for deleting an existing Private Connection.</p>
 * @public
 */
export interface DeletePrivateConnectionInput {
  /**
   * <p>The name of the Private Connection.</p>
   * @public
   */
  name: string | undefined;
}

/**
 * <p>Output containing the status of the Private Connection deletion.</p>
 * @public
 */
export interface DeletePrivateConnectionOutput {
  /**
   * <p>The name of the Private Connection.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The status of the Private Connection.</p>
   * @public
   */
  status: PrivateConnectionStatus | undefined;
}

/**
 * <p>Request structure for deleting a Trigger</p>
 * @public
 */
export interface DeleteTriggerRequest {
  /**
   * <p>The unique identifier for the agent space containing the Trigger</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier of the Trigger to delete</p>
   * @public
   */
  triggerId: string | undefined;
}

/**
 * <p>Response structure for deleting a Trigger</p>
 * @public
 */
export interface DeleteTriggerResponse {}

/**
 * <p>Input for deregistering a service.</p>
 * @public
 */
export interface DeregisterServiceInput {
  /**
   * <p>The service id to deregister. A service can only be deregistered if it is not associated with any AgentSpace.</p>
   * @public
   */
  serviceId: string | undefined;
}

/**
 * <p>Empty output for successful service deregistration.</p>
 * @public
 */
export interface DeregisterServiceOutput {}

/**
 * <p>Input for describing an existing Private Connection.</p>
 * @public
 */
export interface DescribePrivateConnectionInput {
  /**
   * <p>The name of the Private Connection.</p>
   * @public
   */
  name: string | undefined;
}

/**
 * <p>Output containing the Private Connection details.</p>
 * @public
 */
export interface DescribePrivateConnectionOutput {
  /**
   * <p>The name of the Private Connection.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The type of the Private Connection.</p>
   * @public
   */
  type: PrivateConnectionType | undefined;

  /**
   * <p>The service-managed Resource Gateway ARN. Only present for service-managed Private Connections.</p>
   * @public
   */
  resourceGatewayId?: string | undefined;

  /**
   * <p>IP address or DNS name of the target resource. Only present for service-managed Private Connections.</p>
   * @public
   */
  hostAddress?: string | undefined;

  /**
   * <p>VPC identifier of the service-managed Resource Gateway. Only present for service-managed Private Connections.</p>
   * @public
   */
  vpcId?: string | undefined;

  /**
   * <p>The Resource Configuration ARN. Only present for self-managed Private Connections.</p>
   * @public
   */
  resourceConfigurationId?: string | undefined;

  /**
   * <p>The status of the Private Connection.</p>
   * @public
   */
  status: PrivateConnectionStatus | undefined;

  /**
   * <p>The expiry time of the certificate associated with the Private Connection. Only present when a certificate is associated.</p>
   * @public
   */
  certificateExpiryTime?: Date | undefined;

  /**
   * <p>DNS resolution mode for the Private Connection's resource gateway.</p>
   * @public
   */
  dnsResolution?: ResourceConfigDnsResolution | undefined;

  /**
   * <p>Message describing the reason for a failed Private Connection, if applicable.</p>
   * @public
   */
  failureMessage?: string | undefined;

  /**
   * <p>Tags associated with the Private Connection.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface GetAccountUsageInput {}

/**
 * <p>Represents a usage metric with its configured limit and current usage value.</p>
 * @public
 */
export interface UsageMetric {
  /**
   * <p>Configured limit for this metric. A value of -1 indicates no limit is enforced.</p>
   * @public
   */
  limit: number | undefined;

  /**
   * <p>Current usage for this metric</p>
   * @public
   */
  usage: number | undefined;
}

/**
 * @public
 */
export interface GetAccountUsageOutput {
  /**
   * <p>Monthly investigation hours usage and limit for an account</p>
   * @public
   */
  monthlyAccountInvestigationHours?: UsageMetric | undefined;

  /**
   * <p>Monthly evaluation hours usage and limit for an account</p>
   * @public
   */
  monthlyAccountEvaluationHours?: UsageMetric | undefined;

  /**
   * <p>Monthly system learning hours usage and limit for an account</p>
   * @public
   */
  monthlyAccountSystemLearningHours?: UsageMetric | undefined;

  /**
   * <p>Monthly on-demand hours usage and limit for an account</p>
   * @public
   */
  monthlyAccountOnDemandHours?: UsageMetric | undefined;

  /**
   * <p>Represents a usage metric with its configured limit and current usage value.</p>
   * @public
   */
  monthlyAccountGraderHours?: UsageMetric | undefined;

  /**
   * <p>The start time of the usage tracking period</p>
   * @public
   */
  usagePeriodStartTime: Date | undefined;

  /**
   * <p>The end time of the usage tracking period</p>
   * @public
   */
  usagePeriodEndTime: Date | undefined;
}

/**
 * <p>Request structure for getting an asset</p>
 * @public
 */
export interface GetAssetRequest {
  /**
   * <p>The unique identifier for the agent space containing the asset</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier of the asset to retrieve</p>
   * @public
   */
  assetId: string | undefined;

  /**
   * <p>The specific version of the asset to retrieve. If omitted, the latest version is returned.</p>
   * @public
   */
  assetVersion?: number | undefined;
}

/**
 * <p>Response structure for getting an asset</p>
 * @public
 */
export interface GetAssetResponse {
  /**
   * <p>The asset object</p>
   * @public
   */
  asset: Asset | undefined;
}

/**
 * <p>Request structure for getting an asset's content as a zip bundle</p>
 * @public
 */
export interface GetAssetContentRequest {
  /**
   * <p>The unique identifier for the agent space containing the asset</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier of the asset</p>
   * @public
   */
  assetId: string | undefined;

  /**
   * <p>The specific asset version to export. If omitted, the latest version is returned.</p>
   * @public
   */
  assetVersion?: number | undefined;
}

/**
 * <p>Response structure for getting an asset's content as a zip bundle</p>
 * @public
 */
export interface GetAssetContentResponse {
  /**
   * <p>The asset content as a zip file</p>
   * @public
   */
  content: AssetZipContent | undefined;

  /**
   * <p>The asset version this content belongs to</p>
   * @public
   */
  version: number | undefined;
}

/**
 * <p>Request structure for getting an asset file</p>
 * @public
 */
export interface GetAssetFileRequest {
  /**
   * <p>The unique identifier for the agent space containing the asset</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier of the asset containing the file</p>
   * @public
   */
  assetId: string | undefined;

  /**
   * <p>The path of the file within the asset to retrieve</p>
   * @public
   */
  path: string | undefined;

  /**
   * <p>The specific asset version to retrieve the file from. If omitted, the latest version is returned.</p>
   * @public
   */
  assetVersion?: number | undefined;
}

/**
 * <p>Response structure for getting an asset file</p>
 * @public
 */
export interface GetAssetFileResponse {
  /**
   * <p>The asset file object</p>
   * @public
   */
  file: AssetFile | undefined;
}

/**
 * <p>Request structure for retrieving a specific backlog task</p>
 * @public
 */
export interface GetBacklogTaskRequest {
  /**
   * <p>The unique identifier for the agent space containing the task</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier of the task to retrieve</p>
   * @public
   */
  taskId: string | undefined;
}

/**
 * <p>Response structure containing the requested backlog task</p>
 * @public
 */
export interface GetBacklogTaskResponse {
  /**
   * <p>The requested task object</p>
   * @public
   */
  task: Task | undefined;
}

/**
 * @public
 */
export interface GetChatRequest {
  /**
   * <p>The unique identifier of the agent space that contains the chat execution.</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier of the chat execution to retrieve.</p>
   * @public
   */
  executionId: string | undefined;
}

/**
 * @public
 */
export interface GetChatResponse {
  /**
   * <p>The unique identifier of the chat execution.</p>
   * @public
   */
  executionId: string | undefined;

  /**
   * <p>The summary of the chat execution.</p>
   * @public
   */
  summary?: string | undefined;

  /**
   * <p>The date and time at which the chat execution was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The date and time at which the chat execution was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>Indicates whether the chat execution is archived or active.</p>
   * @public
   */
  archiveStatus: ChatArchiveStatus | undefined;
}

/**
 * <p>Request structure for retrieving a specific recommendation</p>
 * @public
 */
export interface GetRecommendationRequest {
  /**
   * <p>The unique identifier for the agent space containing the recommendation</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier for the recommendation to retrieve</p>
   * @public
   */
  recommendationId: string | undefined;

  /**
   * <p>Specific version of the recommendation to retrieve. If not specified, returns the latest version.</p>
   * @public
   */
  recommendationVersion?: number | undefined;
}

/**
 * <p>Content of a recommendation</p>
 * @public
 */
export interface RecommendationContent {
  /**
   * <p>A brief summary of the recommendation.</p>
   * @public
   */
  summary: string | undefined;

  /**
   * <p>Agent-ready specification with detailed implementation steps</p>
   * @public
   */
  spec?: string | undefined;
}

/**
 * <p>Represents a recommendation with all its properties and metadata</p>
 * @public
 */
export interface Recommendation {
  /**
   * <p>ARN of the agent space this recommendation belongs to</p>
   * @public
   */
  agentSpaceArn: string | undefined;

  /**
   * <p>The unique identifier for this recommendation</p>
   * @public
   */
  recommendationId: string | undefined;

  /**
   * <p>ID of the task that generated the recommendation</p>
   * @public
   */
  taskId: string | undefined;

  /**
   * <p>ID of the goal this recommendation is associated with</p>
   * @public
   */
  goalId?: string | undefined;

  /**
   * <p>The title of the recommendation</p>
   * @public
   */
  title: string | undefined;

  /**
   * <p>Content of the recommendation</p>
   * @public
   */
  content: RecommendationContent | undefined;

  /**
   * <p>Current status of the recommendation</p>
   * @public
   */
  status: RecommendationStatus | undefined;

  /**
   * <p>Priority level of the recommendation</p>
   * @public
   */
  priority: RecommendationPriority | undefined;

  /**
   * <p>Version of the goal at the time this recommendation was generated</p>
   * @public
   */
  goalVersion?: number | undefined;

  /**
   * <p>Additional context for recommendation</p>
   * @public
   */
  additionalContext?: string | undefined;

  /**
   * <p>Position in ranked list (1 = highest priority)</p>
   * @public
   */
  rankPosition?: number | undefined;

  /**
   * <p>Timestamp when the recommendation was last ranked</p>
   * @public
   */
  rankedAt?: Date | undefined;

  /**
   * <p>Timestamp when this recommendation was created</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>Timestamp when this recommendation was last updated</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>Version number for optimistic locking</p>
   * @public
   */
  version: number | undefined;
}

/**
 * <p>Response structure containing the requested recommendation</p>
 * @public
 */
export interface GetRecommendationResponse {
  /**
   * <p>The requested recommendation</p>
   * @public
   */
  recommendation: Recommendation | undefined;
}

/**
 * <p>Request structure for getting a Trigger</p>
 * @public
 */
export interface GetTriggerRequest {
  /**
   * <p>The unique identifier for the agent space containing the Trigger</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier of the Trigger to retrieve</p>
   * @public
   */
  triggerId: string | undefined;
}

/**
 * <p>Response structure for getting a Trigger</p>
 * @public
 */
export interface GetTriggerResponse {
  /**
   * <p>The Trigger object</p>
   * @public
   */
  trigger: Trigger | undefined;
}

/**
 * <p>Request structure for listing asset files</p>
 * @public
 */
export interface ListAssetFilesRequest {
  /**
   * <p>The unique identifier for the agent space containing the asset</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier of the asset whose files to list</p>
   * @public
   */
  assetId: string | undefined;

  /**
   * <p>The specific asset version to list files from. If omitted, files from the latest version are returned.</p>
   * @public
   */
  assetVersion?: number | undefined;

  /**
   * <p>Pagination token from a previous response to retrieve the next page of results</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of results to return in a single response</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>Response structure for listing asset files</p>
 * @public
 */
export interface ListAssetFilesResponse {
  /**
   * <p>The list of asset file summaries</p>
   * @public
   */
  items: AssetFileSummary[] | undefined;

  /**
   * <p>Pagination token to retrieve the next page of results. Absent when there are no more results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Request structure for listing assets</p>
 * @public
 */
export interface ListAssetsRequest {
  /**
   * <p>The unique identifier for the agent space to list assets from</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>Filter results to only assets of this type</p>
   * @public
   */
  assetType?: string | undefined;

  /**
   * <p>Filter results to only assets updated after this timestamp</p>
   * @public
   */
  updatedAfter?: Date | undefined;

  /**
   * <p>Filter results to only assets updated before this timestamp</p>
   * @public
   */
  updatedBefore?: Date | undefined;

  /**
   * <p>Pagination token from a previous response to retrieve the next page of results</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of results to return in a single response</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>Response structure for listing assets</p>
 * @public
 */
export interface ListAssetsResponse {
  /**
   * <p>The list of assets for the agent space</p>
   * @public
   */
  items: Asset[] | undefined;

  /**
   * <p>Pagination token to retrieve the next page of results. Absent when there are no more results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Request structure for listing asset types</p>
 * @public
 */
export interface ListAssetTypesRequest {
  /**
   * <p>Pagination token from a previous response to retrieve the next page of results</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of results to return in a single response</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>Response structure for listing asset types</p>
 * @public
 */
export interface ListAssetTypesResponse {
  /**
   * <p>The list of supported asset types</p>
   * @public
   */
  items: AssetTypeSummary[] | undefined;

  /**
   * <p>Pagination token to retrieve the next page of results. Absent when there are no more results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Request structure for listing asset versions</p>
 * @public
 */
export interface ListAssetVersionsRequest {
  /**
   * <p>The unique identifier for the agent space containing the asset</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier of the asset whose versions to list</p>
   * @public
   */
  assetId: string | undefined;

  /**
   * <p>The maximum number of results to return in a single response</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Pagination token from a previous response to retrieve the next page of results</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Response structure for listing asset versions</p>
 * @public
 */
export interface ListAssetVersionsResponse {
  /**
   * <p>The list of version metadata for the asset</p>
   * @public
   */
  items: AssetVersionMetadata[] | undefined;

  /**
   * <p>Pagination token to retrieve the next page of results. Absent when there are no more results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Filter criteria for listing backlog tasks, supporting time range, priority, status, and type filters.</p>
 * @public
 */
export interface TaskFilter {
  /**
   * <p>Filter for tasks created after this timestamp inclusive</p>
   * @public
   */
  createdAfter?: Date | undefined;

  /**
   * <p>Filter for tasks created before this timestamp exclusive</p>
   * @public
   */
  createdBefore?: Date | undefined;

  /**
   * <p>Filter by priority (single value only)</p>
   * @public
   */
  priority?: Priority[] | undefined;

  /**
   * <p>Filter by status (single value only)</p>
   * @public
   */
  status?: TaskStatus[] | undefined;

  /**
   * <p>Filter by task type (single value only)</p>
   * @public
   */
  taskType?: TaskType[] | undefined;

  /**
   * <p>Filter by primary task ID to get linked tasks</p>
   * @public
   */
  primaryTaskId?: string | undefined;
}

/**
 * <p>Request structure for listing backlog tasks with filtering, sorting, and pagination support</p>
 * @public
 */
export interface ListBacklogTasksRequest {
  /**
   * <p>The unique identifier for the agent space containing the tasks</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>Filter criteria to apply when listing tasks Filtering restrictions: - Each filter field list is limited to a single value - Filtering by Priority and Status at the same time when not filtering by Type is not permitted - Timestamp filters (createdAfter, createdBefore) can be combined with other filters when not sorting by priority</p>
   * @public
   */
  filter?: TaskFilter | undefined;

  /**
   * <p>Maximum number of tasks to return in a single response (1-1000, default: 100)</p>
   * @public
   */
  limit?: number | undefined;

  /**
   * <p>Token for retrieving the next page of results</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>Field to sort by Sorting restrictions: - Only sorting on createdAt is supported when using priority or status filters alone. - Sorting by priority is not supported when using Timestamp filters (createdAfter, createdBefore)</p>
   * @public
   */
  sortField?: TaskSortField | undefined;

  /**
   * <p>Sort order for the tasks based on sortField (default: DESC)</p>
   * @public
   */
  order?: TaskSortOrder | undefined;
}

/**
 * <p>Response structure containing a list of backlog tasks</p>
 * @public
 */
export interface ListBacklogTasksResponse {
  /**
   * <p>List of backlog tasks</p>
   * @public
   */
  tasks: Task[] | undefined;

  /**
   * <p>Token for retrieving the next page of results, if more results are available</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Request structure for listing chats</p>
 * @public
 */
export interface ListChatsRequest {
  /**
   * <p>The unique identifier for the agent space to list chats from.</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The user identifier to list chats for. This field is deprecated and will be ignored — the service resolves user identity from the authenticated session.</p>
   *
   * @deprecated (since 2026-04-15) userId is managed by the service and should not be provided by the caller.
   * @public
   */
  userId?: string | undefined;

  /**
   * <p>Maximum number of results to return</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Token for pagination</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The archive status to filter by. Use this parameter to list only archived chat executions or only active ones.</p>
   * @public
   */
  archiveStatus?: ChatArchiveStatus | undefined;
}

/**
 * <p>Response structure for listing chats</p>
 * @public
 */
export interface ListChatsResponse {
  /**
   * <p>List of recent chat executions</p>
   * @public
   */
  executions: ChatExecution[] | undefined;

  /**
   * <p>Token for retrieving the next page of results</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Request structure for listing executions</p>
 * @public
 */
export interface ListExecutionsRequest {
  /**
   * <p>The unique identifier for the agent space</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier of the task whose executions to retrieve</p>
   * @public
   */
  taskId: string | undefined;

  /**
   * <p>Maximum number of executions to return</p>
   * @public
   */
  limit?: number | undefined;

  /**
   * <p>Token for pagination to retrieve the next set of results</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Represents an execution instance with its lifecycle information</p>
 * @public
 */
export interface Execution {
  /**
   * <p>The unique identifier for the agent space containing this execution</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier for this execution</p>
   * @public
   */
  executionId: string | undefined;

  /**
   * <p>The identifier of the parent execution, if this is a child execution</p>
   * @public
   */
  parentExecutionId?: string | undefined;

  /**
   * <p>The specific subtask being executed by the agent</p>
   * @public
   */
  agentSubTask: string | undefined;

  /**
   * <p>Timestamp when this execution was created</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>Timestamp when this execution was last updated</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The current status of this execution</p>
   * @public
   */
  executionStatus: ExecutionStatus | undefined;

  /**
   * <p>The type of agent that performed this execution.</p>
   * @public
   */
  agentType?: string | undefined;

  /**
   * <p>The unique identifier for the user session associated with this execution</p>
   * @public
   */
  uid?: string | undefined;
}

/**
 * <p>Response structure containing executions</p>
 * @public
 */
export interface ListExecutionsResponse {
  /**
   * <p>List of executions</p>
   * @public
   */
  executions: Execution[] | undefined;

  /**
   * <p>Token for retrieving the next page of results, if available</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Request structure for listing goals</p>
 * @public
 */
export interface ListGoalsRequest {
  /**
   * <p>The unique identifier for the agent space</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>Filter goals by goal status</p>
   * @public
   */
  status?: GoalStatus | undefined;

  /**
   * <p>Filter goals by goal type</p>
   * @public
   */
  goalType?: GoalType | undefined;

  /**
   * <p>Maximum number of goals to return</p>
   * @public
   */
  limit?: number | undefined;

  /**
   * <p>Pagination token for the next set of results</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Content of a goal</p>
 * @public
 */
export interface GoalContent {
  /**
   * <p>A detailed description of the goal.</p>
   * @public
   */
  description: string | undefined;

  /**
   * <p>The objectives to be achieved for this goal.</p>
   * @public
   */
  objectives: string | undefined;
}

/**
 * <p>Schedule configuration for goal evaluations</p>
 * @public
 */
export interface GoalSchedule {
  /**
   * <p>Whether the schedule is enabled or disabled</p>
   * @public
   */
  state: SchedulerState | undefined;

  /**
   * <p>Schedule expression (e.g., 'rate(7 days)')</p>
   * @public
   */
  expression?: string | undefined;
}

/**
 * <p>Represents a goal with all its properties and metadata</p>
 * @public
 */
export interface Goal {
  /**
   * <p>The unique identifier for the agent space containing this goal</p>
   * @public
   */
  agentSpaceArn: string | undefined;

  /**
   * <p>The unique identifier for this goal</p>
   * @public
   */
  goalId: string | undefined;

  /**
   * <p>The title of the goal</p>
   * @public
   */
  title: string | undefined;

  /**
   * <p>Content of the goal</p>
   * @public
   */
  content: GoalContent | undefined;

  /**
   * <p>Current status of the goal itself</p>
   * @public
   */
  status: GoalStatus | undefined;

  /**
   * <p>Type of goal based on its origin</p>
   * @public
   */
  goalType: GoalType | undefined;

  /**
   * <p>Timestamp when this goal was created</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>Timestamp when this goal was last updated</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>Timestamp when the goal was last evaluated</p>
   * @public
   */
  lastEvaluatedAt?: Date | undefined;

  /**
   * <p>ID of the most recent task associated with this goal</p>
   * @public
   */
  lastTaskId?: string | undefined;

  /**
   * <p>ID of the most recent successful task associated with this goal</p>
   * @public
   */
  lastSuccessfulTaskId?: string | undefined;

  /**
   * <p>Version number for optimistic locking</p>
   * @public
   */
  version: number | undefined;

  /**
   * <p>Goal Schedule. Allows to schedule the goal to run periodically, as well as disable a goal temporarily</p>
   * @public
   */
  evaluationSchedule?: GoalSchedule | undefined;
}

/**
 * <p>Response structure containing the list of goals</p>
 * @public
 */
export interface ListGoalsResponse {
  /**
   * <p>List of goals matching the criteria</p>
   * @public
   */
  goals: Goal[] | undefined;

  /**
   * <p>Pagination token for the next set of results</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Request structure for listing journal records with filtering and pagination support</p>
 * @public
 */
export interface ListJournalRecordsRequest {
  /**
   * <p>The unique identifier for the agent space containing the execution</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier of the execution whose journal records to retrieve</p>
   * @public
   */
  executionId: string | undefined;

  /**
   * <p>Maximum number of records to return in a single response (1-100, default: 100)</p>
   * @public
   */
  limit?: number | undefined;

  /**
   * <p>Token for retrieving the next page of results</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>Filter records by type (empty string returns all types)</p>
   * @public
   */
  recordType?: string | undefined;

  /**
   * <p>Sort order for the records based on timestamp (default: DESC)</p>
   * @public
   */
  order?: OrderType | undefined;
}

/**
 * <p>Reference to a user in the system</p>
 * @public
 */
export interface UserReference {
  /**
   * <p>The unique identifier for the user</p>
   * @public
   */
  userId: string | undefined;

  /**
   * <p>The type of user</p>
   * @public
   */
  userType: UserType | undefined;
}

/**
 * <p>Represents a journal record containing execution details and content</p>
 * @public
 */
export interface JournalRecord {
  /**
   * <p>The unique identifier for the agent space containing this record</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The execution ID associated with this journal record</p>
   * @public
   */
  executionId: string | undefined;

  /**
   * <p>The unique identifier for this journal record</p>
   * @public
   */
  recordId: string | undefined;

  /**
   * <p>The content of this journal record</p>
   * @public
   */
  content: __DocumentType | undefined;

  /**
   * <p>Timestamp when this journal record was created</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The type of this journal record</p>
   * @public
   */
  recordType: string | undefined;

  /**
   * <p>Reference to the user associated with this journal record</p>
   * @public
   */
  userReference?: UserReference | undefined;
}

/**
 * <p>Response structure containing a list of journal records</p>
 * @public
 */
export interface ListJournalRecordsResponse {
  /**
   * <p>List of journal records matching the request criteria</p>
   * @public
   */
  records: JournalRecord[] | undefined;

  /**
   * <p>Token for retrieving the next page of results, if more results are available</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Request structure for listing pending messages with filtering and pagination support</p>
 * @public
 */
export interface ListPendingMessagesRequest {
  /**
   * <p>Unique identifier for an agent space (allows alphanumeric characters and hyphens; 1-64 characters)</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier of the execution whose journal records to retrieve</p>
   * @public
   */
  executionId: string | undefined;
}

/**
 * <p>A block of content in a user message.</p>
 * @public
 */
export type UserMessageBlock =
  | UserMessageBlock.TextMember
  | UserMessageBlock.ToolResultMember
  | UserMessageBlock.$UnknownMember;

/**
 * @public
 */
export namespace UserMessageBlock {
  /**
   * <p>Text content from the user.</p>
   * @public
   */
  export interface TextMember {
    text: string;
    toolResult?: never;
    $unknown?: never;
  }

  /**
   * <p>Tool execution result provided by the user.</p>
   * @public
   */
  export interface ToolResultMember {
    text?: never;
    toolResult: __DocumentType;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    text?: never;
    toolResult?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    text: (value: string) => T;
    toolResult: (value: __DocumentType) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>A message in a conversation, either from the user or the assistant.</p>
 * @public
 */
export type Message =
  | Message.AssistantMessageMember
  | Message.UserMessageMember
  | Message.$UnknownMember;

/**
 * @public
 */
export namespace Message {
  /**
   * <p>A message from the user.</p>
   * @public
   */
  export interface UserMessageMember {
    userMessage: UserMessageBlock[];
    assistantMessage?: never;
    $unknown?: never;
  }

  /**
   * <p>A message from the assistant.</p>
   * @public
   */
  export interface AssistantMessageMember {
    userMessage?: never;
    assistantMessage: AssistantMessageBlock[];
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    userMessage?: never;
    assistantMessage?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    userMessage: (value: UserMessageBlock[]) => T;
    assistantMessage: (value: AssistantMessageBlock[]) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Represents a pending message in an agent execution.</p>
 * @public
 */
export interface PendingMessage {
  /**
   * <p>The unique identifier for this pending message.</p>
   * @public
   */
  messageId: string | undefined;

  /**
   * <p>The message content.</p>
   * @public
   */
  message: Message | undefined;
}

/**
 * <p>Response structure containing a list of pending messages</p>
 * @public
 */
export interface ListPendingMessagesResponse {
  /**
   * <p>Unique identifier for an agent space (allows alphanumeric characters and hyphens; 1-64 characters)</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier for the execution.</p>
   * @public
   */
  executionId: string | undefined;

  /**
   * <p>The list of pending messages for the execution.</p>
   * @public
   */
  messages: PendingMessage[] | undefined;

  /**
   * <p>Timestamp when the pending messages were created.</p>
   * @public
   */
  createdAt: Date | undefined;
}

/**
 * <p>Request structure for listing recommendations with filtering and pagination support</p>
 * @public
 */
export interface ListRecommendationsRequest {
  /**
   * <p>The unique identifier for the agent space containing the recommendations</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>Optional task ID to filter recommendations by specific task</p>
   * @public
   */
  taskId?: string | undefined;

  /**
   * <p>Optional goal ID to filter recommendations by specific goal</p>
   * @public
   */
  goalId?: string | undefined;

  /**
   * <p>Optional status to filter recommendations by their current status</p>
   * @public
   */
  status?: RecommendationStatus | undefined;

  /**
   * <p>Optional priority to filter recommendations by priority level</p>
   * @public
   */
  priority?: RecommendationPriority | undefined;

  /**
   * <p>Maximum number of recommendations to return in a single response</p>
   * @public
   */
  limit?: number | undefined;

  /**
   * <p>Token for retrieving the next page of results</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Response structure containing a list of recommendations</p>
 * @public
 */
export interface ListRecommendationsResponse {
  /**
   * <p>List of recommendations matching the request criteria</p>
   * @public
   */
  recommendations: Recommendation[] | undefined;

  /**
   * <p>Token for retrieving the next page of results, if more results are available</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * <p>The ARN of the resource.</p>
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * <p>Tags associated with the resource.</p>
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * <p>Request structure for listing Triggers in an agent space</p>
 * @public
 */
export interface ListTriggersRequest {
  /**
   * <p>The unique identifier for the agent space whose Triggers should be listed</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>Filter results to Triggers in this status</p>
   * @public
   */
  status?: string | undefined;

  /**
   * <p>Pagination token from a previous response to retrieve the next page of results</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of results to return in a single response</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>Response structure for listing Triggers</p>
 * @public
 */
export interface ListTriggersResponse {
  /**
   * <p>The list of Triggers</p>
   * @public
   */
  items: Trigger[] | undefined;

  /**
   * <p>Pagination token to retrieve the next page of results</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Input for listing Private Connections in the caller's account.</p>
 * @public
 */
export interface ListPrivateConnectionsInput {}

/**
 * <p>Summary of a Private Connection.</p>
 * @public
 */
export interface PrivateConnectionSummary {
  /**
   * <p>The name of the Private Connection.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The type of the Private Connection.</p>
   * @public
   */
  type: PrivateConnectionType | undefined;

  /**
   * <p>The service-managed Resource Gateway ARN. Only present for service-managed Private Connections.</p>
   * @public
   */
  resourceGatewayId?: string | undefined;

  /**
   * <p>IP address or DNS name of the target resource. Only present for service-managed Private Connections.</p>
   * @public
   */
  hostAddress?: string | undefined;

  /**
   * <p>VPC identifier of the service-managed Resource Gateway. Only present for service-managed Private Connections.</p>
   * @public
   */
  vpcId?: string | undefined;

  /**
   * <p>The Resource Configuration ARN. Only present for self-managed Private Connections.</p>
   * @public
   */
  resourceConfigurationId?: string | undefined;

  /**
   * <p>The status of the Private Connection.</p>
   * @public
   */
  status: PrivateConnectionStatus | undefined;

  /**
   * <p>The expiry time of the certificate associated with the Private Connection. Only present when a certificate is associated.</p>
   * @public
   */
  certificateExpiryTime?: Date | undefined;

  /**
   * <p>DNS resolution mode for the Private Connection's resource gateway.</p>
   * @public
   */
  dnsResolution?: ResourceConfigDnsResolution | undefined;

  /**
   * <p>Message describing the reason for a failed Private Connection, if applicable.</p>
   * @public
   */
  failureMessage?: string | undefined;
}

/**
 * <p>Output containing the list of Private Connections.</p>
 * @public
 */
export interface ListPrivateConnectionsOutput {
  /**
   * <p>The list of Private Connections.</p>
   * @public
   */
  privateConnections: PrivateConnectionSummary[] | undefined;
}

/**
 * <p>Input for updating the certificate of a Private Connection.</p>
 * @public
 */
export interface UpdatePrivateConnectionCertificateInput {
  /**
   * <p>The name of the Private Connection.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The new certificate for the Private Connection.</p>
   * @public
   */
  certificate: string | undefined;
}

/**
 * <p>Output containing the updated Private Connection summary.</p>
 * @public
 */
export interface UpdatePrivateConnectionCertificateOutput {
  /**
   * <p>The name of the Private Connection.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The type of the Private Connection.</p>
   * @public
   */
  type: PrivateConnectionType | undefined;

  /**
   * <p>The service-managed Resource Gateway ARN. Only present for service-managed Private Connections.</p>
   * @public
   */
  resourceGatewayId?: string | undefined;

  /**
   * <p>IP address or DNS name of the target resource. Only present for service-managed Private Connections.</p>
   * @public
   */
  hostAddress?: string | undefined;

  /**
   * <p>VPC identifier of the service-managed Resource Gateway. Only present for service-managed Private Connections.</p>
   * @public
   */
  vpcId?: string | undefined;

  /**
   * <p>The Resource Configuration ARN. Only present for self-managed Private Connections.</p>
   * @public
   */
  resourceConfigurationId?: string | undefined;

  /**
   * <p>The status of the Private Connection.</p>
   * @public
   */
  status: PrivateConnectionStatus | undefined;

  /**
   * <p>The expiry time of the certificate associated with the Private Connection. Only present when a certificate is associated.</p>
   * @public
   */
  certificateExpiryTime?: Date | undefined;

  /**
   * <p>DNS resolution mode for the Private Connection's resource gateway.</p>
   * @public
   */
  dnsResolution?: ResourceConfigDnsResolution | undefined;

  /**
   * <p>Message describing the reason for a failed Private Connection update, if applicable.</p>
   * @public
   */
  failureMessage?: string | undefined;
}

/**
 * <p>Context object for additional message metadata</p>
 * @public
 */
export interface SendMessageContext {
  /**
   * <p>The current page or view the user is on</p>
   * @public
   */
  currentPage?: string | undefined;

  /**
   * <p>The ID of the last message in the conversation</p>
   * @public
   */
  lastMessage?: string | undefined;

  /**
   * <p>Response to a UI prompt (not a text conversation message). Set this to the sentinel value `"APPROVAL_ACTION"` when the request is resuming a paused execution after an approval decision; in that case the structured decision is provided on the sibling `approvalAction` member. Preserved as a String for backward compatibility: clients that predate the typed approval field may still encode UI-prompt responses as JSON in this field.</p>
   * @public
   */
  userActionResponse?: string | undefined;

  /**
   * <p>An approval decision supplied when resuming a paused agent execution. When an agent execution pauses to request approval for an elevated action, SendMessage streams an approval request carrying interrupt identifiers. To resume the paused execution, call SendMessage again with `userActionResponse` set to `"APPROVAL_ACTION"` and this member populated with those identifiers and the decision (APPROVED or REJECTED). Optional; omit it for messages that are not resuming an approval.</p>
   * @public
   */
  approvalAction?: ApprovalAction | undefined;
}

/**
 * <p>Request structure for sending a chat message</p>
 * @public
 */
export interface SendMessageRequest {
  /**
   * <p>The agent space identifier</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The execution identifier for the chat session</p>
   * @public
   */
  executionId: string | undefined;

  /**
   * <p>The user message content</p>
   * @public
   */
  content: string | undefined;

  /**
   * <p>Optional context for the message</p>
   * @public
   */
  context?: SendMessageContext | undefined;

  /**
   * <p>User identifier. This field is deprecated and will be ignored — the service resolves user identity from the authenticated session.</p>
   *
   * @deprecated (since 2026-04-15) userId is managed by the service and should not be provided by the caller.
   * @public
   */
  userId?: string | undefined;

  /**
   * <p>Optional list of asset identifiers to attach to the message</p>
   * @public
   */
  assetIds?: string[] | undefined;

  /**
   * <p>Optional model tier selection. Valid values: smart, balanced, fast. Absent or unrecognized values default to balanced.</p>
   * @public
   */
  modelTier?: string | undefined;
}

/**
 * <p>JSON delta containing partial JSON</p>
 * @public
 */
export interface SendMessageJsonDelta {
  /**
   * <p>Partial JSON string</p>
   * @public
   */
  partialJson?: string | undefined;
}

/**
 * <p>Text delta containing a text fragment</p>
 * @public
 */
export interface SendMessageTextDelta {
  /**
   * <p>The text fragment</p>
   * @public
   */
  text?: string | undefined;
}

/**
 * <p>Union of possible delta payloads within a content block delta event</p>
 * @public
 */
export type SendMessageContentBlockDelta =
  | SendMessageContentBlockDelta.JsonDeltaMember
  | SendMessageContentBlockDelta.TextDeltaMember
  | SendMessageContentBlockDelta.$UnknownMember;

/**
 * @public
 */
export namespace SendMessageContentBlockDelta {
  /**
   * <p>Text delta for text-based content blocks</p>
   * @public
   */
  export interface TextDeltaMember {
    textDelta: SendMessageTextDelta;
    jsonDelta?: never;
    $unknown?: never;
  }

  /**
   * <p>JSON delta for structured content blocks</p>
   * @public
   */
  export interface JsonDeltaMember {
    textDelta?: never;
    jsonDelta: SendMessageJsonDelta;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    textDelta?: never;
    jsonDelta?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    textDelta: (value: SendMessageTextDelta) => T;
    jsonDelta: (value: SendMessageJsonDelta) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Event emitted for each incremental content delta within a content block</p>
 * @public
 */
export interface SendMessageContentBlockDeltaEvent {
  /**
   * <p>Zero-based index of the content block</p>
   * @public
   */
  index?: number | undefined;

  /**
   * <p>The incremental content delta</p>
   * @public
   */
  delta?: SendMessageContentBlockDelta | undefined;

  /**
   * <p>Event sequence number</p>
   * @public
   */
  sequenceNumber?: number | undefined;
}

/**
 * <p>Event emitted when a new content block starts</p>
 * @public
 */
export interface SendMessageContentBlockStartEvent {
  /**
   * <p>Zero-based index of the content block</p>
   * @public
   */
  index?: number | undefined;

  /**
   * <p>The type of content in this block</p>
   * @public
   */
  type?: string | undefined;

  /**
   * <p>Block identifier</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>Optional parent block ID for nested content blocks (e.g. subagent tool calls)</p>
   * @public
   */
  parentId?: string | undefined;

  /**
   * <p>Event sequence number</p>
   * @public
   */
  sequenceNumber?: number | undefined;
}

/**
 * <p>Event emitted when a content block is complete</p>
 * @public
 */
export interface SendMessageContentBlockStopEvent {
  /**
   * <p>Zero-based index of the content block</p>
   * @public
   */
  index?: number | undefined;

  /**
   * <p>The type of content in this block</p>
   * @public
   */
  type?: string | undefined;

  /**
   * <p>The accumulated complete content text</p>
   * @public
   */
  text?: string | undefined;

  /**
   * <p>Whether this is the final content block in the response</p>
   * @public
   */
  last?: boolean | undefined;

  /**
   * <p>Event sequence number</p>
   * @public
   */
  sequenceNumber?: number | undefined;
}

/**
 * <p>Heartbeat event to keep connection alive</p>
 * @public
 */
export interface SendMessageHeartbeatEvent {}

/**
 * <p>Token usage information</p>
 * @public
 */
export interface SendMessageUsageInfo {
  /**
   * <p>Number of input tokens</p>
   * @public
   */
  inputTokens?: number | undefined;

  /**
   * <p>Number of output tokens</p>
   * @public
   */
  outputTokens?: number | undefined;

  /**
   * <p>Total tokens used</p>
   * @public
   */
  totalTokens?: number | undefined;
}

/**
 * <p>Event emitted when the response completes successfully</p>
 * @public
 */
export interface SendMessageResponseCompletedEvent {
  /**
   * <p>The response ID</p>
   * @public
   */
  responseId?: string | undefined;

  /**
   * <p>Token usage information</p>
   * @public
   */
  usage?: SendMessageUsageInfo | undefined;

  /**
   * <p>Event sequence number</p>
   * @public
   */
  sequenceNumber?: number | undefined;
}

/**
 * <p>Event emitted when the response is created</p>
 * @public
 */
export interface SendMessageResponseCreatedEvent {
  /**
   * <p>The response ID</p>
   * @public
   */
  responseId?: string | undefined;

  /**
   * <p>Event sequence number</p>
   * @public
   */
  sequenceNumber?: number | undefined;
}

/**
 * <p>Event emitted when the response fails</p>
 * @public
 */
export interface SendMessageResponseFailedEvent {
  /**
   * <p>The response ID</p>
   * @public
   */
  responseId?: string | undefined;

  /**
   * <p>Error code</p>
   * @public
   */
  errorCode?: string | undefined;

  /**
   * <p>Error message</p>
   * @public
   */
  errorMessage?: string | undefined;

  /**
   * <p>Event sequence number</p>
   * @public
   */
  sequenceNumber?: number | undefined;
}

/**
 * <p>Event emitted while the response is being generated</p>
 * @public
 */
export interface SendMessageResponseInProgressEvent {
  /**
   * <p>The response ID</p>
   * @public
   */
  responseId?: string | undefined;

  /**
   * <p>Event sequence number</p>
   * @public
   */
  sequenceNumber?: number | undefined;
}

/**
 * <p>Event summarizing agent actions</p>
 * @public
 */
export interface SendMessageSummaryEvent {
  /**
   * <p>Summary content</p>
   * @public
   */
  content?: string | undefined;

  /**
   * <p>Event sequence number</p>
   * @public
   */
  sequenceNumber?: number | undefined;
}

/**
 * <p>Event stream for chat message responses using the content block model. Events follow a lifecycle: responseCreated -&gt; responseInProgress -&gt; (contentBlockStart/contentBlockDelta/contentBlockStop events) -&gt; responseCompleted|responseFailed SendMessage always uses content block mode — legacy per-field events (outputTextDelta, functionCallArgumentsDelta, etc.) are not emitted.</p>
 * @public
 */
export type SendMessageEvents =
  | SendMessageEvents.ContentBlockDeltaMember
  | SendMessageEvents.ContentBlockStartMember
  | SendMessageEvents.ContentBlockStopMember
  | SendMessageEvents.HeartbeatMember
  | SendMessageEvents.ResponseCompletedMember
  | SendMessageEvents.ResponseCreatedMember
  | SendMessageEvents.ResponseFailedMember
  | SendMessageEvents.ResponseInProgressMember
  | SendMessageEvents.SummaryMember
  | SendMessageEvents.$UnknownMember;

/**
 * @public
 */
export namespace SendMessageEvents {
  /**
   * <p>Emitted when the response is created</p>
   * @public
   */
  export interface ResponseCreatedMember {
    responseCreated: SendMessageResponseCreatedEvent;
    responseInProgress?: never;
    responseCompleted?: never;
    responseFailed?: never;
    summary?: never;
    heartbeat?: never;
    contentBlockStart?: never;
    contentBlockDelta?: never;
    contentBlockStop?: never;
    $unknown?: never;
  }

  /**
   * <p>Emitted while the response is being generated</p>
   * @public
   */
  export interface ResponseInProgressMember {
    responseCreated?: never;
    responseInProgress: SendMessageResponseInProgressEvent;
    responseCompleted?: never;
    responseFailed?: never;
    summary?: never;
    heartbeat?: never;
    contentBlockStart?: never;
    contentBlockDelta?: never;
    contentBlockStop?: never;
    $unknown?: never;
  }

  /**
   * <p>Emitted when the response completes successfully</p>
   * @public
   */
  export interface ResponseCompletedMember {
    responseCreated?: never;
    responseInProgress?: never;
    responseCompleted: SendMessageResponseCompletedEvent;
    responseFailed?: never;
    summary?: never;
    heartbeat?: never;
    contentBlockStart?: never;
    contentBlockDelta?: never;
    contentBlockStop?: never;
    $unknown?: never;
  }

  /**
   * <p>Emitted when the response fails</p>
   * @public
   */
  export interface ResponseFailedMember {
    responseCreated?: never;
    responseInProgress?: never;
    responseCompleted?: never;
    responseFailed: SendMessageResponseFailedEvent;
    summary?: never;
    heartbeat?: never;
    contentBlockStart?: never;
    contentBlockDelta?: never;
    contentBlockStop?: never;
    $unknown?: never;
  }

  /**
   * <p>Emitted to provide a summary of agent actions</p>
   * @public
   */
  export interface SummaryMember {
    responseCreated?: never;
    responseInProgress?: never;
    responseCompleted?: never;
    responseFailed?: never;
    summary: SendMessageSummaryEvent;
    heartbeat?: never;
    contentBlockStart?: never;
    contentBlockDelta?: never;
    contentBlockStop?: never;
    $unknown?: never;
  }

  /**
   * <p>Heartbeat event sent periodically to keep the connection alive during idle periods</p>
   * @public
   */
  export interface HeartbeatMember {
    responseCreated?: never;
    responseInProgress?: never;
    responseCompleted?: never;
    responseFailed?: never;
    summary?: never;
    heartbeat: SendMessageHeartbeatEvent;
    contentBlockStart?: never;
    contentBlockDelta?: never;
    contentBlockStop?: never;
    $unknown?: never;
  }

  /**
   * <p>Emitted when a new content block starts</p>
   * @public
   */
  export interface ContentBlockStartMember {
    responseCreated?: never;
    responseInProgress?: never;
    responseCompleted?: never;
    responseFailed?: never;
    summary?: never;
    heartbeat?: never;
    contentBlockStart: SendMessageContentBlockStartEvent;
    contentBlockDelta?: never;
    contentBlockStop?: never;
    $unknown?: never;
  }

  /**
   * <p>Emitted for each incremental content delta within a content block</p>
   * @public
   */
  export interface ContentBlockDeltaMember {
    responseCreated?: never;
    responseInProgress?: never;
    responseCompleted?: never;
    responseFailed?: never;
    summary?: never;
    heartbeat?: never;
    contentBlockStart?: never;
    contentBlockDelta: SendMessageContentBlockDeltaEvent;
    contentBlockStop?: never;
    $unknown?: never;
  }

  /**
   * <p>Emitted when a content block is complete</p>
   * @public
   */
  export interface ContentBlockStopMember {
    responseCreated?: never;
    responseInProgress?: never;
    responseCompleted?: never;
    responseFailed?: never;
    summary?: never;
    heartbeat?: never;
    contentBlockStart?: never;
    contentBlockDelta?: never;
    contentBlockStop: SendMessageContentBlockStopEvent;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    responseCreated?: never;
    responseInProgress?: never;
    responseCompleted?: never;
    responseFailed?: never;
    summary?: never;
    heartbeat?: never;
    contentBlockStart?: never;
    contentBlockDelta?: never;
    contentBlockStop?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    responseCreated: (value: SendMessageResponseCreatedEvent) => T;
    responseInProgress: (value: SendMessageResponseInProgressEvent) => T;
    responseCompleted: (value: SendMessageResponseCompletedEvent) => T;
    responseFailed: (value: SendMessageResponseFailedEvent) => T;
    summary: (value: SendMessageSummaryEvent) => T;
    heartbeat: (value: SendMessageHeartbeatEvent) => T;
    contentBlockStart: (value: SendMessageContentBlockStartEvent) => T;
    contentBlockDelta: (value: SendMessageContentBlockDeltaEvent) => T;
    contentBlockStop: (value: SendMessageContentBlockStopEvent) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Response structure for sending chat message events</p>
 * @public
 */
export interface SendMessageResponse {
  /**
   * <p>The stream of chat message events</p>
   * @public
   */
  events: AsyncIterable<SendMessageEvents> | undefined;
}

/**
 * <p>Input for retrieving a specific service association.</p>
 * @public
 */
export interface GetServiceInput {
  /**
   * <p>The unique identifier of the given service.</p>
   * @public
   */
  serviceId: string | undefined;
}

/**
 * <p>Represents a registered service with its configuration and accessible resources.</p>
 * @public
 */
export interface RegisteredService {
  /**
   * <p>The unique identifier of a service.</p>
   * @public
   */
  serviceId: string | undefined;

  /**
   * <p>The service type e.g github or dynatrace</p>
   * @public
   */
  serviceType: Service | undefined;

  /**
   * <p>The display name of the registered service.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>List of accessible resources for this service.</p>
   * @public
   */
  accessibleResources?: __DocumentType[] | undefined;

  /**
   * <p>Additional details specific to the service type.</p>
   * @public
   */
  additionalServiceDetails?: AdditionalServiceDetails | undefined;

  /**
   * <p>The ARN of the AWS Key Management Service (AWS KMS) customer managed key that's used to encrypt resources.</p>
   * @public
   */
  kmsKeyArn?: string | undefined;

  /**
   * <p>The name of the private connection used for VPC connectivity.</p>
   * @public
   */
  privateConnectionName?: string | undefined;

  /**
   * <p>The timestamp when the service was registered.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the service was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * <p>Output containing the requested service details.</p>
 * @public
 */
export interface GetServiceOutput {
  /**
   * <p>Represents a registered service with its configuration and accessible resources.</p>
   * @public
   */
  service: RegisteredService | undefined;

  /**
   * <p>Tags associated with the Service.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>Input for listing registered services with optional filtering by service type.</p>
 * @public
 */
export interface ListServicesInput {
  /**
   * <p>Maximum number of results to return in a single call.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Token for the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>Optional filter to list only services of a specific type.</p>
   * @public
   */
  filterServiceType?: Service | undefined;
}

/**
 * <p>Output containing a list of registered services and pagination token.</p>
 * @public
 */
export interface ListServicesOutput {
  /**
   * <p>Token to retrieve the next page of results, if there are more results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>List of registered services.</p>
   * @public
   */
  services: RegisteredService[] | undefined;
}

/**
 * <p>OAuth client credentials configuration for Dynatrace.</p>
 * @public
 */
export interface DynatraceOAuthClientCredentialsConfig {
  /**
   * <p>User friendly OAuth client name specified by end user.</p>
   * @public
   */
  clientName?: string | undefined;

  /**
   * <p>OAuth client ID for authenticating with the service.</p>
   * @public
   */
  clientId: string | undefined;

  /**
   * <p>OAuth token exchange parameters for authenticating with the service.</p>
   * @public
   */
  exchangeParameters?: Record<string, string> | undefined;

  /**
   * <p>OAuth client secret for authenticating with the service.</p>
   * @public
   */
  clientSecret: string | undefined;
}

/**
 * <p>Authorization configuration options for Dynatrace service.</p>
 * @public
 */
export type DynatraceServiceAuthorizationConfig =
  | DynatraceServiceAuthorizationConfig.OAuthClientCredentialsMember
  | DynatraceServiceAuthorizationConfig.$UnknownMember;

/**
 * @public
 */
export namespace DynatraceServiceAuthorizationConfig {
  /**
   * <p>OAuth client credentials configuration.</p>
   * @public
   */
  export interface OAuthClientCredentialsMember {
    oAuthClientCredentials: DynatraceOAuthClientCredentialsConfig;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    oAuthClientCredentials?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    oAuthClientCredentials: (value: DynatraceOAuthClientCredentialsConfig) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Complete service details for Dynatrace integration.</p>
 * @public
 */
export interface DynatraceServiceDetails {
  /**
   * <p>Dynatrace resource account urn.</p>
   * @public
   */
  accountUrn: string | undefined;

  /**
   * <p>Dynatrace OAuth client credentials configuration. Use this when registering with OAuth client credentials flow.</p>
   * @public
   */
  authorizationConfig?: DynatraceServiceAuthorizationConfig | undefined;
}

/**
 * <p>Service details for Event Channel integration.</p>
 * @public
 */
export interface EventChannelDetails {
  /**
   * <p>The type of event channel</p>
   * @public
   */
  type?: EventChannelType | undefined;
}

/**
 * <p>Service details for GitLab integration.</p>
 * @public
 */
export interface GitLabDetails {
  /**
   * <p>GitLab instance URL (e.g., https://gitlab.com or self-hosted instance).</p>
   * @public
   */
  targetUrl: string | undefined;

  /**
   * <p>Type of GitLab access token</p>
   * @public
   */
  tokenType: GitLabTokenType | undefined;

  /**
   * <p>GitLab access token value</p>
   * @public
   */
  tokenValue: string | undefined;

  /**
   * <p>Optional GitLab group ID for group-level access tokens</p>
   * @public
   */
  groupId?: string | undefined;
}

/**
 * <p>API key configuration for MCP server.</p>
 * @public
 */
export interface MCPServerAPIKeyConfig {
  /**
   * <p>User friendly API key name specified by end user.</p>
   * @public
   */
  apiKeyName: string | undefined;

  /**
   * <p>API key value for authenticating with the service.</p>
   * @public
   */
  apiKeyValue: string | undefined;

  /**
   * <p>HTTP header name to send the API key in requests to the service.</p>
   * @public
   */
  apiKeyHeader: string | undefined;
}

/**
 * <p>Bearer token configuration for MCP server (RFC 6750).</p>
 * @public
 */
export interface MCPServerBearerTokenConfig {
  /**
   * <p>User friendly bearer token name specified by end user.</p>
   * @public
   */
  tokenName: string | undefined;

  /**
   * <p>Bearer token value in alphanumeric for authenticating with the service.</p>
   * @public
   */
  tokenValue: string | undefined;

  /**
   * <p>HTTP header name to send the bearer token in requests to the service. Defaults to 'Authorization' per RFC 6750.</p>
   * @public
   */
  authorizationHeader?: string | undefined;
}

/**
 * <p>Configuration for authenticating to an MCP server with custom HTTP headers.</p>
 * @public
 */
export interface MCPServerCustomHeadersConfig {
  /**
   * <p>Custom headers map.</p>
   * @public
   */
  headers: Record<string, string> | undefined;
}

/**
 * <p>OAuth 3-legged authorization configuration for MCP server.</p>
 * @public
 */
export interface MCPServerOAuth3LOConfig {
  /**
   * <p>User friendly OAuth client name specified by end user.</p>
   * @public
   */
  clientName?: string | undefined;

  /**
   * <p>OAuth client ID for authenticating with the service.</p>
   * @public
   */
  clientId: string | undefined;

  /**
   * <p>OAuth token exchange parameters for authenticating with the service.</p>
   * @public
   */
  exchangeParameters?: Record<string, string> | undefined;

  /**
   * <p>The endpoint to return to after OAuth flow completes (must be AWS console domain)</p>
   * @public
   */
  returnToEndpoint: string | undefined;

  /**
   * <p>OAuth authorization URL for 3LO authentication.</p>
   * @public
   */
  authorizationUrl: string | undefined;

  /**
   * <p>OAuth token exchange URL.</p>
   * @public
   */
  exchangeUrl: string | undefined;

  /**
   * <p>OAuth client secret for authenticating with the service. Required for confidential clients or when PKCE is not supported. Optional for public clients using PKCE.</p>
   * @public
   */
  clientSecret?: string | undefined;

  /**
   * <p>Whether the service supports PKCE (Proof Key for Code Exchange) for enhanced security during the OAuth flow.</p>
   * @public
   */
  supportCodeChallenge?: boolean | undefined;

  /**
   * <p>OAuth scopes for 3LO authentication. The service will always request scope offline_access.</p>
   * @public
   */
  scopes?: string[] | undefined;
}

/**
 * <p>OAuth client credentials configuration for MCP server.</p>
 * @public
 */
export interface MCPServerOAuthClientCredentialsConfig {
  /**
   * <p>User friendly OAuth client name specified by end user.</p>
   * @public
   */
  clientName?: string | undefined;

  /**
   * <p>OAuth client ID for authenticating with the service.</p>
   * @public
   */
  clientId: string | undefined;

  /**
   * <p>OAuth token exchange parameters for authenticating with the service.</p>
   * @public
   */
  exchangeParameters?: Record<string, string> | undefined;

  /**
   * <p>OAuth client secret for authenticating with the service.</p>
   * @public
   */
  clientSecret: string | undefined;

  /**
   * <p>OAuth token exchange URL.</p>
   * @public
   */
  exchangeUrl: string | undefined;

  /**
   * <p>OAuth scopes for 3LO authentication. The service will always request scope offline_access.</p>
   * @public
   */
  scopes?: string[] | undefined;
}

/**
 * <p>Authorization configuration options for MCP server, supporting OAuth, API key, bearer token, and authorization discovery methods.</p>
 * @public
 */
export type MCPServerAuthorizationConfig =
  | MCPServerAuthorizationConfig.ApiKeyMember
  | MCPServerAuthorizationConfig.AuthorizationDiscoveryMember
  | MCPServerAuthorizationConfig.BearerTokenMember
  | MCPServerAuthorizationConfig.CustomHeadersMember
  | MCPServerAuthorizationConfig.OAuth3LOMember
  | MCPServerAuthorizationConfig.OAuthClientCredentialsMember
  | MCPServerAuthorizationConfig.$UnknownMember;

/**
 * @public
 */
export namespace MCPServerAuthorizationConfig {
  /**
   * <p>MCP server configuration with OAuth client credentials.</p>
   * @public
   */
  export interface OAuthClientCredentialsMember {
    oAuthClientCredentials: MCPServerOAuthClientCredentialsConfig;
    oAuth3LO?: never;
    apiKey?: never;
    bearerToken?: never;
    customHeaders?: never;
    authorizationDiscovery?: never;
    $unknown?: never;
  }

  /**
   * <p>MCP server configuration with OAuth 3LO.</p>
   * @public
   */
  export interface OAuth3LOMember {
    oAuthClientCredentials?: never;
    oAuth3LO: MCPServerOAuth3LOConfig;
    apiKey?: never;
    bearerToken?: never;
    customHeaders?: never;
    authorizationDiscovery?: never;
    $unknown?: never;
  }

  /**
   * <p>MCP server configuration with API key authentication.</p>
   * @public
   */
  export interface ApiKeyMember {
    oAuthClientCredentials?: never;
    oAuth3LO?: never;
    apiKey: MCPServerAPIKeyConfig;
    bearerToken?: never;
    customHeaders?: never;
    authorizationDiscovery?: never;
    $unknown?: never;
  }

  /**
   * <p>MCP server configuration with Bearer token (RFC 6750).</p>
   * @public
   */
  export interface BearerTokenMember {
    oAuthClientCredentials?: never;
    oAuth3LO?: never;
    apiKey?: never;
    bearerToken: MCPServerBearerTokenConfig;
    customHeaders?: never;
    authorizationDiscovery?: never;
    $unknown?: never;
  }

  /**
   * <p>MCP server configuration with one or more custom authentication headers.</p>
   * @public
   */
  export interface CustomHeadersMember {
    oAuthClientCredentials?: never;
    oAuth3LO?: never;
    apiKey?: never;
    bearerToken?: never;
    customHeaders: MCPServerCustomHeadersConfig;
    authorizationDiscovery?: never;
    $unknown?: never;
  }

  /**
   * <p>MCP server authorization discovery configuration.</p>
   * @public
   */
  export interface AuthorizationDiscoveryMember {
    oAuthClientCredentials?: never;
    oAuth3LO?: never;
    apiKey?: never;
    bearerToken?: never;
    customHeaders?: never;
    authorizationDiscovery: MCPServerAuthorizationDiscoveryConfig;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    oAuthClientCredentials?: never;
    oAuth3LO?: never;
    apiKey?: never;
    bearerToken?: never;
    customHeaders?: never;
    authorizationDiscovery?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    oAuthClientCredentials: (value: MCPServerOAuthClientCredentialsConfig) => T;
    oAuth3LO: (value: MCPServerOAuth3LOConfig) => T;
    apiKey: (value: MCPServerAPIKeyConfig) => T;
    bearerToken: (value: MCPServerBearerTokenConfig) => T;
    customHeaders: (value: MCPServerCustomHeadersConfig) => T;
    authorizationDiscovery: (value: MCPServerAuthorizationDiscoveryConfig) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Complete service details for MCP server integration.</p>
 * @public
 */
export interface MCPServerDetails {
  /**
   * <p>MCP server name.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>MCP server endpoint URL.</p>
   * @public
   */
  endpoint: string | undefined;

  /**
   * <p>Optional description for the MCP server.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>MCP server authorization configuration.</p>
   * @public
   */
  authorizationConfig: MCPServerAuthorizationConfig | undefined;
}

/**
 * <p>Complete service details for Grafana MCP server integration.</p>
 * @public
 */
export interface GrafanaServiceDetails {
  /**
   * <p>MCP server name.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>MCP server endpoint URL.</p>
   * @public
   */
  endpoint: string | undefined;

  /**
   * <p>Optional description for the MCP server.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Grafana MCP server authorization configuration (experimental).</p>
   * @public
   */
  authorizationConfig: MCPServerAuthorizationConfig | undefined;
}

/**
 * <p>API key authentication configuration for New Relic service.</p>
 * @public
 */
export interface NewRelicApiKeyConfig {
  /**
   * <p>New Relic User API Key</p>
   * @public
   */
  apiKey: string | undefined;

  /**
   * <p>New Relic Account ID</p>
   * @public
   */
  accountId: string | undefined;

  /**
   * <p>New Relic region (US or EU)</p>
   * @public
   */
  region: NewRelicRegion | undefined;

  /**
   * <p>List of monitored APM application IDs in New Relic</p>
   * @public
   */
  applicationIds?: string[] | undefined;

  /**
   * <p>List of globally unique IDs for New Relic resources (apps, hosts, services)</p>
   * @public
   */
  entityGuids?: string[] | undefined;

  /**
   * <p>List of alert policy IDs grouping related conditions</p>
   * @public
   */
  alertPolicyIds?: string[] | undefined;
}

/**
 * <p>Authorization configuration options for New Relic service.</p>
 * @public
 */
export type NewRelicServiceAuthorizationConfig =
  | NewRelicServiceAuthorizationConfig.ApiKeyMember
  | NewRelicServiceAuthorizationConfig.$UnknownMember;

/**
 * @public
 */
export namespace NewRelicServiceAuthorizationConfig {
  /**
   * <p>New Relic API Key authentication (apiKey, accountId, region).</p>
   * @public
   */
  export interface ApiKeyMember {
    apiKey: NewRelicApiKeyConfig;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    apiKey?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    apiKey: (value: NewRelicApiKeyConfig) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Complete service details for New Relic integration.</p>
 * @public
 */
export interface NewRelicServiceDetails {
  /**
   * <p>New Relic MCP server authorization configuration.</p>
   * @public
   */
  authorizationConfig: NewRelicServiceAuthorizationConfig | undefined;
}

/**
 * <p>Authorization configuration for SigV4-authenticated MCP server.</p>
 * @public
 */
export interface MCPServerSigV4AuthorizationConfig {
  /**
   * <p>AWS region for SigV4 signing. Use '*' for SigV4a multi-region signing.</p>
   * @public
   */
  region: string | undefined;

  /**
   * <p>AWS service name for SigV4 signing.</p>
   * @public
   */
  service: string | undefined;

  /**
   * <p>Deprecated — use mcpRoleArn instead. IAM role ARN to assume for SigV4 signing.</p>
   *
   * @deprecated (since 2026-05-27) Use mcpRoleArn instead.
   * @public
   */
  roleArn?: string | undefined;

  /**
   * <p>IAM role ARN to assume for SigV4 signing. Optional — when omitted, credentials are resolved at runtime via a monitor account association.</p>
   * @public
   */
  mcpRoleArn?: string | undefined;

  /**
   * <p>Custom headers for the SigV4 MCP server.</p>
   * @public
   */
  customHeaders?: Record<string, string> | undefined;
}

/**
 * <p>Complete service details for SigV4-authenticated MCP server integration.</p>
 * @public
 */
export interface MCPServerSigV4ServiceDetails {
  /**
   * <p>MCP server name.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>MCP server endpoint URL.</p>
   * @public
   */
  endpoint: string | undefined;

  /**
   * <p>Optional description for the MCP server.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>MCP Server SigV4 authorization configuration.</p>
   * @public
   */
  authorizationConfig: MCPServerSigV4AuthorizationConfig | undefined;
}

/**
 * <p>OAuth client credentials configuration for PagerDuty.</p>
 * @public
 */
export interface PagerDutyOAuthClientCredentialsConfig {
  /**
   * <p>User friendly OAuth client name specified by end user.</p>
   * @public
   */
  clientName?: string | undefined;

  /**
   * <p>OAuth client ID for authenticating with the service.</p>
   * @public
   */
  clientId: string | undefined;

  /**
   * <p>OAuth token exchange parameters for authenticating with the service.</p>
   * @public
   */
  exchangeParameters?: Record<string, string> | undefined;

  /**
   * <p>OAuth client secret for authenticating with the service.</p>
   * @public
   */
  clientSecret: string | undefined;
}

/**
 * <p>Authorization configuration options for PagerDuty service.</p>
 * @public
 */
export type PagerDutyAuthorizationConfig =
  | PagerDutyAuthorizationConfig.OAuthClientCredentialsMember
  | PagerDutyAuthorizationConfig.$UnknownMember;

/**
 * @public
 */
export namespace PagerDutyAuthorizationConfig {
  /**
   * <p>OAuth client credentials configuration.</p>
   * @public
   */
  export interface OAuthClientCredentialsMember {
    oAuthClientCredentials: PagerDutyOAuthClientCredentialsConfig;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    oAuthClientCredentials?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    oAuthClientCredentials: (value: PagerDutyOAuthClientCredentialsConfig) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Complete service details for PagerDuty integration</p>
 * @public
 */
export interface PagerDutyDetails {
  /**
   * <p>PagerDuty scopes.</p>
   * @public
   */
  scopes: string[] | undefined;

  /**
   * <p>PagerDuty authorization configuration</p>
   * @public
   */
  authorizationConfig: PagerDutyAuthorizationConfig | undefined;
}

/**
 * <p>API key configuration for remote A2A agent.</p>
 * @public
 */
export interface RemoteAgentAPIKeyConfig {
  /**
   * <p>User friendly API key name specified by end user.</p>
   * @public
   */
  apiKeyName: string | undefined;

  /**
   * <p>API key value for authenticating with the service.</p>
   * @public
   */
  apiKeyValue: string | undefined;

  /**
   * <p>HTTP header name to send the API key in requests to the service.</p>
   * @public
   */
  apiKeyHeader: string | undefined;
}

/**
 * <p>Bearer token configuration for remote A2A agent (RFC 6750).</p>
 * @public
 */
export interface RemoteAgentBearerTokenConfig {
  /**
   * <p>User friendly bearer token name specified by end user.</p>
   * @public
   */
  tokenName: string | undefined;

  /**
   * <p>Bearer token value in alphanumeric for authenticating with the service.</p>
   * @public
   */
  tokenValue: string | undefined;

  /**
   * <p>HTTP header name to send the bearer token in requests to the service. Defaults to 'Authorization' per RFC 6750.</p>
   * @public
   */
  authorizationHeader?: string | undefined;
}

/**
 * <p>OAuth client credentials configuration for remote A2A agent.</p>
 * @public
 */
export interface RemoteAgentOAuthClientCredentialsConfig {
  /**
   * <p>User friendly OAuth client name specified by end user.</p>
   * @public
   */
  clientName?: string | undefined;

  /**
   * <p>OAuth client ID for authenticating with the service.</p>
   * @public
   */
  clientId: string | undefined;

  /**
   * <p>OAuth token exchange parameters for authenticating with the service.</p>
   * @public
   */
  exchangeParameters?: Record<string, string> | undefined;

  /**
   * <p>OAuth client secret for authenticating with the service.</p>
   * @public
   */
  clientSecret: string | undefined;

  /**
   * <p>OAuth token exchange URL.</p>
   * @public
   */
  exchangeUrl: string | undefined;

  /**
   * <p>OAuth scopes for authentication.</p>
   * @public
   */
  scopes?: string[] | undefined;
}

/**
 * <p>Authorization configuration for remote A2A agents with token-based auth (API key, OAuth, bearer token).</p>
 * @public
 */
export type RemoteAgentAuthorizationConfig =
  | RemoteAgentAuthorizationConfig.ApiKeyMember
  | RemoteAgentAuthorizationConfig.BearerTokenMember
  | RemoteAgentAuthorizationConfig.OAuthClientCredentialsMember
  | RemoteAgentAuthorizationConfig.$UnknownMember;

/**
 * @public
 */
export namespace RemoteAgentAuthorizationConfig {
  /**
   * <p>Remote agent configuration with API key authentication.</p>
   * @public
   */
  export interface ApiKeyMember {
    apiKey: RemoteAgentAPIKeyConfig;
    oAuthClientCredentials?: never;
    bearerToken?: never;
    $unknown?: never;
  }

  /**
   * <p>Remote agent configuration with OAuth client credentials.</p>
   * @public
   */
  export interface OAuthClientCredentialsMember {
    apiKey?: never;
    oAuthClientCredentials: RemoteAgentOAuthClientCredentialsConfig;
    bearerToken?: never;
    $unknown?: never;
  }

  /**
   * <p>Remote agent configuration with Bearer token (RFC 6750).</p>
   * @public
   */
  export interface BearerTokenMember {
    apiKey?: never;
    oAuthClientCredentials?: never;
    bearerToken: RemoteAgentBearerTokenConfig;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    apiKey?: never;
    oAuthClientCredentials?: never;
    bearerToken?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    apiKey: (value: RemoteAgentAPIKeyConfig) => T;
    oAuthClientCredentials: (value: RemoteAgentOAuthClientCredentialsConfig) => T;
    bearerToken: (value: RemoteAgentBearerTokenConfig) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Complete service details for token-based remote A2A agent integration.</p>
 * @public
 */
export interface RemoteAgentServiceDetails {
  /**
   * <p>Name identifier for a remote A2A agent.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>HTTPS endpoint URL for a remote A2A agent.</p>
   * @public
   */
  endpoint: string | undefined;

  /**
   * <p>Description field</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Remote agent authorization configuration.</p>
   * @public
   */
  authorizationConfig: RemoteAgentAuthorizationConfig | undefined;
}

/**
 * <p>SigV4 authorization configuration for remote A2A agent.</p>
 * @public
 */
export interface RemoteAgentSigV4AuthorizationConfig {
  /**
   * <p>AWS region identifier or wildcard (*) for SigV4a multi-region signing.</p>
   * @public
   */
  region: string | undefined;

  /**
   * <p>The AWS service name for SigV4 signing.</p>
   * @public
   */
  service: string | undefined;

  /**
   * <p>AWS IAM role ARN.</p>
   * @public
   */
  roleArn?: string | undefined;
}

/**
 * <p>Complete service details for SigV4-authenticated remote A2A agent integration.</p>
 * @public
 */
export interface RemoteAgentSigV4ServiceDetails {
  /**
   * <p>Name identifier for a remote A2A agent.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>HTTPS endpoint URL for a remote A2A agent.</p>
   * @public
   */
  endpoint: string | undefined;

  /**
   * <p>Description field</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Remote agent SigV4 authorization configuration.</p>
   * @public
   */
  authorizationConfig: RemoteAgentSigV4AuthorizationConfig | undefined;
}

/**
 * <p>OAuth client credentials configuration for ServiceNow.</p>
 * @public
 */
export interface ServiceNowOAuthClientCredentialsConfig {
  /**
   * <p>User friendly OAuth client name specified by end user.</p>
   * @public
   */
  clientName?: string | undefined;

  /**
   * <p>OAuth client ID for authenticating with the service.</p>
   * @public
   */
  clientId: string | undefined;

  /**
   * <p>OAuth token exchange parameters for authenticating with the service.</p>
   * @public
   */
  exchangeParameters?: Record<string, string> | undefined;

  /**
   * <p>OAuth client secret for authenticating with the service.</p>
   * @public
   */
  clientSecret: string | undefined;
}

/**
 * <p>Authorization configuration options for ServiceNow service.</p>
 * @public
 */
export type ServiceNowServiceAuthorizationConfig =
  | ServiceNowServiceAuthorizationConfig.OAuthClientCredentialsMember
  | ServiceNowServiceAuthorizationConfig.$UnknownMember;

/**
 * @public
 */
export namespace ServiceNowServiceAuthorizationConfig {
  /**
   * <p>OAuth client credentials configuration.</p>
   * @public
   */
  export interface OAuthClientCredentialsMember {
    oAuthClientCredentials: ServiceNowOAuthClientCredentialsConfig;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    oAuthClientCredentials?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    oAuthClientCredentials: (value: ServiceNowOAuthClientCredentialsConfig) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Complete service details for ServiceNow integration.</p>
 * @public
 */
export interface ServiceNowServiceDetails {
  /**
   * <p>ServiceNow instance URL.</p>
   * @public
   */
  instanceUrl: string | undefined;

  /**
   * <p>ServiceNow OAuth client credentials configuration. Use this when registering with OAuth client credentials flow.</p>
   * @public
   */
  authorizationConfig?: ServiceNowServiceAuthorizationConfig | undefined;
}

/**
 * <p>Union of service-specific configuration details for service registration.</p>
 * @public
 */
export type ServiceDetails =
  | ServiceDetails.AgentspaceMember
  | ServiceDetails.AzureidentityMember
  | ServiceDetails.DynatraceMember
  | ServiceDetails.EventChannelMember
  | ServiceDetails.GitlabMember
  | ServiceDetails.McpserverMember
  | ServiceDetails.McpserverdatadogMember
  | ServiceDetails.McpservergrafanaMember
  | ServiceDetails.McpservernewrelicMember
  | ServiceDetails.Mcpserversigv4Member
  | ServiceDetails.McpserversplunkMember
  | ServiceDetails.PagerdutyMember
  | ServiceDetails.RemoteagentMember
  | ServiceDetails.Remoteagentsigv4Member
  | ServiceDetails.ServicenowMember
  | ServiceDetails.$UnknownMember;

/**
 * @public
 */
export namespace ServiceDetails {
  /**
   * <p>Dynatrace-specific service details.</p>
   * @public
   */
  export interface DynatraceMember {
    dynatrace: DynatraceServiceDetails;
    servicenow?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    eventChannel?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    azureidentity?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>ServiceNow-specific service details.</p>
   * @public
   */
  export interface ServicenowMember {
    dynatrace?: never;
    servicenow: ServiceNowServiceDetails;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    eventChannel?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    azureidentity?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>Datadog MCP server-specific service details.</p>
   * @public
   */
  export interface McpserverdatadogMember {
    dynatrace?: never;
    servicenow?: never;
    mcpserverdatadog: DatadogServiceDetails;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    eventChannel?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    azureidentity?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>MCP server-specific service details.</p>
   * @public
   */
  export interface McpserverMember {
    dynatrace?: never;
    servicenow?: never;
    mcpserverdatadog?: never;
    mcpserver: MCPServerDetails;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    eventChannel?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    azureidentity?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>GitLab-specific service details.</p>
   * @public
   */
  export interface GitlabMember {
    dynatrace?: never;
    servicenow?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab: GitLabDetails;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    eventChannel?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    azureidentity?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>Splunk MCP server-specific service details.</p>
   * @public
   */
  export interface McpserversplunkMember {
    dynatrace?: never;
    servicenow?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk: MCPServerDetails;
    mcpservernewrelic?: never;
    eventChannel?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    azureidentity?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>New Relic-specific service details.</p>
   * @public
   */
  export interface McpservernewrelicMember {
    dynatrace?: never;
    servicenow?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic: NewRelicServiceDetails;
    eventChannel?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    azureidentity?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>Event Channel specific service details.</p>
   * @public
   */
  export interface EventChannelMember {
    dynatrace?: never;
    servicenow?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    eventChannel: EventChannelDetails;
    mcpservergrafana?: never;
    pagerduty?: never;
    azureidentity?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>Datadog MCP server-specific service details.</p>
   * @public
   */
  export interface McpservergrafanaMember {
    dynatrace?: never;
    servicenow?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    eventChannel?: never;
    mcpservergrafana: GrafanaServiceDetails;
    pagerduty?: never;
    azureidentity?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>PagerDuty specific service details.</p>
   * @public
   */
  export interface PagerdutyMember {
    dynatrace?: never;
    servicenow?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    eventChannel?: never;
    mcpservergrafana?: never;
    pagerduty: PagerDutyDetails;
    azureidentity?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>Azure integration with AWS Outbound Identity Federation specific service details.</p>
   * @public
   */
  export interface AzureidentityMember {
    dynatrace?: never;
    servicenow?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    eventChannel?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    azureidentity: RegisteredAzureIdentityDetails;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>SigV4-authenticated MCP server-specific service details.</p>
   * @public
   */
  export interface Mcpserversigv4Member {
    dynatrace?: never;
    servicenow?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    eventChannel?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    azureidentity?: never;
    mcpserversigv4: MCPServerSigV4ServiceDetails;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>Remote A2A agent service details (token-based auth).</p>
   * @public
   */
  export interface RemoteagentMember {
    dynatrace?: never;
    servicenow?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    eventChannel?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    azureidentity?: never;
    mcpserversigv4?: never;
    remoteagent: RemoteAgentServiceDetails;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>Remote A2A agent service details (SigV4 auth).</p>
   * @public
   */
  export interface Remoteagentsigv4Member {
    dynatrace?: never;
    servicenow?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    eventChannel?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    azureidentity?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4: RemoteAgentSigV4ServiceDetails;
    agentspace?: never;
    $unknown?: never;
  }

  /**
   * <p>The service-specific configuration details to use when registering a service of type AgentSpace.</p>
   * @public
   */
  export interface AgentspaceMember {
    dynatrace?: never;
    servicenow?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    eventChannel?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    azureidentity?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace: AgentSpaceServiceDetails;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    dynatrace?: never;
    servicenow?: never;
    mcpserverdatadog?: never;
    mcpserver?: never;
    gitlab?: never;
    mcpserversplunk?: never;
    mcpservernewrelic?: never;
    eventChannel?: never;
    mcpservergrafana?: never;
    pagerduty?: never;
    azureidentity?: never;
    mcpserversigv4?: never;
    remoteagent?: never;
    remoteagentsigv4?: never;
    agentspace?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    dynatrace: (value: DynatraceServiceDetails) => T;
    servicenow: (value: ServiceNowServiceDetails) => T;
    mcpserverdatadog: (value: DatadogServiceDetails) => T;
    mcpserver: (value: MCPServerDetails) => T;
    gitlab: (value: GitLabDetails) => T;
    mcpserversplunk: (value: MCPServerDetails) => T;
    mcpservernewrelic: (value: NewRelicServiceDetails) => T;
    eventChannel: (value: EventChannelDetails) => T;
    mcpservergrafana: (value: GrafanaServiceDetails) => T;
    pagerduty: (value: PagerDutyDetails) => T;
    azureidentity: (value: RegisteredAzureIdentityDetails) => T;
    mcpserversigv4: (value: MCPServerSigV4ServiceDetails) => T;
    remoteagent: (value: RemoteAgentServiceDetails) => T;
    remoteagentsigv4: (value: RemoteAgentSigV4ServiceDetails) => T;
    agentspace: (value: AgentSpaceServiceDetails) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Input for registering a new service with the platform.</p>
 * @public
 */
export interface RegisterServiceInput {
  /**
   * <p>Services that can be registered via the post-registration API (excludes OAuth 3LO services).</p>
   * @public
   */
  service: PostRegisterServiceSupportedService | undefined;

  /**
   * <p>Service-specific authorization configuration parameters</p>
   * @public
   */
  serviceDetails: ServiceDetails | undefined;

  /**
   * <p>The ARN of the AWS Key Management Service (AWS KMS) customer managed key that's used to encrypt resources.</p>
   * @public
   */
  kmsKeyArn?: string | undefined;

  /**
   * <p>The name of the private connection to use for VPC connectivity.</p>
   * @public
   */
  privateConnectionName?: string | undefined;

  /**
   * <p>The name of the private connection to use for API calls (target URL) only. Cannot be specified when privateConnectionName is provided.</p>
   * @public
   */
  targetUrlPrivateConnectionName?: string | undefined;

  /**
   * <p>The name of the private connection to use for OAuth token exchange requests only. Cannot be specified when privateConnectionName is provided.</p>
   * @public
   */
  exchangeUrlPrivateConnectionName?: string | undefined;

  /**
   * <p>The display name for the service registration.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>Tags to add to the Service at registration time.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>Output containing the service ID and any additional steps required for registration.</p>
 * @public
 */
export interface RegisterServiceOutput {
  /**
   * <p>Service ID - present when registration is complete, absent when additional steps are required</p>
   * @public
   */
  serviceId?: string | undefined;

  /**
   * <p>Indicates if additional steps are required to complete service registration (e.g., 3-legged OAuth)</p>
   * @public
   */
  additionalStep?: AdditionalServiceRegistrationStep | undefined;

  /**
   * <p>The ARN of the AWS Key Management Service (AWS KMS) customer managed key that's used to encrypt resources.</p>
   * @public
   */
  kmsKeyArn?: string | undefined;

  /**
   * <p>Tags associated with the registered Service.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * <p>The ARN of the resource to tag.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>Tags to add to the resource.</p>
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface TagResourceResponse {}

/**
 * @public
 */
export interface UntagResourceRequest {
  /**
   * <p>The ARN of the resource to untag.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>Tag keys to remove.</p>
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceResponse {}

/**
 * <p>Request structure for UpdateApprovalAction. Submits the terminal decision (APPROVED or REJECTED) against an approval request, optionally carrying the finalized pattern and time-to-live when the action is APPROVED, or a free-text rationale when the action is REJECTED. Cross-field invariants between `action` and the approve-only / reject-only members are enforced by service-side validation.</p>
 * @public
 */
export interface UpdateApprovalActionRequest {
  /**
   * <p>The agent space identifier — multi-tenant workspace scope. Bound from the request URI.</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>Identifier of the approval request being resolved. A UUID. Bound from the request URI.</p>
   * @public
   */
  approvalId: string | undefined;

  /**
   * <p>The action to take on the approval request — APPROVED or REJECTED.</p>
   * @public
   */
  action: ApprovalActionType | undefined;

  /**
   * <p>The finalized pattern (tool + argumentPins) that scopes the approval. Required when `action` is APPROVED; must be absent when `action` is REJECTED. The pattern narrows, and must not widen, the invocation originally requested by the agent. This cross-field invariant is enforced by service-side validation.</p>
   * @public
   */
  finalPattern?: ApprovalPattern | undefined;

  /**
   * <p>Optional free-text rationale for the decision. Permitted when `action` is REJECTED; ignored when `action` is APPROVED.</p>
   * @public
   */
  reason?: string | undefined;

  /**
   * <p>Approval lifetime in seconds, starting from when the decision is submitted. Required when `action` is APPROVED AND `singleUse` is false; must be absent when `action` is REJECTED or when `singleUse` is true (a single-use approval backs one executed action and the redemption window collapses). Cross-field invariants are enforced by service-side validation; the @range bound here is the operation-boundary check that always applies (a maximum of 4 hours).</p>
   * @public
   */
  ttlSeconds?: number | undefined;

  /**
   * <p>Whether the approved action backs a single executed tool call (true) or is reusable within ttlSeconds (false). Required when `action` is APPROVED; must be absent when `action` is REJECTED. When true, ttlSeconds must be absent (the redemption window collapses to the single use). When false, ttlSeconds is required and bounds the reuse window. Cross-field invariants are enforced by service-side validation.</p>
   * @public
   */
  singleUse?: boolean | undefined;
}

/**
 * <p>Response structure for UpdateApprovalAction. Reports the post-submission lifecycle status of the approval request and, when applicable, the absolute expiry timestamp. The status is a lifecycle state distinct from the action verb — an APPROVED submission transitions the request to APPROVED status (live, redeemable); a REJECTED submission transitions it to REJECTED status (terminal).</p>
 * @public
 */
export interface UpdateApprovalActionResponse {
  /**
   * <p>Identifier of the approval request that was resolved. Echoed back so the client can correlate the response with the request.</p>
   * @public
   */
  approvalId: string | undefined;

  /**
   * <p>Lifecycle status of the approval request immediately after submission. Expected post-submission states are APPROVED (when the action is APPROVED) or REJECTED (when the action is REJECTED); PENDING is not returned from this operation, and REVOKED and REDEEMED are reachable only via subsequent reads.</p>
   * @public
   */
  status: ApprovalStatus | undefined;

  /**
   * <p>Absolute timestamp at which the approval expires. Set when status is APPROVED (computed as the submission time plus ttlSeconds); absent when status is REJECTED.</p>
   * @public
   */
  expiresAt?: Date | undefined;
}

/**
 * <p>Request structure for updating an asset</p>
 * @public
 */
export interface UpdateAssetRequest {
  /**
   * <p>The unique identifier for the agent space containing the asset</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier of the asset to update</p>
   * @public
   */
  assetId: string | undefined;

  /**
   * <p>Metadata fields to update. Only the fields present in this document are updated. Omitted fields retain their current values.</p>
   * @public
   */
  metadata?: __DocumentType | undefined;

  /**
   * <p>Optional content update. A single file adds or replaces one file; a zip replaces all files; a sourceUrl re-syncs from the original source.</p>
   * @public
   */
  content?: AssetContent | undefined;

  /**
   * <p>A unique, case-sensitive identifier used for idempotent asset update</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * <p>Response structure for updating an asset</p>
 * @public
 */
export interface UpdateAssetResponse {
  /**
   * <p>The asset object</p>
   * @public
   */
  asset: Asset | undefined;
}

/**
 * <p>Request structure for updating an asset file</p>
 * @public
 */
export interface UpdateAssetFileRequest {
  /**
   * <p>The unique identifier for the agent space containing the asset</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier of the asset containing the file</p>
   * @public
   */
  assetId: string | undefined;

  /**
   * <p>The path of the file within the asset to update</p>
   * @public
   */
  path: string | undefined;

  /**
   * <p>Updated file content. If omitted, the existing content is unchanged.</p>
   * @public
   */
  content?: AssetFileBody | undefined;

  /**
   * <p>Metadata fields to update. Only the fields present in this document are updated. Omitted fields retain their current values.</p>
   * @public
   */
  metadata?: __DocumentType | undefined;

  /**
   * <p>A unique, case-sensitive identifier used for idempotent asset file update</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * <p>Response structure for updating an asset file</p>
 * @public
 */
export interface UpdateAssetFileResponse {
  /**
   * <p>The asset file object</p>
   * @public
   */
  file: AssetFile | undefined;
}

/**
 * <p>Request structure for updating a task</p>
 * @public
 */
export interface UpdateBacklogTaskRequest {
  /**
   * <p>The unique identifier for the agent space containing the task</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier of the task to update</p>
   * @public
   */
  taskId: string | undefined;

  /**
   * <p>Updated task status</p>
   * @public
   */
  taskStatus?: TaskStatus | undefined;

  /**
   * <p>Client-provided token for idempotent operations</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * <p>Response structure containing the updated task</p>
 * @public
 */
export interface UpdateBacklogTaskResponse {
  /**
   * <p>The updated task object</p>
   * @public
   */
  task: Task | undefined;
}

/**
 * @public
 */
export interface UpdateChatRequest {
  /**
   * <p>The unique identifier of the agent space that contains the chat execution to update.</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier of the chat execution to update.</p>
   * @public
   */
  executionId: string | undefined;

  /**
   * <p>The new summary to set for the chat execution.</p>
   * @public
   */
  summary?: string | undefined;

  /**
   * <p>The archive status to set for the chat execution. Use this parameter to archive the chat execution, hiding it from the default chat list, or to unarchive it, restoring it to the default chat list.</p>
   * @public
   */
  archiveStatus?: ChatArchiveStatus | undefined;

  /**
   * <p>A unique, case-sensitive identifier to ensure that the operation completes no more than one time. If this token matches a previous request, the service ignores the request, but does not return an error.</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateChatResponse {
  /**
   * <p>The unique identifier of the updated chat execution.</p>
   * @public
   */
  executionId: string | undefined;

  /**
   * <p>The summary of the chat execution after the update.</p>
   * @public
   */
  summary?: string | undefined;

  /**
   * <p>The date and time at which the chat execution was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The archive status of the chat execution after the update.</p>
   * @public
   */
  archiveStatus: ChatArchiveStatus | undefined;
}

/**
 * <p>Schedule configuration for updating goal evaluations</p>
 * @public
 */
export interface GoalScheduleInput {
  /**
   * <p>Whether the schedule is enabled or disabled</p>
   * @public
   */
  state: SchedulerState | undefined;
}

/**
 * <p>Request structure for updating a goal</p>
 * @public
 */
export interface UpdateGoalRequest {
  /**
   * <p>The unique identifier for the agent space containing the goal</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier of the goal to update</p>
   * @public
   */
  goalId: string | undefined;

  /**
   * <p>Update goal schedule state</p>
   * @public
   */
  evaluationSchedule?: GoalScheduleInput | undefined;

  /**
   * <p>Client-provided token for idempotent operations</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * <p>Response structure containing the updated goal</p>
 * @public
 */
export interface UpdateGoalResponse {
  /**
   * <p>The updated goal object</p>
   * @public
   */
  goal: Goal | undefined;
}

/**
 * <p>Request structure for updating an existing recommendation</p>
 * @public
 */
export interface UpdateRecommendationRequest {
  /**
   * <p>The unique identifier for the agent space containing the recommendation</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier for the recommendation to update</p>
   * @public
   */
  recommendationId: string | undefined;

  /**
   * <p>Current status of the recommendation</p>
   * @public
   */
  status?: RecommendationStatus | undefined;

  /**
   * <p>Additional context for recommendation</p>
   * @public
   */
  additionalContext?: string | undefined;

  /**
   * <p>A unique token that ensures idempotency of the request</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * <p>Response structure containing the updated recommendation</p>
 * @public
 */
export interface UpdateRecommendationResponse {
  /**
   * <p>The updated recommendation</p>
   * @public
   */
  recommendation: Recommendation | undefined;
}

/**
 * <p>Request structure for updating a Trigger</p>
 * @public
 */
export interface UpdateTriggerRequest {
  /**
   * <p>The unique identifier for the agent space containing the Trigger</p>
   * @public
   */
  agentSpaceId: string | undefined;

  /**
   * <p>The unique identifier of the Trigger to update</p>
   * @public
   */
  triggerId: string | undefined;

  /**
   * <p>The new status for the Trigger</p>
   * @public
   */
  status?: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier used for idempotent Trigger update</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * <p>Response structure for updating a Trigger</p>
 * @public
 */
export interface UpdateTriggerResponse {
  /**
   * <p>The Trigger object</p>
   * @public
   */
  trigger: Trigger | undefined;
}
