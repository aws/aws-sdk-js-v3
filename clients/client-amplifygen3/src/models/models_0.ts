// smithy-typescript generated code
import type {
  AccessControlGrantType,
  AccessControlScope,
  AccessControlStatus,
  AccessControlTokenType,
  AccessRuleOperator,
  AliasType,
  ApiKeyStatus,
  AppEnvironmentType,
  BackendStatus,
  BranchStatus,
  CertificateStatus,
  CloudWatchLogsDeliveryStatus,
  ConnectionType,
  DatabaseCloudWatchLogsDeliveryStatus,
  DatabaseS3DeliveryStatus,
  DeploymentStatus,
  DeploymentStatusReasonCode,
  DeploymentStepStatus,
  DeploymentTriggerEvent,
  DnsManagementType,
  DnsRecordPurpose,
  DnsRecordType,
  DomainAssociationStatus,
  DomainConnectStatus,
  DomainStatusReasonCode,
  EnvironmentAliasRoutingMode,
  EnvironmentRolePermissionMode,
  EnvironmentType,
  EnvironmentVariableScope,
  EnvironmentVariableType,
  ForkPullRequestAcceptanceOutcome,
  GitProvider,
  GradualRolloutStatus,
  IdentityProviderStatus,
  NetworkConnectorStatus,
  OwnershipVerificationStatus,
  PlanTier,
  ProviderType,
  PublishableKeyAction,
  RedirectStatusCode,
  RefreshTokenStrategy,
  RolloutPreset,
  S3DeliveryStatus,
  SkewProtectionStatus,
  SourceType,
  ViolationCode,
  WafCloudWatchLogsDeliveryStatus,
  WafLogScope,
  WafS3DeliveryStatus,
  WafStatus,
  WafStatusReasonCode,
} from "./enums";

/**
 * @public
 */
export interface AcceptForkPullRequestDeploymentRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The full commit SHA in the forked-repository pull request to accept.</p>
   * @public
   */
  CommitSha: string | undefined;

  /**
   * <p>The number of the forked-repository pull request.</p>
   * @public
   */
  PullRequestNumber?: string | undefined;
}

/**
 * @public
 */
export interface AcceptForkPullRequestDeploymentResponse {
  /**
   * <p>The outcome of the request. Indicates whether the commit was newly accepted or had already been accepted.</p>
   * @public
   */
  Outcome: ForkPullRequestAcceptanceOutcome | undefined;
}

/**
 * @public
 */
export interface Unit {}

/**
 * <p>A condition that a user's claims must satisfy to be granted access.</p>
 * @public
 */
export interface AccessRuleCondition {
  /**
   * <p>The name of the user claim to evaluate.</p>
   * @public
   */
  Key: string | undefined;

  /**
   * <p>The operator used to compare the claim value.</p>
   * @public
   */
  Operator?: AccessRuleOperator | undefined;

  /**
   * <p>The value to compare the claim against.</p>
   * @public
   */
  Value: string | undefined;
}

/**
 * <p>A rule that determines which authenticated users can access deployments that require sign-in.</p>
 * @public
 */
export type AccessControlRule =
  | AccessControlRule.AnyAuthenticatedUserMember
  | AccessControlRule.UserClaimsMember
  | AccessControlRule.$UnknownMember;

/**
 * @public
 */
export namespace AccessControlRule {
  /**
   * <p>Admits any user who signs in successfully.</p>
   * @public
   */
  export interface AnyAuthenticatedUserMember {
    AnyAuthenticatedUser: Unit;
    UserClaims?: never;
    $unknown?: never;
  }

  /**
   * <p>Admits users whose token claims match the specified conditions.</p>
   * @public
   */
  export interface UserClaimsMember {
    AnyAuthenticatedUser?: never;
    UserClaims: AccessRuleCondition[];
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    AnyAuthenticatedUser?: never;
    UserClaims?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    AnyAuthenticatedUser: (value: Unit) => T;
    UserClaims: (value: AccessRuleCondition[]) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Summary information for an environment's access control configuration.</p>
 * @public
 */
export interface AccessControlSummary {
  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The type of identity provider.</p>
   * @public
   */
  ProviderType?: ProviderType | undefined;

  /**
   * <p>The scope that the access control configuration applies to.</p>
   * @public
   */
  Scope?: AccessControlScope | undefined;

  /**
   * <p>The rule that determines which users are granted access.</p>
   * @public
   */
  Rule?: AccessControlRule | undefined;

  /**
   * <p>The status of the access control configuration.</p>
   * @public
   */
  Status: AccessControlStatus | undefined;

  /**
   * <p>The time at which access control was enabled for the environment.</p>
   * @public
   */
  EnabledAt?: Date | undefined;
}

/**
 * <p>The Amazon CloudWatch Logs delivery settings for access logs.</p>
 * @public
 */
export interface CloudWatchLogsDeliveryConfig {
  /**
   * <p>The status of the resource.</p>
   * @public
   */
  Status: CloudWatchLogsDeliveryStatus | undefined;

  /**
   * <p>The percentage of requests to log.</p>
   * @public
   */
  SamplingRate?: number | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Amazon CloudWatch Logs log group.</p>
   * @public
   */
  LogGroupArn?: string | undefined;
}

/**
 * <p>The Amazon S3 delivery settings for access logs.</p>
 * @public
 */
export interface S3DeliveryConfig {
  /**
   * <p>The status of the resource.</p>
   * @public
   */
  Status: S3DeliveryStatus | undefined;

  /**
   * <p>The percentage of requests to log.</p>
   * @public
   */
  SamplingRate?: number | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Amazon S3 bucket.</p>
   * @public
   */
  BucketArn?: string | undefined;
}

/**
 * <p>The access log delivery settings for an environment.</p>
 * @public
 */
export interface AccessLogConfig {
  /**
   * <p>The Amazon CloudWatch Logs delivery settings.</p>
   * @public
   */
  CloudWatchLogsConfig?: CloudWatchLogsDeliveryConfig | undefined;

  /**
   * <p>The Amazon S3 delivery settings.</p>
   * @public
   */
  S3Config?: S3DeliveryConfig | undefined;
}

/**
 * <p>The Amazon CloudWatch Logs delivery settings to apply for access logs.</p>
 * @public
 */
export interface CloudWatchLogsDeliveryConfigRequest {
  /**
   * <p>The status of the resource.</p>
   * @public
   */
  Status: CloudWatchLogsDeliveryStatus | undefined;

  /**
   * <p>The percentage of requests to log.</p>
   * @public
   */
  SamplingRate?: number | undefined;
}

/**
 * <p>The Amazon S3 delivery settings to apply for access logs.</p>
 * @public
 */
export interface S3DeliveryConfigRequest {
  /**
   * <p>The status of the resource.</p>
   * @public
   */
  Status: S3DeliveryStatus | undefined;

  /**
   * <p>The percentage of requests to log.</p>
   * @public
   */
  SamplingRate?: number | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Amazon S3 bucket. If you specify a different bucket while S3 delivery is enabled, delivery moves to that bucket. Logs written during the move may be lost.</p>
   * @public
   */
  BucketArn?: string | undefined;
}

/**
 * <p>The access log delivery settings to apply to an environment.</p>
 * @public
 */
export interface AccessLogConfigRequest {
  /**
   * <p>The Amazon CloudWatch Logs delivery settings.</p>
   * @public
   */
  CloudWatchLogsConfig?: CloudWatchLogsDeliveryConfigRequest | undefined;

  /**
   * <p>The Amazon S3 delivery settings.</p>
   * @public
   */
  S3Config?: S3DeliveryConfigRequest | undefined;
}

/**
 * @public
 */
export interface CancelGradualRolloutRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The name of the alias.</p>
   * @public
   */
  AliasName: string | undefined;
}

/**
 * @public
 */
export interface CancelGradualRolloutResponse {}

/**
 * @public
 */
export interface DeleteAliasRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The name of the alias.</p>
   * @public
   */
  AliasName: string | undefined;
}

/**
 * @public
 */
export interface DeleteAliasResponse {}

/**
 * @public
 */
export interface GetAliasRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The name of the alias.</p>
   * @public
   */
  AliasName: string | undefined;
}

/**
 * <p>A predefined gradual rollout schedule.</p>
 * @public
 */
export interface PresetConfig {
  /**
   * <p>The predefined gradual rollout schedule to use.</p>
   * @public
   */
  Preset: RolloutPreset | undefined;
}

/**
 * <p>The settings for a gradual rollout.</p>
 * @public
 */
export type GradualRolloutConfig =
  | GradualRolloutConfig.PresetConfigMember
  | GradualRolloutConfig.$UnknownMember;

/**
 * @public
 */
export namespace GradualRolloutConfig {
  /**
   * <p>The predefined gradual rollout schedule.</p>
   * @public
   */
  export interface PresetConfigMember {
    PresetConfig: PresetConfig;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    PresetConfig?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    PresetConfig: (value: PresetConfig) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>A stage in a gradual rollout schedule.</p>
 * @public
 */
export interface RolloutStage {
  /**
   * <p>The percentage of traffic shifted to the new deployment at this stage.</p>
   * @public
   */
  Weight: number | undefined;

  /**
   * <p>The time at which this rollout stage takes effect. The value is in ISO-8601 format.</p>
   * @public
   */
  EffectiveAt?: Date | undefined;
}

/**
 * <p>An entry that maps a portion of traffic to a deployment.</p>
 * @public
 */
export interface RoutingConfigEntry {
  /**
   * <p>The ID of the deployment that receives the traffic.</p>
   * @public
   */
  DeploymentId: string | undefined;

  /**
   * <p>The percentage of traffic to route to the deployment.</p>
   * @public
   */
  Weight: number | undefined;
}

/**
 * <p>The current state of a gradual rollout.</p>
 * @public
 */
export interface GradualRolloutState {
  /**
   * <p>The status of the resource.</p>
   * @public
   */
  Status: GradualRolloutStatus | undefined;

  /**
   * <p>The traffic routing at the start of the gradual rollout.</p>
   * @public
   */
  SourceRoutingConfig: RoutingConfigEntry[] | undefined;

  /**
   * <p>The traffic routing at the end of the gradual rollout.</p>
   * @public
   */
  TargetRoutingConfig: RoutingConfigEntry[] | undefined;

  /**
   * <p>The stages of the gradual rollout.</p>
   * @public
   */
  Schedule: RolloutStage[] | undefined;

  /**
   * <p>The index of the current gradual rollout stage.</p>
   * @public
   */
  CurrentStageIndex: number | undefined;

  /**
   * <p>The time at which processing started. The value is in ISO-8601 format.</p>
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * <p>The time at which processing ended. The value is in ISO-8601 format.</p>
   * @public
   */
  EndedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetAliasResponse {
  /**
   * <p>The name of the alias.</p>
   * @public
   */
  AliasName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the alias.</p>
   * @public
   */
  AliasArn: string | undefined;

  /**
   * <p>The type of the alias.</p>
   * @public
   */
  Type: AliasType | undefined;

  /**
   * <p>The URL of the alias.</p>
   * @public
   */
  Url?: string | undefined;

  /**
   * <p>The traffic routing configuration.</p>
   * @public
   */
  RoutingConfig?: RoutingConfigEntry[] | undefined;

  /**
   * <p>The gradual rollout settings.</p>
   * @public
   */
  GradualRolloutConfig?: GradualRolloutConfig | undefined;

  /**
   * <p>The current state of the gradual rollout.</p>
   * @public
   */
  GradualRolloutState?: GradualRolloutState | undefined;

  /**
   * <p>The time at which the alias was created. The value is in ISO-8601 format.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The time at which the alias was last updated. The value is in ISO-8601 format.</p>
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListAliasesRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The maximum number of results to return in a single response.</p>
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * <p>Summary information for an alias.</p>
 * @public
 */
export interface AliasSummary {
  /**
   * <p>The name of the alias.</p>
   * @public
   */
  AliasName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the alias.</p>
   * @public
   */
  AliasArn: string | undefined;

  /**
   * <p>The type of the alias.</p>
   * @public
   */
  Type: AliasType | undefined;

  /**
   * <p>The URL of the alias.</p>
   * @public
   */
  Url?: string | undefined;

  /**
   * <p>The traffic routing configuration.</p>
   * @public
   */
  RoutingConfig?: RoutingConfigEntry[] | undefined;

  /**
   * <p>The time at which the alias was created. The value is in ISO-8601 format.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The time at which the alias was last updated. The value is in ISO-8601 format.</p>
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListAliasesResponse {
  /**
   * <p>The aliases.</p>
   * @public
   */
  Aliases: AliasSummary[] | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateAliasRoutingRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The name of the alias.</p>
   * @public
   */
  AliasName: string | undefined;

  /**
   * <p>The traffic routing configuration to apply to the alias.</p>
   * @public
   */
  RoutingConfig: RoutingConfigEntry[] | undefined;

  /**
   * <p>The gradual rollout settings to apply to the alias.</p>
   * @public
   */
  GradualRolloutConfig?: GradualRolloutConfig | undefined;
}

/**
 * @public
 */
export interface UpdateAliasRoutingResponse {
  /**
   * <p>The current state of the gradual rollout.</p>
   * @public
   */
  GradualRolloutState?: GradualRolloutState | undefined;
}

/**
 * <p>The routing settings for an alias.</p>
 * @public
 */
export interface AliasRouting {
  /**
   * <p>The Amazon Resource Name (ARN) of the alias.</p>
   * @public
   */
  AliasArn: string | undefined;
}

/**
 * <p>Summary information about an API key. The summary doesn't include the key value.</p>
 * @public
 */
export interface ApiKeySummary {
  /**
   * <p>The ID of the API key.</p>
   * @public
   */
  ApiKeyId: string | undefined;

  /**
   * <p>The status of the API key.</p>
   * @public
   */
  Status: ApiKeyStatus | undefined;

  /**
   * <p>The time at which the API key was created. The value is in ISO-8601 format.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The time at which the API key was last updated. The value is in ISO-8601 format. For a key that was never updated, this is the same as the creation time.</p>
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * <p>The backend settings for an app. To add a backend with the default settings, specify an empty structure.</p>
 * @public
 */
export interface AppBackendRequest {
  /**
   * <p>The directory that contains the migration files, relative to the root of the source. The default is migrations. Specify an empty string to reset to the default.</p>
   * @public
   */
  MigrationsDirectory?: string | undefined;
}

/**
 * <p>The database settings to apply to an environment. A member that you omit uses the plan's default. A value above your plan's limit causes the next deployment to fail.</p>
 * @public
 */
export interface DatabaseConfigRequest {
  /**
   * <p>The maximum number of backend capacity units that the environment's database can scale to.</p>
   * @public
   */
  MaxBackendCapacityUnits?: number | undefined;

  /**
   * <p>The number of days to keep automated backups. This is also how far back the environment's database can be restored.</p>
   * @public
   */
  BackupRetentionDays?: number | undefined;
}

/**
 * <p>The backend settings to apply to an environment when you create it. You can specify these only when the app has a backend.</p>
 * @public
 */
export interface EnvironmentBackendConfigRequest {
  /**
   * <p>The authentication settings for the environment's backend, as a JSON document. A secret value must be a reference to a BACKEND-scoped environment variable, in the form $\{env:NAME\}. If you omit this, the default settings are used.</p>
   * @public
   */
  Auth?: string | undefined;

  /**
   * <p>The database settings for the environment. If you omit this, the plan's defaults are used. A value above the limit of the account's plan causes the next deployment to fail, not this request, because the plan can change between the two.</p>
   * @public
   */
  Database?: DatabaseConfigRequest | undefined;
}

/**
 * <p>The VPC network configuration to set for an environment.</p>
 * @public
 */
export interface EnvironmentNetworkConfigRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the network connector used for VPC access during builds.</p>
   * @public
   */
  BuildNetworkConnectorArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the network connector used for VPC access at runtime.</p>
   * @public
   */
  ComputeNetworkConnectorArn?: string | undefined;
}

/**
 * <p>The IAM role settings for an environment.</p>
 * @public
 */
export interface EnvironmentPermissionsConfigRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role for the environment.</p>
   * @public
   */
  ExecutionRoleArn: string | undefined;

  /**
   * <p>The permission mode for the environment's IAM role. The default is SCOPED.</p>
   * @public
   */
  PermissionMode?: EnvironmentRolePermissionMode | undefined;
}

/**
 * <p>The settings for one of the environments that Amplify creates with an app.</p>
 * @public
 */
export interface DefaultEnvironmentConfiguration {
  /**
   * <p>The type of the environment that these settings apply to.</p>
   * @public
   */
  EnvironmentType: AppEnvironmentType | undefined;

  /**
   * <p>The IAM role settings for the environment.</p>
   * @public
   */
  EnvironmentPermissionsConfig: EnvironmentPermissionsConfigRequest | undefined;

  /**
   * <p>The VPC network configuration for the environment's build and server-side rendering compute.</p>
   * @public
   */
  EnvironmentNetworkConfig?: EnvironmentNetworkConfigRequest | undefined;

  /**
   * <p>The backend settings for the environment. You can specify this only when the app has a backend.</p>
   * @public
   */
  Backend?: EnvironmentBackendConfigRequest | undefined;
}

/**
 * <p>The GitHub source repository settings to apply to a Gen 3 app.</p>
 * @public
 */
export interface AppGitHubSourceRequest {
  /**
   * <p>The URL of the source repository.</p>
   * @public
   */
  RepositoryUrl: string | undefined;

  /**
   * <p>The name of the production branch. CreateApp uses this only to set the branch patterns of the Production and Preview environments that it creates. The app doesn't store it. To change the branches that an environment tracks, use UpdateEnvironment.</p>
   * @public
   */
  ProductionBranch: string | undefined;
}

/**
 * <p>The GitLab source repository settings to apply to a Gen 3 app.</p>
 * @public
 */
export interface AppGitLabSourceRequest {
  /**
   * <p>The URL of the source repository.</p>
   * @public
   */
  RepositoryUrl: string | undefined;

  /**
   * <p>The owner of the repository in the Git provider.</p>
   * @public
   */
  Owner: string | undefined;

  /**
   * <p>The name of the production branch. CreateApp uses this only to set the branch patterns of the Production and Preview environments that it creates. The app doesn't store it. To change the branches that an environment tracks, use UpdateEnvironment.</p>
   * @public
   */
  ProductionBranch: string | undefined;
}

/**
 * <p>The source repository configuration to apply to a Gen 3 app.</p>
 * @public
 */
export type AppSourceConfigRequest =
  | AppSourceConfigRequest.GitHubSourceMember
  | AppSourceConfigRequest.GitLabSourceMember
  | AppSourceConfigRequest.$UnknownMember;

/**
 * @public
 */
export namespace AppSourceConfigRequest {
  /**
   * <p>The GitHub source repository settings.</p>
   * @public
   */
  export interface GitHubSourceMember {
    GitHubSource: AppGitHubSourceRequest;
    GitLabSource?: never;
    $unknown?: never;
  }

  /**
   * <p>The GitLab source repository settings.</p>
   * @public
   */
  export interface GitLabSourceMember {
    GitHubSource?: never;
    GitLabSource: AppGitLabSourceRequest;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    GitHubSource?: never;
    GitLabSource?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    GitHubSource: (value: AppGitHubSourceRequest) => T;
    GitLabSource: (value: AppGitLabSourceRequest) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>The build settings to apply to a Gen 3 app.</p>
 * @public
 */
export interface AppBuildConfigRequest {
  /**
   * <p>The command that installs dependencies during the build.</p>
   * @public
   */
  InstallCommand?: string | undefined;

  /**
   * <p>The command that builds the application.</p>
   * @public
   */
  BuildCommand?: string | undefined;

  /**
   * <p>The directory in the repository that contains the application source.</p>
   * @public
   */
  RootDirectory?: string | undefined;

  /**
   * <p>The directory that contains the build output to deploy.</p>
   * @public
   */
  OutputDirectory?: string | undefined;
}

/**
 * <p>The web hosting settings to apply to a Gen 3 app.</p>
 * @public
 */
export interface AppWebConfigRequest {
  /**
   * <p>The build settings.</p>
   * @public
   */
  BuildConfig?: AppBuildConfigRequest | undefined;
}

/**
 * @public
 */
export interface CreateAppRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The source repository configuration for the app.</p>
   * @public
   */
  SourceConfig?: AppSourceConfigRequest | undefined;

  /**
   * <p>The web hosting settings for the app.</p>
   * @public
   */
  Web?: AppWebConfigRequest | undefined;

  /**
   * <p>The backend settings for the app. Omit this for a frontend-only app.</p>
   * @public
   */
  Backend?: AppBackendRequest | undefined;

  /**
   * <p>The settings for the Production and Preview environments that Amplify creates for the app. Specify one entry for each environment.</p>
   * @public
   */
  DefaultEnvironmentsConfiguration: DefaultEnvironmentConfiguration[] | undefined;

  /**
   * <p>The tags to apply to the resource.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateAppResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the app.</p>
   * @public
   */
  AppArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteAppRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;
}

/**
 * @public
 */
export interface DeleteAppResponse {}

/**
 * @public
 */
export interface DeleteBackendFromAppRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;
}

/**
 * @public
 */
export interface DeleteBackendFromAppResponse {}

/**
 * <p>The redirect settings for a domain.</p>
 * @public
 */
export interface RedirectRouting {
  /**
   * <p>The URL to redirect requests to.</p>
   * @public
   */
  TargetUrl: string | undefined;

  /**
   * <p>The HTTP status code to return for the redirect.</p>
   * @public
   */
  StatusCode: RedirectStatusCode | undefined;
}

/**
 * <p>The routing configuration for a domain.</p>
 * @public
 */
export type Routing =
  | Routing.AliasMember
  | Routing.RedirectMember
  | Routing.$UnknownMember;

/**
 * @public
 */
export namespace Routing {
  /**
   * <p>Routes traffic for the domain to an alias.</p>
   * @public
   */
  export interface AliasMember {
    alias: AliasRouting;
    redirect?: never;
    $unknown?: never;
  }

  /**
   * <p>Redirects traffic for the domain to another URL.</p>
   * @public
   */
  export interface RedirectMember {
    alias?: never;
    redirect: RedirectRouting;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    alias?: never;
    redirect?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    alias: (value: AliasRouting) => T;
    redirect: (value: RedirectRouting) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateDomainAssociationRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The fully qualified domain name.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The routing configuration for the domain.</p>
   * @public
   */
  Routing: Routing | undefined;

  /**
   * <p>How DNS records for the domain are managed.</p>
   * @public
   */
  DnsManagementType: DnsManagementType | undefined;

  /**
   * <p>The tags to apply to the resource.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * <p>A DNS record that must be configured for a domain association.</p>
 * @public
 */
export interface DnsRecord {
  /**
   * <p>The type of the DNS record.</p>
   * @public
   */
  Type: DnsRecordType | undefined;

  /**
   * <p>The name of the DNS record.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The value of the DNS record.</p>
   * @public
   */
  Value: string | undefined;

  /**
   * <p>The purpose of the DNS record.</p>
   * @public
   */
  Purpose: DnsRecordPurpose | undefined;
}

/**
 * @public
 */
export interface CreateDomainAssociationResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the domain association.</p>
   * @public
   */
  DomainAssociationArn: string | undefined;

  /**
   * <p>The status of the domain association.</p>
   * @public
   */
  DomainStatus: DomainAssociationStatus | undefined;

  /**
   * <p>The DNS records that must be configured for the domain.</p>
   * @public
   */
  DnsRecords: DnsRecord[] | undefined;
}

/**
 * @public
 */
export interface DeleteDomainAssociationRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The fully qualified domain name.</p>
   * @public
   */
  DomainName: string | undefined;
}

/**
 * @public
 */
export interface DeleteDomainAssociationResponse {
  /**
   * <p>The status of the domain association.</p>
   * @public
   */
  DomainStatus: DomainAssociationStatus | undefined;
}

/**
 * @public
 */
export interface GetDomainAssociationRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The fully qualified domain name.</p>
   * @public
   */
  DomainName: string | undefined;
}

/**
 * @public
 */
export interface GetDomainAssociationResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the domain association.</p>
   * @public
   */
  DomainAssociationArn: string | undefined;

  /**
   * <p>The fully qualified domain name.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The routing configuration for the domain.</p>
   * @public
   */
  Routing: Routing | undefined;

  /**
   * <p>How DNS records for the domain are managed.</p>
   * @public
   */
  DnsManagementType: DnsManagementType | undefined;

  /**
   * <p>The status of the domain association.</p>
   * @public
   */
  DomainStatus: DomainAssociationStatus | undefined;

  /**
   * <p>A code that identifies the reason for the status.</p>
   * @public
   */
  StatusReasonCode?: DomainStatusReasonCode | undefined;

  /**
   * <p>A message describing the status.</p>
   * @public
   */
  StatusMessage?: string | undefined;

  /**
   * <p>The status of domain ownership verification.</p>
   * @public
   */
  OwnershipVerificationStatus?: OwnershipVerificationStatus | undefined;

  /**
   * <p>The status of the domain's TLS certificate.</p>
   * @public
   */
  CertificateStatus?: CertificateStatus | undefined;

  /**
   * <p>The DNS records that must be configured for the domain.</p>
   * @public
   */
  DnsRecords: DnsRecord[] | undefined;

  /**
   * <p>The time at which the domain association was created. The value is in ISO-8601 format.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The time at which the domain association was last updated. The value is in ISO-8601 format.</p>
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface GetDomainConnectUrlRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The domain name.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The URL to return to after the registrar setup completes.</p>
   * @public
   */
  CallbackUrl?: string | undefined;
}

/**
 * @public
 */
export interface GetDomainConnectUrlResponse {
  /**
   * <p>Whether one-click setup is available for the domain's registrar.</p>
   * @public
   */
  Status: DomainConnectStatus | undefined;

  /**
   * <p>The signed URL that starts the registrar setup. Present only when one-click setup is available.</p>
   * @public
   */
  SignedRedirectUrl?: string | undefined;

  /**
   * <p>The identifier of the domain's registrar.</p>
   * @public
   */
  ProviderId?: string | undefined;

  /**
   * <p>The display name of the domain's registrar.</p>
   * @public
   */
  ProviderDisplayName?: string | undefined;
}

/**
 * @public
 */
export interface ListDomainAssociationsForAppRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The maximum number of results to return in a single response.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Summary information for a domain association.</p>
 * @public
 */
export interface DomainAssociationSummary {
  /**
   * <p>The Amazon Resource Name (ARN) of the domain association.</p>
   * @public
   */
  DomainAssociationArn: string | undefined;

  /**
   * <p>The fully qualified domain name.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The status of the domain association.</p>
   * @public
   */
  DomainStatus: DomainAssociationStatus | undefined;

  /**
   * <p>The routing configuration for the domain.</p>
   * @public
   */
  Routing: Routing | undefined;
}

/**
 * @public
 */
export interface ListDomainAssociationsForAppResponse {
  /**
   * <p>The domain associations.</p>
   * @public
   */
  DomainAssociations: DomainAssociationSummary[] | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateDomainAssociationRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The fully qualified domain name.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The routing configuration for the domain.</p>
   * @public
   */
  Routing?: Routing | undefined;
}

/**
 * @public
 */
export interface UpdateDomainAssociationResponse {
  /**
   * <p>The status of the domain association.</p>
   * @public
   */
  DomainStatus: DomainAssociationStatus | undefined;
}

/**
 * @public
 */
export interface DeleteBranchRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The name of the branch to delete.</p>
   * @public
   */
  BranchName: string | undefined;
}

/**
 * @public
 */
export interface DeleteBranchResponse {}

/**
 * @public
 */
export interface GetBranchRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The name of the branch.</p>
   * @public
   */
  BranchName: string | undefined;
}

/**
 * <p>The database settings that are in effect on a branch. A member is absent when its value isn't available.</p>
 * @public
 */
export interface BranchDatabaseConfiguration {
  /**
   * <p>The maximum number of backend capacity units that the branch's database can scale to.</p>
   * @public
   */
  MaxBackendCapacityUnits?: number | undefined;

  /**
   * <p>The number of days that automated backups are kept.</p>
   * @public
   */
  BackupRetentionDays?: number | undefined;
}

/**
 * <p>The connection details for a branch's database. To get the password, generate an authentication token with your own credentials. None of these values is a credential.</p>
 * @public
 */
export interface BranchDatabaseConnection {
  /**
   * <p>The host name to connect to. Connect to this name, not to an IP address, because the TLS server name routes the session.</p>
   * @public
   */
  Host: string | undefined;

  /**
   * <p>The port to connect to.</p>
   * @public
   */
  Port: number | undefined;

  /**
   * <p>The user name to connect as.</p>
   * @public
   */
  Username: string | undefined;

  /**
   * <p>The name of the database to connect to.</p>
   * @public
   */
  DatabaseName: string | undefined;
}

/**
 * <p>The usage of a branch's database, sampled once per sampling window of a few minutes. Sampling stops while the backend is paused. A member is absent when its value isn't reported.</p>
 * @public
 */
export interface BranchDatabaseUsage {
  /**
   * <p>The size of the database, in bytes. The database's storage limit applies to this size.</p>
   * @public
   */
  StorageBytes?: number | undefined;

  /**
   * <p>The number of sessions, including idle sessions, that were connected to the database at the time of SampledAt.</p>
   * @public
   */
  Connections?: number | undefined;

  /**
   * <p>The end of the most recent sampling window in which the database was used, either by a new connection or by load on an existing connection. The value is in ISO-8601 format.</p>
   * @public
   */
  LastUsedAt?: Date | undefined;

  /**
   * <p>The end of the most recent sampling window in which one of these values changed. For a branch with steady usage, this time can be old even though the values are current. The value is in ISO-8601 format.</p>
   * @public
   */
  SampledAt?: Date | undefined;

  /**
   * <p>The backend capacity unit hours (BCU-hours) that the branch's database used in the current calendar month (UTC). This value is the branch's share of the backend's MonthlyBackendCapacityUnitHours and is counted the same way. The value is 0 when the database used none this month, resets to 0 at 00:00 UTC on the first day of each month, and lags actual use by about one hour. It is absent when the value can't be read.</p>
   * @public
   */
  MonthlyBackendCapacityUnitHours?: number | undefined;
}

/**
 * <p>The backend of a branch. Every member except Url is read from the backend each time you call GetBranch. If the backend can't be read, GetBranch fails with a ThrottlingException when the request is throttled, or with a server error otherwise.</p>
 * @public
 */
export interface BranchBackend {
  /**
   * <p>The URL of the branch's backend.</p>
   * @public
   */
  Url?: string | undefined;

  /**
   * <p>The lifecycle status of the branch. Absent only when the status isn't one that this API recognizes.</p>
   * @public
   */
  Status?: BranchStatus | undefined;

  /**
   * <p>The database settings that are in effect on the branch's database cluster. These are the settings that the most recent deployment applied, or the cluster's defaults if no deployment has set any. A deployment that changes them completes only after they are applied. They can differ from the environment's Backend.Database settings, which take effect at the next deployment. Absent before the branch has its own database cluster.</p>
   * @public
   */
  DatabaseConfig?: BranchDatabaseConfiguration | undefined;

  /**
   * <p>The authentication settings of the branch's live deployment, as a JSON document. These can differ from the environment's Backend.Auth settings, which take effect at the next deployment. Absent when the live deployment's configuration has no authentication settings, or when no deployment with backend settings has gone live.</p>
   * @public
   */
  Auth?: string | undefined;

  /**
   * <p>The latest usage sample of the branch's database. Absent before the first sample, or for a branch that was created by RestoreBranch.</p>
   * @public
   */
  DatabaseUsage?: BranchDatabaseUsage | undefined;

  /**
   * <p>The connection details for the branch's database. Absent when connections aren't available for the branch, or before the branch has a database.</p>
   * @public
   */
  DatabaseConnection?: BranchDatabaseConnection | undefined;
}

/**
 * <p>The branch that a restored branch was restored from, and the point in time it was restored to.</p>
 * @public
 */
export interface RestoreSourceBranch {
  /**
   * <p>The name of the branch that the data was restored from.</p>
   * @public
   */
  BranchName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the branch that the data was restored from.</p>
   * @public
   */
  BranchArn: string | undefined;

  /**
   * <p>The point in time that the data was restored to.</p>
   * @public
   */
  RestoreToTime: Date | undefined;
}

/**
 * @public
 */
export interface GetBranchResponse {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The name of the branch.</p>
   * @public
   */
  BranchName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the branch.</p>
   * @public
   */
  BranchArn: string | undefined;

  /**
   * <p>The name of the Git branch that the branch was created for. Present only for a branch that was created for a Git branch.</p>
   * @public
   */
  GitBranchName?: string | undefined;

  /**
   * <p>The time at which the branch was created. The value is in ISO-8601 format.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The backend of the branch. If Amplify can't read the state of the backend, the request fails.</p>
   * @public
   */
  Backend?: BranchBackend | undefined;

  /**
   * <p>The branch that this branch was restored from, and the point in time it was restored to. Present only for a branch that was created by RestoreBranch.</p>
   * @public
   */
  SourceBranch?: RestoreSourceBranch | undefined;
}

/**
 * @public
 */
export interface ListBranchesRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The maximum number of results to return in a single response.</p>
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * <p>Summary information about a branch.</p>
 * @public
 */
export interface BranchSummary {
  /**
   * <p>The name of the branch.</p>
   * @public
   */
  BranchName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the branch.</p>
   * @public
   */
  BranchArn: string | undefined;

  /**
   * <p>The name of the Git branch that the branch was created for. Present only for a branch that was created for a Git branch.</p>
   * @public
   */
  GitBranchName?: string | undefined;

  /**
   * <p>The time at which the branch was created. The value is in ISO-8601 format.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The branch that this branch was restored from. Present only for a branch that was created by RestoreBranch.</p>
   * @public
   */
  SourceBranch?: RestoreSourceBranch | undefined;
}

/**
 * @public
 */
export interface ListBranchesResponse {
  /**
   * <p>The branches for the environment.</p>
   * @public
   */
  Branches: BranchSummary[] | undefined;

  /**
   * <p>The pagination token to use to retrieve the next page of results. This value is null when there are no more results to return.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>The Git source settings to apply to an environment.</p>
 * @public
 */
export interface EnvironmentGitSourceRequest {
  /**
   * <p>The branch name patterns that trigger a deployment.</p>
   * @public
   */
  BranchMatchPatterns: string[] | undefined;

  /**
   * <p>The Git events that trigger a deployment.</p>
   * @public
   */
  DeploymentTriggerEvents?: DeploymentTriggerEvent[] | undefined;
}

/**
 * <p>The source configuration to apply to an environment.</p>
 * @public
 */
export type EnvironmentSourceConfigRequest =
  | EnvironmentSourceConfigRequest.GitSourceMember
  | EnvironmentSourceConfigRequest.$UnknownMember;

/**
 * @public
 */
export namespace EnvironmentSourceConfigRequest {
  /**
   * <p>The Git source information.</p>
   * @public
   */
  export interface GitSourceMember {
    GitSource: EnvironmentGitSourceRequest;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    GitSource?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    GitSource: (value: EnvironmentGitSourceRequest) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>The alias routing settings for an environment.</p>
 * @public
 */
export interface EnvironmentAliasConfig {
  /**
   * <p>How the environment alias routes traffic to deployments.</p>
   * @public
   */
  RoutingMode?: EnvironmentAliasRoutingMode | undefined;
}

/**
 * <p>The version skew protection settings for an environment.</p>
 * @public
 */
export interface SkewProtectionConfig {
  /**
   * <p>The status of the resource.</p>
   * @public
   */
  Status?: SkewProtectionStatus | undefined;

  /**
   * <p>The maximum age, in seconds, of the version skew protection cookie.</p>
   * @public
   */
  CookieMaxAgeSeconds?: number | undefined;
}

/**
 * <p>The web hosting settings to apply to an environment.</p>
 * @public
 */
export interface EnvironmentWebConfigRequest {
  /**
   * <p>The alias routing settings for the environment.</p>
   * @public
   */
  EnvironmentAliasConfig?: EnvironmentAliasConfig | undefined;

  /**
   * <p>The version skew protection settings.</p>
   * @public
   */
  SkewProtectionConfig?: SkewProtectionConfig | undefined;
}

/**
 * @public
 */
export interface CreateEnvironmentRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role for the environment.</p>
   * @public
   */
  EnvironmentRoleArn: string | undefined;

  /**
   * <p>The permission mode for the environment's IAM role.</p>
   * @public
   */
  EnvironmentRolePermissionMode?: EnvironmentRolePermissionMode | undefined;

  /**
   * <p>The source configuration for the environment.</p>
   * @public
   */
  SourceConfig?: EnvironmentSourceConfigRequest | undefined;

  /**
   * <p>The gradual rollout settings for the environment.</p>
   * @public
   */
  GradualRolloutConfig?: GradualRolloutConfig | undefined;

  /**
   * <p>The tags to apply to the resource.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>The web hosting settings for the environment.</p>
   * @public
   */
  Web?: EnvironmentWebConfigRequest | undefined;

  /**
   * <p>The VPC network configuration for the environment.</p>
   * @public
   */
  NetworkConfig?: EnvironmentNetworkConfigRequest | undefined;

  /**
   * <p>The backend settings for the environment. You can specify this only when the app has a backend. If you omit this, the default authentication settings and the plan's default database settings are used.</p>
   * @public
   */
  Backend?: EnvironmentBackendConfigRequest | undefined;
}

/**
 * @public
 */
export interface CreateEnvironmentResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the environment.</p>
   * @public
   */
  EnvironmentArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteEnvironmentRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;
}

/**
 * @public
 */
export interface DeleteEnvironmentResponse {}

/**
 * @public
 */
export interface DeleteEnvironmentVariablesRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The keys of the environment variables to delete.</p>
   * @public
   */
  Keys: string[] | undefined;
}

/**
 * @public
 */
export interface DeleteEnvironmentVariablesResponse {}

/**
 * <p>The Git source information to use for a deployment.</p>
 * @public
 */
export interface DeploymentGitSourceRequest {
  /**
   * <p>The Git reference to deploy, such as a branch or tag.</p>
   * @public
   */
  GitRef: string | undefined;
}

/**
 * <p>The manually uploaded source information to use for a deployment.</p>
 * @public
 */
export interface DeploymentManualUploadSourceRequest {
  /**
   * <p>The ID of the source upload.</p>
   * @public
   */
  SourceUploadId: string | undefined;

  /**
   * <p>The type of source, such as source code or a prebuilt artifact.</p>
   * @public
   */
  SourceType: SourceType | undefined;
}

/**
 * <p>The source configuration to use for a deployment.</p>
 * @public
 */
export type DeploymentSourceConfigRequest =
  | DeploymentSourceConfigRequest.GitSourceMember
  | DeploymentSourceConfigRequest.ManualUploadSourceMember
  | DeploymentSourceConfigRequest.$UnknownMember;

/**
 * @public
 */
export namespace DeploymentSourceConfigRequest {
  /**
   * <p>The Git source information.</p>
   * @public
   */
  export interface GitSourceMember {
    GitSource: DeploymentGitSourceRequest;
    ManualUploadSource?: never;
    $unknown?: never;
  }

  /**
   * <p>The manually uploaded source information.</p>
   * @public
   */
  export interface ManualUploadSourceMember {
    GitSource?: never;
    ManualUploadSource: DeploymentManualUploadSourceRequest;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    GitSource?: never;
    ManualUploadSource?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    GitSource: (value: DeploymentGitSourceRequest) => T;
    ManualUploadSource: (value: DeploymentManualUploadSourceRequest) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateDeploymentRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The source to deploy.</p>
   * @public
   */
  SourceConfig?: DeploymentSourceConfigRequest | undefined;

  /**
   * <p>The description of the deployment.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The tags to apply to the resource.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the branch to deploy to. This applies only to an app with a backend. The branch must belong to the same app and environment. In the Production environment, it must be the production branch. If you omit this, Amplify chooses the branch and creates it if it doesn't exist.</p>
   * @public
   */
  BranchArn?: string | undefined;

  /**
   * <p>Specifies what the deployment does with the branch's publishable key, for an app with a backend. CREATE_NEW creates a new key that this deployment and later deployments use. The previous key stays active until you revoke it with RevokeApiKey. REUSE, the default, uses the branch's current key.</p>
   * @public
   */
  PublishableKeyAction?: PublishableKeyAction | undefined;
}

/**
 * @public
 */
export interface CreateDeploymentResponse {
  /**
   * <p>The ID of the deployment.</p>
   * @public
   */
  DeploymentId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the deployment.</p>
   * @public
   */
  DeploymentArn: string | undefined;

  /**
   * <p>The status of the deployment.</p>
   * @public
   */
  Status: DeploymentStatus | undefined;
}

/**
 * @public
 */
export interface DeleteDeploymentRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The ID of the deployment.</p>
   * @public
   */
  DeploymentId: string | undefined;
}

/**
 * @public
 */
export interface DeleteDeploymentResponse {}

/**
 * @public
 */
export interface GetDeploymentRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The ID of the deployment.</p>
   * @public
   */
  DeploymentId: string | undefined;
}

/**
 * <p>The database settings for an environment. An absent member uses the plan's default.</p>
 * @public
 */
export interface DatabaseConfig {
  /**
   * <p>The maximum number of backend capacity units that the environment's database can scale to.</p>
   * @public
   */
  MaxBackendCapacityUnits?: number | undefined;

  /**
   * <p>The number of days that automated backups are kept. This is also how far back the environment's database can be restored.</p>
   * @public
   */
  BackupRetentionDays?: number | undefined;
}

/**
 * <p>The backend settings that a deployment captured when it was created.</p>
 * @public
 */
export interface DeploymentBackend {
  /**
   * <p>The directory that contains the migration files, relative to the root of the source.</p>
   * @public
   */
  MigrationsDirectory?: string | undefined;

  /**
   * <p>The authentication settings that the deployment sent to its branch, as a JSON document, whether or not the deployment succeeded.</p>
   * @public
   */
  Auth?: string | undefined;

  /**
   * <p>The database settings that the deployment sent to its branch, whether or not the deployment succeeded.</p>
   * @public
   */
  Database?: DatabaseConfig | undefined;
}

/**
 * <p>The backend settings of a branch when a deployment ran.</p>
 * @public
 */
export interface DeploymentBranchBackend {
  /**
   * <p>The URL of the branch's backend when the deployment ran.</p>
   * @public
   */
  Url?: string | undefined;

  /**
   * <p>The ID of the publishable key that the deployment was built with. Use this ID with GetApiKey or RevokeApiKey.</p>
   * @public
   */
  PublishableKeyId?: string | undefined;
}

/**
 * <p>The branch that a deployment ran against.</p>
 * @public
 */
export interface DeploymentBranch {
  /**
   * <p>The name of the branch.</p>
   * @public
   */
  BranchName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the branch.</p>
   * @public
   */
  BranchArn: string | undefined;

  /**
   * <p>The backend settings of the branch when the deployment ran.</p>
   * @public
   */
  Backend?: DeploymentBranchBackend | undefined;
}

/**
 * <p>An environment variable for an environment.</p>
 * @public
 */
export interface EnvironmentVariableOutput {
  /**
   * <p>The key of the environment variable.</p>
   * @public
   */
  Key: string | undefined;

  /**
   * <p>The value of the environment variable. Omitted for secrets.</p>
   * @public
   */
  Value?: string | undefined;

  /**
   * <p>The type of the environment variable.</p>
   * @public
   */
  Type: EnvironmentVariableType | undefined;

  /**
   * <p>An optional comment describing the environment variable.</p>
   * @public
   */
  Comment?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the integration that provides this environment variable, if any.</p>
   * @public
   */
  SourceIntegrationArn?: string | undefined;

  /**
   * <p>The scope where the environment variable is available.</p>
   * @public
   */
  Scope?: EnvironmentVariableScope | undefined;
}

/**
 * <p>The Git source information for a deployment.</p>
 * @public
 */
export interface DeploymentGitSource {
  /**
   * <p>The Git reference to deploy, such as a branch or tag.</p>
   * @public
   */
  GitRef: string | undefined;

  /**
   * <p>The URL of the source repository.</p>
   * @public
   */
  RepositoryUrl: string | undefined;

  /**
   * <p>The commit ID of the source.</p>
   * @public
   */
  CommitId?: string | undefined;

  /**
   * <p>The commit message of the source.</p>
   * @public
   */
  CommitMessage?: string | undefined;

  /**
   * <p>The author of the commit.</p>
   * @public
   */
  Author?: string | undefined;
}

/**
 * <p>The manually uploaded source information for a deployment.</p>
 * @public
 */
export interface DeploymentManualUploadSource {
  /**
   * <p>The ID of the source upload.</p>
   * @public
   */
  SourceUploadId: string | undefined;

  /**
   * <p>The type of source, such as source code or a prebuilt artifact. If you use PREBUILT_ARTIFACT, Amplify Gen 3 uploads your source as-is; however, when you deploy your app, Amplify Gen 3 still optimizes artifacts for performance.</p>
   * @public
   */
  SourceType: SourceType | undefined;
}

/**
 * <p>The source configuration for a deployment.</p>
 * @public
 */
export type DeploymentSourceConfig =
  | DeploymentSourceConfig.GitSourceMember
  | DeploymentSourceConfig.ManualUploadSourceMember
  | DeploymentSourceConfig.$UnknownMember;

/**
 * @public
 */
export namespace DeploymentSourceConfig {
  /**
   * <p>The Git source information.</p>
   * @public
   */
  export interface GitSourceMember {
    GitSource: DeploymentGitSource;
    ManualUploadSource?: never;
    $unknown?: never;
  }

  /**
   * <p>The manually uploaded source information.</p>
   * @public
   */
  export interface ManualUploadSourceMember {
    GitSource?: never;
    ManualUploadSource: DeploymentManualUploadSource;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    GitSource?: never;
    ManualUploadSource?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    GitSource: (value: DeploymentGitSource) => T;
    ManualUploadSource: (value: DeploymentManualUploadSource) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>The build step of a deployment.</p>
 * @public
 */
export interface BuildStep {
  /**
   * <p>The status of the step.</p>
   * @public
   */
  Status: DeploymentStepStatus | undefined;

  /**
   * <p>The time at which the step started.</p>
   * @public
   */
  StartedAt?: Date | undefined;

  /**
   * <p>The time at which the step ended.</p>
   * @public
   */
  EndedAt?: Date | undefined;
}

/**
 * <p>The deploy step of a deployment.</p>
 * @public
 */
export interface DeployStep {
  /**
   * <p>The status of the step.</p>
   * @public
   */
  Status: DeploymentStepStatus | undefined;

  /**
   * <p>The time at which the step started.</p>
   * @public
   */
  StartedAt?: Date | undefined;

  /**
   * <p>The time at which the step ended.</p>
   * @public
   */
  EndedAt?: Date | undefined;
}

/**
 * <p>The database migration step of a deployment. A step with no migrations to apply succeeds with an empty list of applied migrations.</p>
 * @public
 */
export interface MigrationStep {
  /**
   * <p>The status of the step.</p>
   * @public
   */
  Status: DeploymentStepStatus | undefined;

  /**
   * <p>The time at which the step started.</p>
   * @public
   */
  StartedAt?: Date | undefined;

  /**
   * <p>The time at which the step ended.</p>
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * <p>The names of the migrations that the step applied.</p>
   * @public
   */
  AppliedMigrationNames?: string[] | undefined;

  /**
   * <p>The names of the migrations that the step skipped.</p>
   * @public
   */
  SkippedMigrationNames?: string[] | undefined;
}

/**
 * <p>The steps of a deployment. A step that doesn't apply to the deployment is absent. For example, a frontend-only app has no migration step. A step that hasn't run has a status of NOT_STARTED.</p>
 * @public
 */
export interface DeploymentSteps {
  /**
   * <p>The build step.</p>
   * @public
   */
  Build?: BuildStep | undefined;

  /**
   * <p>The database migration step.</p>
   * @public
   */
  Migration?: MigrationStep | undefined;

  /**
   * <p>The deploy step.</p>
   * @public
   */
  Deploy?: DeployStep | undefined;
}

/**
 * @public
 */
export interface GetDeploymentResponse {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The ID of the deployment.</p>
   * @public
   */
  DeploymentId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the deployment.</p>
   * @public
   */
  DeploymentArn: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The source configuration for the deployment.</p>
   * @public
   */
  SourceConfig?: DeploymentSourceConfig | undefined;

  /**
   * <p>The description of the deployment.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The status of the deployment.</p>
   * @public
   */
  Status: DeploymentStatus | undefined;

  /**
   * <p>The fully qualified domain name.</p>
   * @public
   */
  DomainName?: string | undefined;

  /**
   * <p>The aliases.</p>
   * @public
   */
  Aliases?: AliasSummary[] | undefined;

  /**
   * <p>The environment variables.</p>
   * @public
   */
  EnvironmentVariables?: EnvironmentVariableOutput[] | undefined;

  /**
   * <p>The time at which the deployment was created. The value is in ISO-8601 format.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The time at which processing started. The value is in ISO-8601 format.</p>
   * @public
   */
  StartedAt?: Date | undefined;

  /**
   * <p>The time at which processing ended. The value is in ISO-8601 format.</p>
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * <p>The time at which the deployment expired. The value is in ISO-8601 format.</p>
   * @public
   */
  ExpiredAt?: Date | undefined;

  /**
   * <p>The reason for the status.</p>
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * <p>A code that identifies the reason for the status.</p>
   * @public
   */
  StatusReasonCode?: DeploymentStatusReasonCode | undefined;

  /**
   * <p>The IAM session policy, as a JSON document, that the app's runtime was scoped to for this deployment.</p>
   * @public
   */
  SessionPolicy?: string | undefined;

  /**
   * <p>The branch that the deployment ran against. Present after the deployment's branch exists.</p>
   * @public
   */
  Branch?: DeploymentBranch | undefined;

  /**
   * <p>The backend settings that the deployment captured when it was created. Present only when the app has a backend.</p>
   * @public
   */
  Backend?: DeploymentBackend | undefined;

  /**
   * <p>The steps of the deployment. Each step that applies to the deployment is present from the time that the deployment is created.</p>
   * @public
   */
  Steps?: DeploymentSteps | undefined;
}

/**
 * @public
 */
export interface GetEnvironmentRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;
}

/**
 * <p>The Amazon CloudWatch Logs delivery settings for database logs. Amplify delivers the logs to a log group that it creates in your account, named /aws/amplifygen3/app-name/environment-name/database-logs.</p>
 * @public
 */
export interface DatabaseCloudWatchLogsDeliveryConfig {
  /**
   * <p>Specifies whether database logs are delivered to CloudWatch Logs.</p>
   * @public
   */
  Status: DatabaseCloudWatchLogsDeliveryStatus | undefined;

  /**
   * <p>The percentage of database log lines that are delivered to CloudWatch Logs, from 0 to 100. Absent when no rate is stored, in which case 100% of the lines are delivered.</p>
   * @public
   */
  SamplingRate?: number | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Amazon CloudWatch Logs log group that receives the database logs. Present while delivery is ENABLED.</p>
   * @public
   */
  LogGroupArn?: string | undefined;
}

/**
 * <p>The Amazon S3 delivery settings for database logs. Amplify delivers the logs to an S3 bucket in your account.</p>
 * @public
 */
export interface DatabaseS3DeliveryConfig {
  /**
   * <p>Specifies whether database logs are delivered to Amazon S3.</p>
   * @public
   */
  Status: DatabaseS3DeliveryStatus | undefined;

  /**
   * <p>The percentage of database log lines that are delivered to Amazon S3, from 0 to 100. Absent when no rate is stored, in which case 100% of the lines are delivered.</p>
   * @public
   */
  SamplingRate?: number | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the S3 bucket that receives the database logs. The bucket is kept while delivery is DISABLED.</p>
   * @public
   */
  BucketArn?: string | undefined;
}

/**
 * <p>The delivery settings for an environment's database logs. Database logs contain the error, warning, and migration messages from the databases of every branch of the environment. Each destination has its own status and sampling rate.</p>
 * @public
 */
export interface DatabaseLogConfig {
  /**
   * <p>The Amazon CloudWatch Logs delivery settings.</p>
   * @public
   */
  CloudWatchLogsConfig?: DatabaseCloudWatchLogsDeliveryConfig | undefined;

  /**
   * <p>The Amazon S3 delivery settings.</p>
   * @public
   */
  S3Config?: DatabaseS3DeliveryConfig | undefined;
}

/**
 * <p>The backend settings for an environment.</p>
 * @public
 */
export interface EnvironmentBackend {
  /**
   * <p>The authentication settings for the environment's backend, as a JSON document, from the most recent successful CreateEnvironment or UpdateEnvironment request. The settings take effect at the next deployment.</p>
   * @public
   */
  Auth?: string | undefined;

  /**
   * <p>The database settings for the environment, from the most recent successful CreateEnvironment or UpdateEnvironment request. The settings take effect at the next deployment.</p>
   * @public
   */
  Database?: DatabaseConfig | undefined;

  /**
   * <p>The delivery settings for the environment's database logs.</p>
   * @public
   */
  DatabaseLogConfig?: DatabaseLogConfig | undefined;
}

/**
 * <p>The VPC network configuration for an environment.</p>
 * @public
 */
export interface EnvironmentNetworkConfig {
  /**
   * <p>The Amazon Resource Name (ARN) of the network connector used for VPC access during builds.</p>
   * @public
   */
  BuildNetworkConnectorArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the network connector used for VPC access at runtime.</p>
   * @public
   */
  ComputeNetworkConnectorArn?: string | undefined;
}

/**
 * <p>The Git source settings for an environment.</p>
 * @public
 */
export interface EnvironmentGitSource {
  /**
   * <p>The branch name patterns that trigger a deployment.</p>
   * @public
   */
  BranchMatchPatterns: string[] | undefined;

  /**
   * <p>The Git events that trigger a deployment.</p>
   * @public
   */
  DeploymentTriggerEvents?: DeploymentTriggerEvent[] | undefined;
}

/**
 * <p>The source configuration for an environment.</p>
 * @public
 */
export type EnvironmentSourceConfig =
  | EnvironmentSourceConfig.GitSourceMember
  | EnvironmentSourceConfig.$UnknownMember;

/**
 * @public
 */
export namespace EnvironmentSourceConfig {
  /**
   * <p>The Git source information.</p>
   * @public
   */
  export interface GitSourceMember {
    GitSource: EnvironmentGitSource;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    GitSource?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    GitSource: (value: EnvironmentGitSource) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>The Amazon CloudWatch Logs delivery settings for AWS WAF logs.</p>
 * @public
 */
export interface WafCloudWatchLogsDeliveryConfig {
  /**
   * <p>The status of the resource.</p>
   * @public
   */
  Status: WafCloudWatchLogsDeliveryStatus | undefined;

  /**
   * <p>The percentage of requests to log.</p>
   * @public
   */
  SamplingRate?: number | undefined;

  /**
   * <p>The scope that the setting applies to.</p>
   * @public
   */
  Scope?: WafLogScope | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Amazon CloudWatch Logs log group.</p>
   * @public
   */
  LogGroupArn?: string | undefined;
}

/**
 * <p>The Amazon S3 delivery settings for AWS WAF logs.</p>
 * @public
 */
export interface WafS3DeliveryConfig {
  /**
   * <p>The status of the resource.</p>
   * @public
   */
  Status: WafS3DeliveryStatus | undefined;

  /**
   * <p>The percentage of requests to log.</p>
   * @public
   */
  SamplingRate?: number | undefined;

  /**
   * <p>The scope that the setting applies to.</p>
   * @public
   */
  Scope?: WafLogScope | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Amazon S3 bucket.</p>
   * @public
   */
  BucketArn?: string | undefined;
}

/**
 * <p>The AWS WAF log delivery settings for an environment.</p>
 * @public
 */
export interface WafLogConfig {
  /**
   * <p>The Amazon CloudWatch Logs delivery settings.</p>
   * @public
   */
  CloudWatchLogsConfig?: WafCloudWatchLogsDeliveryConfig | undefined;

  /**
   * <p>The Amazon S3 delivery settings.</p>
   * @public
   */
  S3Config?: WafS3DeliveryConfig | undefined;
}

/**
 * <p>The web hosting settings for an environment.</p>
 * @public
 */
export interface EnvironmentWebConfig {
  /**
   * <p>The access log delivery settings.</p>
   * @public
   */
  AccessLogConfig?: AccessLogConfig | undefined;

  /**
   * <p>The alias routing settings for the environment.</p>
   * @public
   */
  EnvironmentAliasConfig?: EnvironmentAliasConfig | undefined;

  /**
   * <p>The version skew protection settings.</p>
   * @public
   */
  SkewProtectionConfig?: SkewProtectionConfig | undefined;
}

/**
 * @public
 */
export interface GetEnvironmentResponse {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the environment.</p>
   * @public
   */
  EnvironmentArn: string | undefined;

  /**
   * <p>The type of the environment.</p>
   * @public
   */
  Type: EnvironmentType | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role for the environment.</p>
   * @public
   */
  EnvironmentRoleArn: string | undefined;

  /**
   * <p>The permission mode for the environment's IAM role.</p>
   * @public
   */
  EnvironmentRolePermissionMode?: EnvironmentRolePermissionMode | undefined;

  /**
   * <p>The source configuration for the environment.</p>
   * @public
   */
  SourceConfig?: EnvironmentSourceConfig | undefined;

  /**
   * <p>A list of the environment's AWS WAF log configurations. Omitted when the environment has no WAF log configuration.</p>
   * @public
   */
  WafLogConfigs?: WafLogConfig[] | undefined;

  /**
   * <p>The gradual rollout settings.</p>
   * @public
   */
  GradualRolloutConfig?: GradualRolloutConfig | undefined;

  /**
   * <p>The web hosting settings for the environment.</p>
   * @public
   */
  Web?: EnvironmentWebConfig | undefined;

  /**
   * <p>The backend settings for the environment. Database is present only when the app has a backend. Auth is present whenever it is stored.</p>
   * @public
   */
  Backend?: EnvironmentBackend | undefined;

  /**
   * <p>The VPC network configuration for the environment.</p>
   * @public
   */
  NetworkConfig?: EnvironmentNetworkConfig | undefined;

  /**
   * <p>The time at which the environment was created. The value is in ISO-8601 format.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The time at which the environment was last updated. The value is in ISO-8601 format.</p>
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListDeploymentsForEnvironmentRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The maximum number of results to return in a single response.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Summary information for a deployment.</p>
 * @public
 */
export interface DeploymentSummary {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName?: string | undefined;

  /**
   * <p>The ID of the deployment.</p>
   * @public
   */
  DeploymentId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the deployment.</p>
   * @public
   */
  DeploymentArn: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The status of the deployment.</p>
   * @public
   */
  Status: DeploymentStatus | undefined;

  /**
   * <p>The source configuration for the deployment.</p>
   * @public
   */
  SourceConfig?: DeploymentSourceConfig | undefined;

  /**
   * <p>The description of the deployment.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The fully qualified domain name.</p>
   * @public
   */
  DomainName?: string | undefined;

  /**
   * <p>The time at which the deployment was created. The value is in ISO-8601 format.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The time at which processing started. The value is in ISO-8601 format.</p>
   * @public
   */
  StartedAt?: Date | undefined;

  /**
   * <p>The time at which processing ended. The value is in ISO-8601 format.</p>
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * <p>The time at which the deployment expired. The value is in ISO-8601 format.</p>
   * @public
   */
  ExpiredAt?: Date | undefined;

  /**
   * <p>The reason for the status.</p>
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * <p>A code that identifies the reason for the status.</p>
   * @public
   */
  StatusReasonCode?: DeploymentStatusReasonCode | undefined;

  /**
   * <p>The name of the branch that the deployment ran against.</p>
   * @public
   */
  BranchName?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the branch that the deployment ran against.</p>
   * @public
   */
  BranchArn?: string | undefined;
}

/**
 * @public
 */
export interface ListDeploymentsForEnvironmentResponse {
  /**
   * <p>The deployments.</p>
   * @public
   */
  Deployments: DeploymentSummary[] | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListEnvironmentsRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The maximum number of results to return in a single response.</p>
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * <p>Summary information about the backend settings for an environment.</p>
 * @public
 */
export interface EnvironmentBackendSummary {
  /**
   * <p>The delivery settings for the environment's database logs.</p>
   * @public
   */
  DatabaseLogConfig?: DatabaseLogConfig | undefined;
}

/**
 * <p>Summary of the web hosting settings for an environment.</p>
 * @public
 */
export interface EnvironmentWebConfigSummary {
  /**
   * <p>The access log delivery settings.</p>
   * @public
   */
  AccessLogConfig?: AccessLogConfig | undefined;
}

/**
 * <p>Summary information for an environment.</p>
 * @public
 */
export interface EnvironmentSummary {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the environment.</p>
   * @public
   */
  EnvironmentArn: string | undefined;

  /**
   * <p>The type of the environment.</p>
   * @public
   */
  Type: EnvironmentType | undefined;

  /**
   * <p>The source configuration for the environment.</p>
   * @public
   */
  SourceConfig?: EnvironmentSourceConfig | undefined;

  /**
   * <p>A list of the environment's AWS WAF log configurations. Omitted when the environment has no WAF log configuration.</p>
   * @public
   */
  WafLogConfigs?: WafLogConfig[] | undefined;

  /**
   * <p>The web hosting settings for the environment.</p>
   * @public
   */
  Web?: EnvironmentWebConfigSummary | undefined;

  /**
   * <p>The backend log settings for the environment. Present only when the app has a backend.</p>
   * @public
   */
  Backend?: EnvironmentBackendSummary | undefined;

  /**
   * <p>The time at which the environment was created. The value is in ISO-8601 format.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The time at which the environment was last updated. The value is in ISO-8601 format.</p>
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListEnvironmentsResponse {
  /**
   * <p>The environments.</p>
   * @public
   */
  Environments: EnvironmentSummary[] | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListEnvironmentVariablesRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The maximum number of results to return in a single response.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListEnvironmentVariablesResponse {
  /**
   * <p>The environment variables.</p>
   * @public
   */
  EnvironmentVariables: EnvironmentVariableOutput[] | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>An environment variable to set.</p>
 * @public
 */
export interface EnvironmentVariableInput {
  /**
   * <p>The key of the environment variable.</p>
   * @public
   */
  Key: string | undefined;

  /**
   * <p>The value of the environment variable.</p>
   * @public
   */
  Value: string | undefined;

  /**
   * <p>The type of the environment.</p>
   * @public
   */
  Type: EnvironmentVariableType | undefined;

  /**
   * <p>An optional comment describing the environment variable.</p>
   * @public
   */
  Comment?: string | undefined;

  /**
   * <p>The scope where the environment variable is available. Valid values are BUILD, RUNTIME, BACKEND, and ALL. The default is ALL.</p>
   * @public
   */
  Scope?: EnvironmentVariableScope | undefined;
}

/**
 * @public
 */
export interface PutEnvironmentVariablesRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The environment variables.</p>
   * @public
   */
  EnvironmentVariables: EnvironmentVariableInput[] | undefined;
}

/**
 * @public
 */
export interface PutEnvironmentVariablesResponse {}

/**
 * <p>The Amazon CloudWatch Logs delivery settings to apply to database logs. Amplify delivers the logs to a log group that it creates in your account, named /aws/amplifygen3/app-name/environment-name/database-logs.</p>
 * @public
 */
export interface DatabaseCloudWatchLogsDeliveryConfigRequest {
  /**
   * <p>Specifies whether to deliver database logs to CloudWatch Logs.</p>
   * @public
   */
  Status: DatabaseCloudWatchLogsDeliveryStatus | undefined;

  /**
   * <p>The percentage of database log lines to deliver to CloudWatch Logs. When Status is ENABLED, specify a value from 1 to 100. When Status is DISABLED, omit this or specify 0. If you omit this, the stored rate is used, or 100 if no rate is stored.</p>
   * @public
   */
  SamplingRate?: number | undefined;
}

/**
 * <p>The Amazon S3 delivery settings to apply to database logs. Amplify delivers the logs to an S3 bucket in your account.</p>
 * @public
 */
export interface DatabaseS3DeliveryConfigRequest {
  /**
   * <p>Specifies whether to deliver database logs to Amazon S3.</p>
   * @public
   */
  Status: DatabaseS3DeliveryStatus | undefined;

  /**
   * <p>The percentage of database log lines to deliver to Amazon S3. When Status is ENABLED, specify a value from 1 to 100. When Status is DISABLED, omit this or specify 0. If you omit this, the stored rate is used, or 100 if no rate is stored.</p>
   * @public
   */
  SamplingRate?: number | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the S3 bucket to deliver the database logs to. Required when Status is ENABLED, unless a bucket is already stored. If you omit this, the stored bucket is used. If you specify a different bucket, delivery moves to that bucket.</p>
   * @public
   */
  BucketArn?: string | undefined;
}

/**
 * <p>The delivery settings to apply to an environment's database logs. If you omit a destination, its stored settings are unchanged. For an environment of an app with a backend, delivery to CloudWatch Logs is enabled at 100% by default, and delivery to Amazon S3 isn't set.</p>
 * @public
 */
export interface DatabaseLogConfigRequest {
  /**
   * <p>The Amazon CloudWatch Logs delivery settings.</p>
   * @public
   */
  CloudWatchLogsConfig?: DatabaseCloudWatchLogsDeliveryConfigRequest | undefined;

  /**
   * <p>The Amazon S3 delivery settings.</p>
   * @public
   */
  S3Config?: DatabaseS3DeliveryConfigRequest | undefined;
}

/**
 * <p>The backend settings to update for an environment. If you omit a member, that setting is unchanged.</p>
 * @public
 */
export interface EnvironmentUpdateBackendRequest {
  /**
   * <p>The authentication settings for the environment's backend, as a JSON document. If you omit this, the stored settings are unchanged. Specify an empty JSON object (\{\}) to reset the settings to the defaults.</p>
   * @public
   */
  Auth?: string | undefined;

  /**
   * <p>The database settings for the environment. If you omit this, the stored settings are unchanged. If you specify this, it replaces the stored settings, so a member that you omit uses the plan's default. A value above the limit of the account's plan causes the next deployment to fail, not this request, because the plan can change between the two.</p>
   * @public
   */
  Database?: DatabaseConfigRequest | undefined;

  /**
   * <p>The delivery settings for the environment's database logs. If you omit this, the stored settings are unchanged. You can specify this only when the app has a backend, unless the request only turns off delivery destinations.</p>
   * @public
   */
  DatabaseLogConfig?: DatabaseLogConfigRequest | undefined;
}

/**
 * <p>The VPC network configuration to update for an environment.</p>
 * @public
 */
export interface EnvironmentUpdateNetworkConfigRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the network connector used for VPC access during builds. Set an empty value to remove it.</p>
   * @public
   */
  BuildNetworkConnectorArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the network connector used for VPC access at runtime. Set an empty value to remove it.</p>
   * @public
   */
  ComputeNetworkConnectorArn?: string | undefined;
}

/**
 * <p>Indicates that no source repository is configured.</p>
 * @public
 */
export interface NoSource {}

/**
 * <p>The source configuration to update for an environment.</p>
 * @public
 */
export type EnvironmentUpdateSourceConfigRequest =
  | EnvironmentUpdateSourceConfigRequest.GitSourceMember
  | EnvironmentUpdateSourceConfigRequest.NoSourceMember
  | EnvironmentUpdateSourceConfigRequest.$UnknownMember;

/**
 * @public
 */
export namespace EnvironmentUpdateSourceConfigRequest {
  /**
   * <p>The Git source information.</p>
   * @public
   */
  export interface GitSourceMember {
    GitSource: EnvironmentGitSourceRequest;
    NoSource?: never;
    $unknown?: never;
  }

  /**
   * <p>Removes the configured source repository.</p>
   * @public
   */
  export interface NoSourceMember {
    GitSource?: never;
    NoSource: NoSource;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    GitSource?: never;
    NoSource?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    GitSource: (value: EnvironmentGitSourceRequest) => T;
    NoSource: (value: NoSource) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>The Amazon CloudWatch Logs delivery settings to apply for AWS WAF logs.</p>
 * @public
 */
export interface WafCloudWatchLogsDeliveryConfigRequest {
  /**
   * <p>The status of the resource.</p>
   * @public
   */
  Status: WafCloudWatchLogsDeliveryStatus | undefined;

  /**
   * <p>The percentage of requests to log.</p>
   * @public
   */
  SamplingRate?: number | undefined;

  /**
   * <p>The scope that the setting applies to.</p>
   * @public
   */
  Scope?: WafLogScope | undefined;
}

/**
 * <p>The Amazon S3 delivery settings to apply for AWS WAF logs.</p>
 * @public
 */
export interface WafS3DeliveryConfigRequest {
  /**
   * <p>The status of the resource.</p>
   * @public
   */
  Status: WafS3DeliveryStatus | undefined;

  /**
   * <p>The percentage of requests to log.</p>
   * @public
   */
  SamplingRate?: number | undefined;

  /**
   * <p>The scope that the setting applies to.</p>
   * @public
   */
  Scope?: WafLogScope | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Amazon S3 bucket. If you specify a different bucket while S3 delivery is enabled, delivery moves to that bucket. Logs written during the move may be lost.</p>
   * @public
   */
  BucketArn?: string | undefined;
}

/**
 * <p>The AWS WAF log delivery settings to apply to an environment.</p>
 * @public
 */
export interface WafLogConfigRequest {
  /**
   * <p>The Amazon CloudWatch Logs delivery settings.</p>
   * @public
   */
  CloudWatchLogsConfig?: WafCloudWatchLogsDeliveryConfigRequest | undefined;

  /**
   * <p>The Amazon S3 delivery settings.</p>
   * @public
   */
  S3Config?: WafS3DeliveryConfigRequest | undefined;
}

/**
 * <p>The web hosting settings to update for an environment.</p>
 * @public
 */
export interface EnvironmentUpdateWebConfigRequest {
  /**
   * <p>The access log delivery settings.</p>
   * @public
   */
  AccessLogConfig?: AccessLogConfigRequest | undefined;

  /**
   * <p>The alias routing settings for the environment.</p>
   * @public
   */
  EnvironmentAliasConfig?: EnvironmentAliasConfig | undefined;

  /**
   * <p>The version skew protection settings.</p>
   * @public
   */
  SkewProtectionConfig?: SkewProtectionConfig | undefined;
}

/**
 * @public
 */
export interface UpdateEnvironmentRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role for the environment.</p>
   * @public
   */
  EnvironmentRoleArn?: string | undefined;

  /**
   * <p>The permission mode for the environment's IAM role.</p>
   * @public
   */
  EnvironmentRolePermissionMode?: EnvironmentRolePermissionMode | undefined;

  /**
   * <p>The source configuration for the environment.</p>
   * @public
   */
  SourceConfig?: EnvironmentUpdateSourceConfigRequest | undefined;

  /**
   * <p>A list of the environment's AWS WAF log configurations.</p>
   * @public
   */
  WafLogConfigs?: WafLogConfigRequest[] | undefined;

  /**
   * <p>The gradual rollout settings.</p>
   * @public
   */
  GradualRolloutConfig?: GradualRolloutConfig | undefined;

  /**
   * <p>The web hosting settings for the environment.</p>
   * @public
   */
  Web?: EnvironmentUpdateWebConfigRequest | undefined;

  /**
   * <p>The backend settings for the environment. You can specify Auth and Database only when the app has a backend. An app without a backend can specify this only to turn off backend log delivery. If you omit a member, that setting is unchanged.</p>
   * @public
   */
  Backend?: EnvironmentUpdateBackendRequest | undefined;

  /**
   * <p>The VPC network configuration for the environment.</p>
   * @public
   */
  NetworkConfig?: EnvironmentUpdateNetworkConfigRequest | undefined;
}

/**
 * @public
 */
export interface UpdateEnvironmentResponse {}

/**
 * @public
 */
export interface GetAppRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;
}

/**
 * <p>The usage across all of a backend's branch databases, including branches that were deleted.</p>
 * @public
 */
export interface BackendDatabaseUsage {
  /**
   * <p>The time at which any of the backend's databases was last used, either by a new connection or by load on an existing connection. An open idle connection doesn't count as use. The value lags by a few minutes and is in ISO-8601 format. Absent when it isn't reported.</p>
   * @public
   */
  LastUsedAt?: Date | undefined;

  /**
   * <p>The backend capacity unit hours (BCU-hours) that the backend's databases used in the current calendar month (UTC), across all branches. The value is 0 when the databases used none this month, resets to 0 at 00:00 UTC on the first day of each month, and lags actual use by about one hour. Only the Basic plan has a per-backend allowance that this value is compared with.</p>
   * @public
   */
  MonthlyBackendCapacityUnitHours?: number | undefined;
}

/**
 * <p>The backend settings for an app, with defaults applied.</p>
 * @public
 */
export interface AppBackend {
  /**
   * <p>The directory that contains the migration files, relative to the root of the source.</p>
   * @public
   */
  MigrationsDirectory?: string | undefined;

  /**
   * <p>The status of the app's backend. The backend is created asynchronously, so wait until the status is READY before you deploy. Absent when the status can't be read. An absent status doesn't indicate a failure.</p>
   * @public
   */
  Status?: BackendStatus | undefined;

  /**
   * <p>The usage of the backend's databases. Absent when the usage can't be read.</p>
   * @public
   */
  DatabaseUsage?: BackendDatabaseUsage | undefined;
}

/**
 * <p>The GitHub source repository settings for a Gen 3 app.</p>
 * @public
 */
export interface AppGitHubSource {
  /**
   * <p>The URL of the source repository.</p>
   * @public
   */
  RepositoryUrl: string | undefined;
}

/**
 * <p>The GitLab source repository settings for a Gen 3 app.</p>
 * @public
 */
export interface AppGitLabSource {
  /**
   * <p>The URL of the source repository.</p>
   * @public
   */
  RepositoryUrl: string | undefined;

  /**
   * <p>The owner of the repository in the Git provider.</p>
   * @public
   */
  Owner: string | undefined;
}

/**
 * <p>The source repository configuration for a Gen 3 app.</p>
 * @public
 */
export type AppSourceConfig =
  | AppSourceConfig.GitHubSourceMember
  | AppSourceConfig.GitLabSourceMember
  | AppSourceConfig.$UnknownMember;

/**
 * @public
 */
export namespace AppSourceConfig {
  /**
   * <p>The GitHub source repository settings.</p>
   * @public
   */
  export interface GitHubSourceMember {
    GitHubSource: AppGitHubSource;
    GitLabSource?: never;
    $unknown?: never;
  }

  /**
   * <p>The GitLab source repository settings.</p>
   * @public
   */
  export interface GitLabSourceMember {
    GitHubSource?: never;
    GitLabSource: AppGitLabSource;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    GitHubSource?: never;
    GitLabSource?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    GitHubSource: (value: AppGitHubSource) => T;
    GitLabSource: (value: AppGitLabSource) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>The AWS WAF web ACL association settings for a Gen 3 app.</p>
 * @public
 */
export interface WafConfig {
  /**
   * <p>The Amazon Resource Name (ARN) of the AWS WAF web ACL.</p>
   * @public
   */
  WebAclArn?: string | undefined;

  /**
   * <p>The status of the AWS WAF web ACL association.</p>
   * @public
   */
  WafStatus?: WafStatus | undefined;

  /**
   * <p>A human-readable explanation of the status. Present when WafStatus is ASSOCIATION_FAILED or DISASSOCIATION_FAILED.</p>
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * <p>A code that identifies the reason for the status. Present when WafStatus is ASSOCIATION_FAILED or DISASSOCIATION_FAILED.</p>
   * @public
   */
  StatusReasonCode?: WafStatusReasonCode | undefined;
}

/**
 * <p>The build settings for a Gen 3 app.</p>
 * @public
 */
export interface AppBuildConfig {
  /**
   * <p>The command that installs dependencies during the build.</p>
   * @public
   */
  InstallCommand: string | undefined;

  /**
   * <p>The command that builds the application.</p>
   * @public
   */
  BuildCommand: string | undefined;

  /**
   * <p>The directory in the repository that contains the application source.</p>
   * @public
   */
  RootDirectory?: string | undefined;

  /**
   * <p>The directory that contains the build output to deploy.</p>
   * @public
   */
  OutputDirectory: string | undefined;
}

/**
 * <p>The web hosting settings for a Gen 3 app.</p>
 * @public
 */
export interface AppWebConfig {
  /**
   * <p>The build settings.</p>
   * @public
   */
  BuildConfig: AppBuildConfig | undefined;
}

/**
 * @public
 */
export interface GetAppResponse {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the app.</p>
   * @public
   */
  AppArn: string | undefined;

  /**
   * <p>The source configuration for the app.</p>
   * @public
   */
  SourceConfig?: AppSourceConfig | undefined;

  /**
   * <p>The web hosting settings for the app.</p>
   * @public
   */
  Web?: AppWebConfig | undefined;

  /**
   * <p>The backend settings for the app. Present only when the app has a backend.</p>
   * @public
   */
  Backend?: AppBackend | undefined;

  /**
   * <p>A list of the app's AWS WAF configurations. Omitted when the app has no web ACL association.</p>
   * @public
   */
  WafConfigs?: WafConfig[] | undefined;

  /**
   * <p>The time at which the app was created. The value is in ISO-8601 format.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The time at which the app was last updated. The value is in ISO-8601 format.</p>
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListAppsRequest {
  /**
   * <p>The maximum number of results to return in a single response.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Summary information for a Gen 3 app.</p>
 * @public
 */
export interface AppSummary {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the app.</p>
   * @public
   */
  AppArn: string | undefined;

  /**
   * <p>The source configuration for the app.</p>
   * @public
   */
  SourceConfig?: AppSourceConfig | undefined;

  /**
   * <p>The time at which the app was created. The value is in ISO-8601 format.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The time at which the app was last updated. The value is in ISO-8601 format.</p>
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListAppsResponse {
  /**
   * <p>The Gen 3 apps.</p>
   * @public
   */
  Apps: AppSummary[] | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDeploymentsForAppRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The maximum number of results to return in a single response.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDeploymentsForAppResponse {
  /**
   * <p>The deployments.</p>
   * @public
   */
  Deployments: DeploymentSummary[] | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ResumeBackendRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;
}

/**
 * @public
 */
export interface ResumeBackendResponse {
  /**
   * <p>The status of the backend after the request. The status is RESUMING, or PAUSING if a pause is still in progress. In that case, the resume starts after the pause finishes.</p>
   * @public
   */
  Status: BackendStatus | undefined;
}

/**
 * <p>The GitHub source repository settings to update for a Gen 3 app.</p>
 * @public
 */
export interface AppUpdateGitHubSourceRequest {
  /**
   * <p>The URL of the source repository.</p>
   * @public
   */
  RepositoryUrl: string | undefined;
}

/**
 * <p>The GitLab source repository settings to update for a Gen 3 app.</p>
 * @public
 */
export interface AppUpdateGitLabSourceRequest {
  /**
   * <p>The URL of the source repository.</p>
   * @public
   */
  RepositoryUrl: string | undefined;

  /**
   * <p>The owner of the repository in the Git provider.</p>
   * @public
   */
  Owner: string | undefined;
}

/**
 * <p>The source repository configuration to update for a Gen 3 app.</p>
 * @public
 */
export type AppUpdateSourceConfigRequest =
  | AppUpdateSourceConfigRequest.GitHubSourceMember
  | AppUpdateSourceConfigRequest.GitLabSourceMember
  | AppUpdateSourceConfigRequest.NoSourceMember
  | AppUpdateSourceConfigRequest.$UnknownMember;

/**
 * @public
 */
export namespace AppUpdateSourceConfigRequest {
  /**
   * <p>The GitHub source repository settings.</p>
   * @public
   */
  export interface GitHubSourceMember {
    GitHubSource: AppUpdateGitHubSourceRequest;
    GitLabSource?: never;
    NoSource?: never;
    $unknown?: never;
  }

  /**
   * <p>The GitLab source repository settings.</p>
   * @public
   */
  export interface GitLabSourceMember {
    GitHubSource?: never;
    GitLabSource: AppUpdateGitLabSourceRequest;
    NoSource?: never;
    $unknown?: never;
  }

  /**
   * <p>Removes the configured source repository.</p>
   * @public
   */
  export interface NoSourceMember {
    GitHubSource?: never;
    GitLabSource?: never;
    NoSource: NoSource;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    GitHubSource?: never;
    GitLabSource?: never;
    NoSource?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    GitHubSource: (value: AppUpdateGitHubSourceRequest) => T;
    GitLabSource: (value: AppUpdateGitLabSourceRequest) => T;
    NoSource: (value: NoSource) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>The build settings to update for a Gen 3 app.</p>
 * @public
 */
export interface AppUpdateBuildConfigRequest {
  /**
   * <p>The command that installs dependencies during the build.</p>
   * @public
   */
  InstallCommand?: string | undefined;

  /**
   * <p>The command that builds the application.</p>
   * @public
   */
  BuildCommand?: string | undefined;

  /**
   * <p>The directory in the repository that contains the application source.</p>
   * @public
   */
  RootDirectory?: string | undefined;

  /**
   * <p>The directory that contains the build output to deploy.</p>
   * @public
   */
  OutputDirectory?: string | undefined;
}

/**
 * <p>The web hosting settings to update for a Gen 3 app.</p>
 * @public
 */
export interface AppUpdateWebConfigRequest {
  /**
   * <p>The build settings.</p>
   * @public
   */
  BuildConfig?: AppUpdateBuildConfigRequest | undefined;
}

/**
 * @public
 */
export interface UpdateAppRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The source configuration for the app.</p>
   * @public
   */
  SourceConfig?: AppUpdateSourceConfigRequest | undefined;

  /**
   * <p>The web hosting settings for the app.</p>
   * @public
   */
  Web?: AppUpdateWebConfigRequest | undefined;

  /**
   * <p>The backend settings for the app. Specify this to add a backend to an app that doesn't have one. For an app that already has a backend, you can change only the migrations directory. Omit this to leave the backend unchanged.</p>
   * @public
   */
  Backend?: AppBackendRequest | undefined;
}

/**
 * @public
 */
export interface UpdateAppResponse {}

/**
 * <p>An app whose usage of a per-app limit exceeds the target plan's limit.</p>
 * @public
 */
export interface AppLimit {
  /**
   * <p>The Amazon Resource Name (ARN) of the app.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The AWS Region of the app.</p>
   * @public
   */
  Region: string | undefined;

  /**
   * <p>The app's current usage.</p>
   * @public
   */
  Current: number | undefined;

  /**
   * <p>The target plan's limit for each app.</p>
   * @public
   */
  TargetLimit: number | undefined;
}

/**
 * <p>The configuration for an Amazon Bedrock integration resource.</p>
 * @public
 */
export interface BedrockConfiguration {
  /**
   * <p>The AWS Region of the resource.</p>
   * @public
   */
  RegionName: string | undefined;

  /**
   * <p>The ID of the Amazon Bedrock model.</p>
   * @public
   */
  ModelId?: string | undefined;
}

/**
 * <p>Summary information for an environment that uses a network connector.</p>
 * @public
 */
export interface ConnectorReferenceSummary {
  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the environment.</p>
   * @public
   */
  EnvironmentArn: string | undefined;

  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the app.</p>
   * @public
   */
  AppArn: string | undefined;

  /**
   * <p>The connection types used by the environment.</p>
   * @public
   */
  ConnectionTypes: ConnectionType[] | undefined;
}

/**
 * <p>An environment variable to set for an integration.</p>
 * @public
 */
export interface IntegrationEnvironmentVariableInput {
  /**
   * <p>The key of the environment variable.</p>
   * @public
   */
  Key: string | undefined;

  /**
   * <p>An alternate key to expose the environment variable under in your environment.</p>
   * @public
   */
  KeyOverride?: string | undefined;

  /**
   * <p>The value of the environment variable.</p>
   * @public
   */
  Value?: string | undefined;

  /**
   * <p>The type of the environment variable.</p>
   * @public
   */
  Type?: EnvironmentVariableType | undefined;
}

/**
 * <p>The configuration for a custom integration resource that you bring to the integration.</p>
 * @public
 */
export interface CustomConfiguration {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource.</p>
   * @public
   */
  ResourceArn?: string | undefined;
}

/**
 * <p>The configuration for an Amazon Aurora DSQL integration resource.</p>
 * @public
 */
export interface DsqlConfiguration {
  /**
   * <p>The Amazon Resource Name (ARN) of the Amazon Aurora DSQL cluster.</p>
   * @public
   */
  ClusterArn: string | undefined;

  /**
   * <p>The database user to connect as.</p>
   * @public
   */
  DatabaseUser: string | undefined;
}

/**
 * <p>The configuration for an Amazon S3 integration resource.</p>
 * @public
 */
export interface S3Configuration {
  /**
   * <p>The Amazon Resource Name (ARN) of the Amazon S3 bucket.</p>
   * @public
   */
  BucketArn: string | undefined;
}

/**
 * <p>The resource configuration for an integration.</p>
 * @public
 */
export type ResourceConfiguration =
  | ResourceConfiguration.BedrockMember
  | ResourceConfiguration.CustomMember
  | ResourceConfiguration.DsqlMember
  | ResourceConfiguration.S3Member
  | ResourceConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace ResourceConfiguration {
  /**
   * <p>The Amazon S3 integration resource configuration.</p>
   * @public
   */
  export interface S3Member {
    S3: S3Configuration;
    Dsql?: never;
    Bedrock?: never;
    Custom?: never;
    $unknown?: never;
  }

  /**
   * <p>The Amazon Aurora DSQL integration resource configuration.</p>
   * @public
   */
  export interface DsqlMember {
    S3?: never;
    Dsql: DsqlConfiguration;
    Bedrock?: never;
    Custom?: never;
    $unknown?: never;
  }

  /**
   * <p>The Amazon Bedrock integration resource configuration.</p>
   * @public
   */
  export interface BedrockMember {
    S3?: never;
    Dsql?: never;
    Bedrock: BedrockConfiguration;
    Custom?: never;
    $unknown?: never;
  }

  /**
   * <p>The custom integration resource configuration.</p>
   * @public
   */
  export interface CustomMember {
    S3?: never;
    Dsql?: never;
    Bedrock?: never;
    Custom: CustomConfiguration;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    S3?: never;
    Dsql?: never;
    Bedrock?: never;
    Custom?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    S3: (value: S3Configuration) => T;
    Dsql: (value: DsqlConfiguration) => T;
    Bedrock: (value: BedrockConfiguration) => T;
    Custom: (value: CustomConfiguration) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateIntegrationConfigurationRequest {
  /**
   * <p>The name of the integration.</p>
   * @public
   */
  IntegrationName: string | undefined;

  /**
   * <p>The ID of the integration type.</p>
   * @public
   */
  IntegrationTypeId: string | undefined;

  /**
   * <p>The resource configuration for the integration.</p>
   * @public
   */
  ResourceConfiguration?: ResourceConfiguration | undefined;

  /**
   * <p>The tags to apply to the resource.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>The environment variables.</p>
   * @public
   */
  EnvironmentVariables?: IntegrationEnvironmentVariableInput[] | undefined;
}

/**
 * @public
 */
export interface CreateIntegrationConfigurationResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the integration configuration.</p>
   * @public
   */
  IntegrationArn: string | undefined;
}

/**
 * @public
 */
export interface CreateIntegrationConnectionRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the integration configuration to connect.</p>
   * @public
   */
  IntegrationArn: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the environment to connect the integration to.</p>
   * @public
   */
  EnvironmentArn: string | undefined;
}

/**
 * @public
 */
export interface CreateIntegrationConnectionResponse {
  /**
   * <p>The ID of the integration connection.</p>
   * @public
   */
  ConnectionId: string | undefined;

  /**
   * <p>The name of the integration.</p>
   * @public
   */
  IntegrationName: string | undefined;
}

/**
 * @public
 */
export interface CreateNetworkConnectorRequest {
  /**
   * <p>The name of the network connector.</p>
   * @public
   */
  NetworkConnectorName: string | undefined;

  /**
   * <p>The IDs of the subnets for the network connector. The network connector uses the virtual private cloud (VPC) that the subnets belong to.</p>
   * @public
   */
  SubnetIds: string[] | undefined;

  /**
   * <p>The IDs of the security groups for the network connector.</p>
   * @public
   */
  SecurityGroupIds: string[] | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role for the network connector.</p>
   * @public
   */
  NetworkConnectorRoleArn: string | undefined;

  /**
   * <p>The tags to apply to the resource.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateNetworkConnectorResponse {
  /**
   * <p>The status of the network connector.</p>
   * @public
   */
  Status: NetworkConnectorStatus | undefined;
}

/**
 * <p>The .zip file upload information to use for a source upload.</p>
 * @public
 */
export interface ZipUploadRequest {
  /**
   * <p>The digest of the uploaded .zip file.</p>
   * @public
   */
  Digest: string | undefined;
}

/**
 * @public
 */
export interface CreateSourceUploadRequest {
  /**
   * <p>The .zip file to upload as the source.</p>
   * @public
   */
  ZipUpload: ZipUploadRequest | undefined;
}

/**
 * <p>The .zip file upload information for a source upload.</p>
 * @public
 */
export interface ZipUpload {
  /**
   * <p>The digest of the uploaded .zip file.</p>
   * @public
   */
  Digest: string | undefined;

  /**
   * <p>The presigned URL to upload the .zip file to.</p>
   * @public
   */
  UploadUrl: string | undefined;

  /**
   * <p>The time at which the URL expires. The value is in ISO-8601 format.</p>
   * @public
   */
  UrlExpiresAt: Date | undefined;
}

/**
 * @public
 */
export interface CreateSourceUploadResponse {
  /**
   * <p>The ID of the source upload.</p>
   * @public
   */
  SourceUploadId: string | undefined;

  /**
   * <p>The upload details, including the presigned URL for uploading the .zip file.</p>
   * @public
   */
  ZipUpload: ZipUpload | undefined;

  /**
   * <p>The time at which the upload expires. The value is in ISO-8601 format.</p>
   * @public
   */
  UploadExpiresAt: Date | undefined;
}

/**
 * @public
 */
export interface DeleteGitConnectionRequest {
  /**
   * <p>The Git provider.</p>
   * @public
   */
  Provider: GitProvider | undefined;

  /**
   * <p>The account that the Git connection is for. The value depends on the provider:</p> <ul> <li> <p>For GitHub, specify the user or organization name.</p> </li> <li> <p>For GitLab, specify the user name.</p> </li> </ul> <p>To get this value, call ListGitConnections.</p>
   * @public
   */
  Owner: string | undefined;
}

/**
 * @public
 */
export interface DeleteIdentityProviderConfigRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;
}

/**
 * @public
 */
export interface DeleteIdentityProviderConfigResponse {}

/**
 * @public
 */
export interface DeleteIntegrationConfigurationRequest {
  /**
   * <p>The name of the integration.</p>
   * @public
   */
  IntegrationName: string | undefined;
}

/**
 * @public
 */
export interface DeleteIntegrationConfigurationResponse {}

/**
 * @public
 */
export interface DeleteIntegrationConnectionRequest {
  /**
   * <p>The ID of the integration connection.</p>
   * @public
   */
  ConnectionId: string | undefined;
}

/**
 * @public
 */
export interface DeleteIntegrationConnectionResponse {}

/**
 * @public
 */
export interface DeleteNetworkConnectorRequest {
  /**
   * <p>The name of the network connector.</p>
   * @public
   */
  NetworkConnectorName: string | undefined;
}

/**
 * @public
 */
export interface DeleteNetworkConnectorResponse {
  /**
   * <p>The status of the network connector.</p>
   * @public
   */
  Status: NetworkConnectorStatus | undefined;
}

/**
 * @public
 */
export interface DeleteSourceUploadRequest {
  /**
   * <p>The ID of the source upload.</p>
   * @public
   */
  SourceUploadId: string | undefined;
}

/**
 * @public
 */
export interface DisableAccessControlRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;
}

/**
 * @public
 */
export interface DisableAccessControlResponse {}

/**
 * <p>Summary information for a domain association, including the app it belongs to.</p>
 * @public
 */
export interface DomainAssociationAccountSummary {
  /**
   * <p>The fully qualified domain name.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The status of the domain association.</p>
   * @public
   */
  DomainStatus: DomainAssociationStatus | undefined;

  /**
   * <p>The routing configuration for the domain.</p>
   * @public
   */
  Routing: Routing | undefined;
}

/**
 * @public
 */
export interface EnableAccessControlRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The scope that the access control configuration applies to.</p>
   * @public
   */
  Scope?: AccessControlScope | undefined;

  /**
   * <p>The rule that determines which users are granted access.</p>
   * @public
   */
  Rule?: AccessControlRule | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface EnableAccessControlResponse {
  /**
   * <p>The status of the access control configuration.</p>
   * @public
   */
  Status: AccessControlStatus | undefined;

  /**
   * <p>The reason for the status.</p>
   * @public
   */
  StatusReason?: string | undefined;
}

/**
 * <p>A file in a repository.</p>
 * @public
 */
export interface FileReference {
  /**
   * <p>The path from the root of the repository, for example src/app/index.ts.</p>
   * @public
   */
  AbsolutePath: string | undefined;

  /**
   * <p>The name relative to the folder that was listed, for example index.ts.</p>
   * @public
   */
  RelativePath: string | undefined;
}

/**
 * <p>A folder in a repository.</p>
 * @public
 */
export interface FolderReference {
  /**
   * <p>The path from the root of the repository, for example src/app.</p>
   * @public
   */
  AbsolutePath: string | undefined;

  /**
   * <p>The name relative to the folder that was listed, for example app.</p>
   * @public
   */
  RelativePath: string | undefined;
}

/**
 * @public
 */
export interface GetAccessControlRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;
}

/**
 * @public
 */
export interface GetAccessControlResponse {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The type of identity provider.</p>
   * @public
   */
  ProviderType?: ProviderType | undefined;

  /**
   * <p>The scope that the access control configuration applies to.</p>
   * @public
   */
  Scope?: AccessControlScope | undefined;

  /**
   * <p>The rule that determines which users are granted access.</p>
   * @public
   */
  Rule?: AccessControlRule | undefined;

  /**
   * <p>The status of the access control configuration.</p>
   * @public
   */
  Status: AccessControlStatus | undefined;

  /**
   * <p>The reason for the status.</p>
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * <p>The time at which access control was enabled for the environment.</p>
   * @public
   */
  EnabledAt?: Date | undefined;

  /**
   * <p>The time at which the access control configuration was last updated. The value is in ISO-8601 format.</p>
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetApiKeyRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the branch that the API key belongs to.</p>
   * @public
   */
  BranchArn: string | undefined;

  /**
   * <p>The ID of the API key to return.</p>
   * @public
   */
  ApiKeyId: string | undefined;
}

/**
 * @public
 */
export interface GetApiKeyResponse {
  /**
   * <p>The value of the API key. The key value is a credential. Store it securely and don't log it.</p>
   * @public
   */
  ApiKey: string | undefined;

  /**
   * <p>The ID of the API key. Use the ID to identify the key when you list or revoke keys.</p>
   * @public
   */
  ApiKeyId: string | undefined;

  /**
   * <p>The time at which the API key was created. The value is in ISO-8601 format.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The status of the API key.</p>
   * @public
   */
  Status: ApiKeyStatus | undefined;

  /**
   * <p>The time at which the API key was last updated. The value is in ISO-8601 format. For a key that was never updated, this is the same as the creation time.</p>
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface GetEnvironmentsForNetworkConnectorRequest {
  /**
   * <p>The name of the network connector.</p>
   * @public
   */
  NetworkConnectorName: string | undefined;

  /**
   * <p>The maximum number of results to return in a single response.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetEnvironmentsForNetworkConnectorResponse {
  /**
   * <p>The environments that use the network connector.</p>
   * @public
   */
  ConnectorReferences: ConnectorReferenceSummary[] | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetFileRequest {
  /**
   * <p>The Git provider.</p>
   * @public
   */
  Provider: GitProvider | undefined;

  /**
   * <p>The account that the Git connection is for. The value depends on the provider:</p> <ul> <li> <p>For GitHub, specify the user or organization name.</p> </li> <li> <p>For GitLab, specify the user name.</p> </li> </ul> <p>To get this value, call ListGitConnections.</p>
   * @public
   */
  Owner: string | undefined;

  /**
   * <p>The name of the repository, which is the last segment of RepositoryPath.</p>
   * @public
   */
  RepositoryName?: string | undefined;

  /**
   * <p>The full path of the repository in the Git provider, for example my-org/my-app. GitLab paths can include subgroups, for example my-group/subgroup/my-app. To get this value, call ListRepositories.</p>
   * @public
   */
  RepositoryPath: string | undefined;

  /**
   * <p>The path of the file, relative to the root of the repository, for example package.json.</p>
   * @public
   */
  FilePath: string | undefined;

  /**
   * <p>The name of the branch to read from.</p>
   * @public
   */
  Branch: string | undefined;
}

/**
 * @public
 */
export interface GetFileResponse {
  /**
   * <p>The path of the file that was returned.</p>
   * @public
   */
  FilePath: string | undefined;

  /**
   * <p>The contents of the file.</p>
   * @public
   */
  Content: Uint8Array | undefined;

  /**
   * <p>The Git object ID (blob SHA) of the file's contents. It changes whenever the file's contents change.</p>
   * @public
   */
  Sha: string | undefined;

  /**
   * <p>The size of the file, in bytes.</p>
   * @public
   */
  Size: number | undefined;
}

/**
 * @public
 */
export interface GetFolderRequest {
  /**
   * <p>The Git provider.</p>
   * @public
   */
  Provider: GitProvider | undefined;

  /**
   * <p>The account that the Git connection is for. The value depends on the provider:</p> <ul> <li> <p>For GitHub, specify the user or organization name.</p> </li> <li> <p>For GitLab, specify the user name.</p> </li> </ul> <p>To get this value, call ListGitConnections.</p>
   * @public
   */
  Owner: string | undefined;

  /**
   * <p>The name of the repository, which is the last segment of RepositoryPath.</p>
   * @public
   */
  RepositoryName?: string | undefined;

  /**
   * <p>The full path of the repository in the Git provider, for example my-org/my-app. GitLab paths can include subgroups, for example my-group/subgroup/my-app. To get this value, call ListRepositories.</p>
   * @public
   */
  RepositoryPath: string | undefined;

  /**
   * <p>The path of the folder, relative to the root of the repository, for example src/app. To list the root of the repository, use /.</p>
   * @public
   */
  FolderPath: string | undefined;

  /**
   * <p>The name of the branch to read from.</p>
   * @public
   */
  Branch: string | undefined;
}

/**
 * @public
 */
export interface GetFolderResponse {
  /**
   * <p>The path of the folder that was listed.</p>
   * @public
   */
  FolderPath: string | undefined;

  /**
   * <p>The folders directly inside the folder.</p>
   * @public
   */
  SubFolders: FolderReference[] | undefined;

  /**
   * <p>The files directly inside the folder.</p>
   * @public
   */
  Files: FileReference[] | undefined;
}

/**
 * @public
 */
export interface GetIdentityProviderConfigRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;
}

/**
 * <p>The IAM Identity Center settings for an identity provider.</p>
 * @public
 */
export interface IamIdentityCenterConfig {
  /**
   * <p>The Amazon Resource Name (ARN) of the IAM Identity Center instance.</p>
   * @public
   */
  InstanceArn?: string | undefined;

  /**
   * <p>The ID of the IAM Identity Center group that is granted access.</p>
   * @public
   */
  GroupId?: string | undefined;
}

/**
 * <p>The OpenID Connect (OIDC) settings for an identity provider.</p>
 * @public
 */
export interface OidcConfigOutput {
  /**
   * <p>The issuer URL for the OpenID Connect (OIDC) provider.</p>
   * @public
   */
  IssuerUrl?: string | undefined;

  /**
   * <p>The client ID for the identity provider.</p>
   * @public
   */
  ClientId?: string | undefined;

  /**
   * <p>The type of token used to authorize requests.</p>
   * @public
   */
  TokenType?: AccessControlTokenType | undefined;

  /**
   * <p>The validations applied to tokens.</p>
   * @public
   */
  TokenValidations?: string[] | undefined;

  /**
   * <p>The authorization endpoint of the OpenID Connect (OIDC) provider.</p>
   * @public
   */
  AuthorizationEndpoint?: string | undefined;

  /**
   * <p>The token endpoint of the OpenID Connect (OIDC) provider.</p>
   * @public
   */
  TokenEndpoint?: string | undefined;

  /**
   * <p>The OAuth grant type used to obtain tokens.</p>
   * @public
   */
  GrantType?: AccessControlGrantType | undefined;

  /**
   * <p>The strategy used to obtain refresh tokens.</p>
   * @public
   */
  RefreshTokenStrategy?: RefreshTokenStrategy | undefined;

  /**
   * <p>Additional parameters to include in the authorization request.</p>
   * @public
   */
  AuthorizeRequestParams?: Record<string, string> | undefined;

  /**
   * <p>Additional parameters to include in the token request.</p>
   * @public
   */
  TokenRequestParams?: Record<string, string> | undefined;
}

/**
 * <p>The identity provider configuration for a Gen 3 app.</p>
 * @public
 */
export type IdentityProviderConfig =
  | IdentityProviderConfig.IamIdentityCenterMember
  | IdentityProviderConfig.OidcMember
  | IdentityProviderConfig.$UnknownMember;

/**
 * @public
 */
export namespace IdentityProviderConfig {
  /**
   * <p>The OpenID Connect (OIDC) settings.</p>
   * @public
   */
  export interface OidcMember {
    Oidc: OidcConfigOutput;
    IamIdentityCenter?: never;
    $unknown?: never;
  }

  /**
   * <p>The IAM Identity Center settings.</p>
   * @public
   */
  export interface IamIdentityCenterMember {
    Oidc?: never;
    IamIdentityCenter: IamIdentityCenterConfig;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    Oidc?: never;
    IamIdentityCenter?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    Oidc: (value: OidcConfigOutput) => T;
    IamIdentityCenter: (value: IamIdentityCenterConfig) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface GetIdentityProviderConfigResponse {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the identity provider.</p>
   * @public
   */
  IdentityProviderName: string | undefined;

  /**
   * <p>The identity provider configuration.</p>
   * @public
   */
  IdentityProviderConfig: IdentityProviderConfig | undefined;

  /**
   * <p>The status of the identity provider configuration.</p>
   * @public
   */
  Status: IdentityProviderStatus | undefined;

  /**
   * <p>The reason for the status.</p>
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * <p>The time at which the identity provider configuration was created. The value is in ISO-8601 format.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The time at which the identity provider configuration was last updated. The value is in ISO-8601 format.</p>
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface GetIntegrationConfigurationRequest {
  /**
   * <p>The name of the integration.</p>
   * @public
   */
  IntegrationName: string | undefined;
}

/**
 * <p>An environment variable provided by an integration.</p>
 * @public
 */
export interface IntegrationEnvironmentVariable {
  /**
   * <p>The key of the environment variable.</p>
   * @public
   */
  Key: string | undefined;

  /**
   * <p>An alternate key to expose the environment variable under in your environment.</p>
   * @public
   */
  KeyOverride?: string | undefined;

  /**
   * <p>The value of the environment variable. Omitted for secrets.</p>
   * @public
   */
  Value?: string | undefined;

  /**
   * <p>The type of the environment variable.</p>
   * @public
   */
  Type?: EnvironmentVariableType | undefined;
}

/**
 * @public
 */
export interface GetIntegrationConfigurationResponse {
  /**
   * <p>The name of the integration.</p>
   * @public
   */
  IntegrationName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the integration.</p>
   * @public
   */
  IntegrationArn: string | undefined;

  /**
   * <p>The ID of the integration type.</p>
   * @public
   */
  IntegrationTypeId: string | undefined;

  /**
   * <p>The resource configuration for the integration.</p>
   * @public
   */
  ResourceConfiguration?: ResourceConfiguration | undefined;

  /**
   * <p>The time at which the integration configuration was created. The value is in ISO-8601 format.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The time at which the integration configuration was last updated. The value is in ISO-8601 format.</p>
   * @public
   */
  UpdatedAt?: Date | undefined;

  /**
   * <p>The environment variables.</p>
   * @public
   */
  EnvironmentVariables: IntegrationEnvironmentVariable[] | undefined;
}

/**
 * @public
 */
export interface GetIntegrationConnectionRequest {
  /**
   * <p>The ID of the integration connection.</p>
   * @public
   */
  ConnectionId: string | undefined;
}

/**
 * @public
 */
export interface GetIntegrationConnectionResponse {
  /**
   * <p>The ID of the integration connection.</p>
   * @public
   */
  ConnectionId: string | undefined;

  /**
   * <p>The name of the integration.</p>
   * @public
   */
  IntegrationName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the integration.</p>
   * @public
   */
  IntegrationArn: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the environment.</p>
   * @public
   */
  EnvironmentArn: string | undefined;

  /**
   * <p>The time at which the integration connection was created. The value is in ISO-8601 format.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The time at which the integration connection was last updated. The value is in ISO-8601 format.</p>
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetNetworkConnectorRequest {
  /**
   * <p>The name of the network connector.</p>
   * @public
   */
  NetworkConnectorName: string | undefined;
}

/**
 * @public
 */
export interface GetNetworkConnectorResponse {
  /**
   * <p>The name of the network connector.</p>
   * @public
   */
  NetworkConnectorName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the network connector.</p>
   * @public
   */
  NetworkConnectorArn: string | undefined;

  /**
   * <p>The IDs of the subnets.</p>
   * @public
   */
  SubnetIds: string[] | undefined;

  /**
   * <p>The IDs of the security groups.</p>
   * @public
   */
  SecurityGroupIds: string[] | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role for the network connector.</p>
   * @public
   */
  NetworkConnectorRoleArn: string | undefined;

  /**
   * <p>The status of the network connector.</p>
   * @public
   */
  Status: NetworkConnectorStatus | undefined;

  /**
   * <p>The reason for the status.</p>
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * <p>The time at which the network connector was created. The value is in ISO-8601 format.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The time at which the network connector was last updated. The value is in ISO-8601 format.</p>
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetRestoreWindowRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the production branch of the Production environment. Other branches can't be restored.</p>
   * @public
   */
  BranchArn: string | undefined;
}

/**
 * @public
 */
export interface GetRestoreWindowResponse {
  /**
   * <p>The earliest time that you can restore the production branch to. Absent when no restore window is available yet.</p>
   * @public
   */
  EarliestRestorableTime?: Date | undefined;

  /**
   * <p>The latest time that you can restore the production branch to. Absent when no restore window is available yet.</p>
   * @public
   */
  LatestRestorableTime?: Date | undefined;
}

/**
 * @public
 */
export interface GetSourceUploadRequest {
  /**
   * <p>The ID of the source upload.</p>
   * @public
   */
  SourceUploadId: string | undefined;
}

/**
 * @public
 */
export interface GetSourceUploadResponse {
  /**
   * <p>The ID of the source upload.</p>
   * @public
   */
  SourceUploadId: string | undefined;

  /**
   * <p>The .zip file upload information.</p>
   * @public
   */
  ZipUpload: ZipUpload | undefined;

  /**
   * <p>The time at which the source upload was created. The value is in ISO-8601 format.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The time at which the upload expires. The value is in ISO-8601 format.</p>
   * @public
   */
  UploadExpiresAt: Date | undefined;

  /**
   * <p>The size of the source upload, in bytes.</p>
   * @public
   */
  SizeInBytes: number | undefined;
}

/**
 * <p>A branch of a repository.</p>
 * @public
 */
export interface GitBranchSummary {
  /**
   * <p>The name of the branch.</p>
   * @public
   */
  Name: string | undefined;
}

/**
 * <p>A Git provider account that is connected to your AWS account.</p>
 * @public
 */
export interface GitConnectionSummary {
  /**
   * <p>The Git provider.</p>
   * @public
   */
  Provider: GitProvider | undefined;

  /**
   * <p>The account that the Git connection is for. The value depends on the provider:</p> <ul> <li> <p>For GitHub, this is the user or organization name.</p> </li> <li> <p>For GitLab, this is the user name.</p> </li> </ul>
   * @public
   */
  Owner: string | undefined;
}

/**
 * <p>The OpenID Connect (OIDC) settings for an identity provider.</p>
 * @public
 */
export interface OidcConfig {
  /**
   * <p>The issuer URL for the OpenID Connect (OIDC) provider.</p>
   * @public
   */
  IssuerUrl: string | undefined;

  /**
   * <p>The client ID for the identity provider.</p>
   * @public
   */
  ClientId: string | undefined;

  /**
   * <p>The client secret for the identity provider.</p>
   * @public
   */
  ClientSecret: string | undefined;

  /**
   * <p>The type of token used to authorize requests.</p>
   * @public
   */
  TokenType?: AccessControlTokenType | undefined;

  /**
   * <p>The validations applied to tokens.</p>
   * @public
   */
  TokenValidations?: string[] | undefined;

  /**
   * <p>The authorization endpoint of the OpenID Connect (OIDC) provider.</p>
   * @public
   */
  AuthorizationEndpoint?: string | undefined;

  /**
   * <p>The token endpoint of the OpenID Connect (OIDC) provider.</p>
   * @public
   */
  TokenEndpoint?: string | undefined;

  /**
   * <p>The OAuth grant type used to obtain tokens.</p>
   * @public
   */
  GrantType?: AccessControlGrantType | undefined;

  /**
   * <p>The strategy used to obtain refresh tokens.</p>
   * @public
   */
  RefreshTokenStrategy?: RefreshTokenStrategy | undefined;

  /**
   * <p>Additional parameters to include in the authorization request.</p>
   * @public
   */
  AuthorizeRequestParams?: Record<string, string> | undefined;

  /**
   * <p>Additional parameters to include in the token request.</p>
   * @public
   */
  TokenRequestParams?: Record<string, string> | undefined;
}

/**
 * <p>The identity provider configuration to apply to a Gen 3 app.</p>
 * @public
 */
export type IdentityProviderConfigRequest =
  | IdentityProviderConfigRequest.IamIdentityCenterMember
  | IdentityProviderConfigRequest.OidcMember
  | IdentityProviderConfigRequest.$UnknownMember;

/**
 * @public
 */
export namespace IdentityProviderConfigRequest {
  /**
   * <p>The OpenID Connect (OIDC) settings.</p>
   * @public
   */
  export interface OidcMember {
    Oidc: OidcConfig;
    IamIdentityCenter?: never;
    $unknown?: never;
  }

  /**
   * <p>The IAM Identity Center settings.</p>
   * @public
   */
  export interface IamIdentityCenterMember {
    Oidc?: never;
    IamIdentityCenter: IamIdentityCenterConfig;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    Oidc?: never;
    IamIdentityCenter?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    Oidc: (value: OidcConfig) => T;
    IamIdentityCenter: (value: IamIdentityCenterConfig) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface ListIntegrationConfigurationsRequest {
  /**
   * <p>The maximum number of results to return in a single response.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Summary information for an integration configuration.</p>
 * @public
 */
export interface IntegrationConfigurationSummary {
  /**
   * <p>The name of the integration.</p>
   * @public
   */
  IntegrationName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the integration.</p>
   * @public
   */
  IntegrationArn: string | undefined;

  /**
   * <p>The ID of the integration type.</p>
   * @public
   */
  IntegrationTypeId: string | undefined;

  /**
   * <p>The resource configuration for the integration.</p>
   * @public
   */
  ResourceConfiguration?: ResourceConfiguration | undefined;

  /**
   * <p>The time at which the integration configuration was created. The value is in ISO-8601 format.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The time at which the integration configuration was last updated. The value is in ISO-8601 format.</p>
   * @public
   */
  UpdatedAt?: Date | undefined;

  /**
   * <p>The environment variables.</p>
   * @public
   */
  EnvironmentVariables: IntegrationEnvironmentVariable[] | undefined;
}

/**
 * @public
 */
export interface ListIntegrationConfigurationsResponse {
  /**
   * <p>The integration configurations.</p>
   * @public
   */
  IntegrationConfigurations: IntegrationConfigurationSummary[] | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateIntegrationConfigurationRequest {
  /**
   * <p>The name of the integration.</p>
   * @public
   */
  IntegrationName: string | undefined;

  /**
   * <p>The ID of the integration type.</p>
   * @public
   */
  IntegrationTypeId?: string | undefined;

  /**
   * <p>The resource configuration for the integration.</p>
   * @public
   */
  ResourceConfiguration?: ResourceConfiguration | undefined;

  /**
   * <p>The environment variables.</p>
   * @public
   */
  EnvironmentVariables?: IntegrationEnvironmentVariableInput[] | undefined;

  /**
   * <p>The keys of the environment variables to remove.</p>
   * @public
   */
  RemoveEnvironmentVariableKeys?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateIntegrationConfigurationResponse {}

/**
 * @public
 */
export interface ListIntegrationConnectionsRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the integration.</p>
   * @public
   */
  IntegrationArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the environment.</p>
   * @public
   */
  EnvironmentArn?: string | undefined;

  /**
   * <p>The maximum number of results to return in a single response.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Summary information for an integration connection.</p>
 * @public
 */
export interface IntegrationConnectionSummary {
  /**
   * <p>The ID of the integration connection.</p>
   * @public
   */
  ConnectionId: string | undefined;

  /**
   * <p>The name of the integration.</p>
   * @public
   */
  IntegrationName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the integration.</p>
   * @public
   */
  IntegrationArn: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the environment.</p>
   * @public
   */
  EnvironmentArn: string | undefined;

  /**
   * <p>The time at which the integration connection was created. The value is in ISO-8601 format.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The time at which the integration connection was last updated. The value is in ISO-8601 format.</p>
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListIntegrationConnectionsResponse {
  /**
   * <p>The integration connections.</p>
   * @public
   */
  IntegrationConnections: IntegrationConnectionSummary[] | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>An environment variable declared by an integration type.</p>
 * @public
 */
export interface IntegrationEnvironmentVariableDescriptor {
  /**
   * <p>The key of the environment variable.</p>
   * @public
   */
  Key: string | undefined;
}

/**
 * <p>An available integration type.</p>
 * @public
 */
export interface IntegrationType {
  /**
   * <p>The ID of the integration.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The name of the resource.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The environment variables.</p>
   * @public
   */
  EnvironmentVariables: IntegrationEnvironmentVariableDescriptor[] | undefined;
}

/**
 * @public
 */
export interface ListAccessControlsRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The maximum number of results to return in a single response.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAccessControlsResponse {
  /**
   * <p>The access control configurations.</p>
   * @public
   */
  AccessControls: AccessControlSummary[] | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListApiKeysRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the branch to list the API keys for.</p>
   * @public
   */
  BranchArn: string | undefined;

  /**
   * <p>The status to filter by. If you specify a status, the response includes only the keys that have that status. If you omit this, the response includes keys in every status.</p>
   * @public
   */
  Status?: ApiKeyStatus | undefined;

  /**
   * <p>The maximum number of results to return in a single response.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListApiKeysResponse {
  /**
   * <p>The API keys for the branch. Each item includes the key's metadata, not its value.</p>
   * @public
   */
  ApiKeys: ApiKeySummary[] | undefined;

  /**
   * <p>The pagination token to use to retrieve the next page of results. This value is null when there are no more results to return.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDomainAssociationsForAccountRequest {
  /**
   * <p>The maximum number of results to return in a single response.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDomainAssociationsForAccountResponse {
  /**
   * <p>The domain associations.</p>
   * @public
   */
  DomainAssociations: DomainAssociationAccountSummary[] | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListGitBranchesRequest {
  /**
   * <p>The Git provider.</p>
   * @public
   */
  Provider: GitProvider | undefined;

  /**
   * <p>The account that the Git connection is for. The value depends on the provider:</p> <ul> <li> <p>For GitHub, specify the user or organization name.</p> </li> <li> <p>For GitLab, specify the user name.</p> </li> </ul> <p>To get this value, call ListGitConnections.</p>
   * @public
   */
  Owner: string | undefined;

  /**
   * <p>The name of the repository, which is the last segment of RepositoryPath.</p>
   * @public
   */
  RepositoryName?: string | undefined;

  /**
   * <p>The full path of the repository in the Git provider, for example my-org/my-app. GitLab paths can include subgroups, for example my-group/subgroup/my-app. To get this value, call ListRepositories.</p>
   * @public
   */
  RepositoryPath: string | undefined;

  /**
   * <p>The maximum number of results to return in a single response.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListGitBranchesResponse {
  /**
   * <p>The branches of the repository.</p>
   * @public
   */
  Branches: GitBranchSummary[] | undefined;

  /**
   * <p>The token to use in the next request to get the next page of results. This value is absent when there are no more results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListGitConnectionsRequest {
  /**
   * <p>The maximum number of results to return in a single response.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListGitConnectionsResponse {
  /**
   * <p>The connected Git provider accounts.</p>
   * @public
   */
  GitConnections: GitConnectionSummary[] | undefined;

  /**
   * <p>The token to use in the next request to get the next page of results. This value is absent when there are no more results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListIntegrationTypesRequest {
  /**
   * <p>The maximum number of integration types to return in one page.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>A pagination token returned from a previous request.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListIntegrationTypesResponse {
  /**
   * <p>The available integration types.</p>
   * @public
   */
  IntegrationTypes: IntegrationType[] | undefined;

  /**
   * <p>A pagination token to retrieve the next page of results. Absent on the last page.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListNetworkConnectorsRequest {
  /**
   * <p>Filters the results to network connectors with the specified status.</p>
   * @public
   */
  StatusFilter?: NetworkConnectorStatus | undefined;

  /**
   * <p>The maximum number of results to return in a single response.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Summary information for a network connector.</p>
 * @public
 */
export interface NetworkConnectorSummary {
  /**
   * <p>The name of the network connector.</p>
   * @public
   */
  NetworkConnectorName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the network connector.</p>
   * @public
   */
  NetworkConnectorArn: string | undefined;

  /**
   * <p>The status of the network connector.</p>
   * @public
   */
  Status: NetworkConnectorStatus | undefined;

  /**
   * <p>The reason for the status.</p>
   * @public
   */
  StatusReason?: string | undefined;
}

/**
 * @public
 */
export interface ListNetworkConnectorsResponse {
  /**
   * <p>The network connectors.</p>
   * @public
   */
  NetworkConnectors: NetworkConnectorSummary[] | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListPlanViolationsRequest {
  /**
   * <p>The plan to check the account's resources against.</p>
   * @public
   */
  TargetPlan: PlanTier | undefined;

  /**
   * <p>The maximum number of violations to return in one page.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>A pagination token returned from a previous request.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>A Region where the account's usage of a limit exceeds the target plan's limit.</p>
 * @public
 */
export interface RegionLimit {
  /**
   * <p>The AWS Region.</p>
   * @public
   */
  Region: string | undefined;

  /**
   * <p>The account's current usage in the Region.</p>
   * @public
   */
  Current: number | undefined;

  /**
   * <p>The target plan's limit for the Region.</p>
   * @public
   */
  TargetLimit: number | undefined;
}

/**
 * <p>A resource the target plan does not support.</p>
 * @public
 */
export interface ViolationResource {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource.</p>
   * @public
   */
  Arn: string | undefined;
}

/**
 * <p>One reason an account's resources do not fit a target plan.</p>
 * @public
 */
export interface PlanViolation {
  /**
   * <p>The code that identifies the type of violation.</p>
   * @public
   */
  Code: ViolationCode | undefined;

  /**
   * <p>A human-readable description of the violation.</p>
   * @public
   */
  Message?: string | undefined;

  /**
   * <p>The per-Region breakdown for a limit that the account exceeds under the target plan.</p>
   * @public
   */
  RegionLimits?: RegionLimit[] | undefined;

  /**
   * <p>The per-app breakdown for a per-app limit that apps exceed under the target plan.</p>
   * @public
   */
  AppLimits?: AppLimit[] | undefined;

  /**
   * <p>The resources the target plan does not support.</p>
   * @public
   */
  Resources?: ViolationResource[] | undefined;
}

/**
 * @public
 */
export interface ListPlanViolationsResponse {
  /**
   * <p>The reasons the account's resources do not fit the target plan. Empty when the account fits the target plan</p>
   * @public
   */
  Violations: PlanViolation[] | undefined;

  /**
   * <p>A pagination token to retrieve the next page of results. Absent on the last page.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListRepositoriesRequest {
  /**
   * <p>The Git provider.</p>
   * @public
   */
  Provider: GitProvider | undefined;

  /**
   * <p>The account that the Git connection is for. The value depends on the provider:</p> <ul> <li> <p>For GitHub, specify the user or organization name.</p> </li> <li> <p>For GitLab, specify the user name.</p> </li> </ul> <p>To get this value, call ListGitConnections.</p>
   * @public
   */
  Owner: string | undefined;

  /**
   * <p>The maximum number of results to return in a single response.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>A repository that a Git connection can access.</p>
 * @public
 */
export interface RepositorySummary {
  /**
   * <p>The Git provider.</p>
   * @public
   */
  Provider: GitProvider | undefined;

  /**
   * <p>The account that the Git connection is for. The value depends on the provider:</p> <ul> <li> <p>For GitHub, this is the user or organization name.</p> </li> <li> <p>For GitLab, this is the user name.</p> </li> </ul>
   * @public
   */
  Owner: string | undefined;

  /**
   * <p>The name of the repository.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The repository's default branch, such as main.</p>
   * @public
   */
  DefaultBranch: string | undefined;

  /**
   * <p>The full path of the repository in the Git provider, for example my-org/my-app. GitLab paths can include subgroups, for example my-group/subgroup/my-app.</p>
   * @public
   */
  RepositoryPath: string | undefined;

  /**
   * <p>The time when the repository last changed in the Git provider.</p>
   * @public
   */
  UpdatedAt?: Date | undefined;

  /**
   * <p>The HTTPS URL for cloning the repository with Git.</p>
   * @public
   */
  CloneUrl?: string | undefined;
}

/**
 * @public
 */
export interface ListRepositoriesResponse {
  /**
   * <p>The repositories that the connection can access.</p>
   * @public
   */
  Repositories: RepositorySummary[] | undefined;

  /**
   * <p>The token to use in the next request to get the next page of results. This value is absent when there are no more results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListSourceUploadsRequest {
  /**
   * <p>The maximum number of results to return in a single response.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Summary information for a source upload.</p>
 * @public
 */
export interface SourceUploadSummary {
  /**
   * <p>The ID of the source upload.</p>
   * @public
   */
  SourceUploadId: string | undefined;

  /**
   * <p>The time at which the source upload was created. The value is in ISO-8601 format.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The time at which the upload expires. The value is in ISO-8601 format.</p>
   * @public
   */
  UploadExpiresAt: Date | undefined;

  /**
   * <p>The size of the source upload, in bytes.</p>
   * @public
   */
  SizeInBytes: number | undefined;
}

/**
 * @public
 */
export interface ListSourceUploadsResponse {
  /**
   * <p>The source uploads.</p>
   * @public
   */
  SourceUploads: SourceUploadSummary[] | undefined;

  /**
   * <p>The pagination token returned in a previous response, used to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource to list the tags for.</p>
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * <p>The tags for the resource.</p>
   * @public
   */
  Tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface UpdateNetworkConnectorRequest {
  /**
   * <p>The name of the network connector.</p>
   * @public
   */
  NetworkConnectorName: string | undefined;

  /**
   * <p>The IDs of the subnets.</p>
   * @public
   */
  SubnetIds?: string[] | undefined;

  /**
   * <p>The IDs of the security groups.</p>
   * @public
   */
  SecurityGroupIds?: string[] | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role for the network connector.</p>
   * @public
   */
  NetworkConnectorRoleArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateNetworkConnectorResponse {
  /**
   * <p>The status of the network connector.</p>
   * @public
   */
  Status: NetworkConnectorStatus | undefined;
}

/**
 * @public
 */
export interface PutIdentityProviderConfigRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the identity provider.</p>
   * @public
   */
  IdentityProviderName: string | undefined;

  /**
   * <p>The identity provider configuration.</p>
   * @public
   */
  IdentityProviderConfig: IdentityProviderConfigRequest | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface PutIdentityProviderConfigResponse {
  /**
   * <p>The status of the identity provider configuration.</p>
   * @public
   */
  Status: IdentityProviderStatus | undefined;

  /**
   * <p>The reason for the status.</p>
   * @public
   */
  StatusReason?: string | undefined;
}

/**
 * @public
 */
export interface ResetCacheInput {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The ID of the deployment.</p>
   * @public
   */
  DeploymentId: string | undefined;

  /**
   * <p>The cache tags that identify the content to remove.</p>
   * @public
   */
  CacheTags: string[] | undefined;
}

/**
 * @public
 */
export interface ResetCacheOutput {}

/**
 * @public
 */
export interface RestoreBranchRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the production branch of the Production environment. Other branches can't be restored.</p>
   * @public
   */
  BranchArn: string | undefined;

  /**
   * <p>The point in time to restore the production branch to. The time must be within the window that GetRestoreWindow returns and can't be in the future. Fractions of a second are ignored.</p>
   * @public
   */
  RestoreToTime: Date | undefined;
}

/**
 * @public
 */
export interface RestoreBranchResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the new branch that contains the restored data.</p>
   * @public
   */
  BranchArn: string | undefined;
}

/**
 * @public
 */
export interface RevokeApiKeyRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the branch that the API key belongs to.</p>
   * @public
   */
  BranchArn: string | undefined;

  /**
   * <p>The ID of the API key to revoke.</p>
   * @public
   */
  ApiKeyId: string | undefined;
}

/**
 * @public
 */
export interface RevokeApiKeyResponse {
  /**
   * <p>The ID of the API key that was revoked.</p>
   * @public
   */
  ApiKeyId: string | undefined;

  /**
   * <p>The status of the API key after the request. The status is always INACTIVE.</p>
   * @public
   */
  Status: ApiKeyStatus | undefined;
}

/**
 * @public
 */
export interface RotateIdentityProviderSecretRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The new client secret for the identity provider.</p>
   * @public
   */
  ClientSecret: string | undefined;
}

/**
 * @public
 */
export interface RotateIdentityProviderSecretResponse {}

/**
 * @public
 */
export interface StartAuthorizationFlowRequest {
  /**
   * <p>The Git provider.</p>
   * @public
   */
  Provider: GitProvider | undefined;

  /**
   * <p>The AWS Management Console page to return to after authorization completes.</p>
   * @public
   */
  RedirectUrl: string | undefined;
}

/**
 * @public
 */
export interface StartAuthorizationFlowResponse {
  /**
   * <p>The Git provider page where you sign in and grant access.</p>
   * @public
   */
  GitProviderAuthorizationUrl: string | undefined;
}

/**
 * @public
 */
export interface StartCacheRevalidationInput {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The ID of the deployment.</p>
   * @public
   */
  DeploymentId: string | undefined;

  /**
   * <p>The cache tags that identify the content to revalidate.</p>
   * @public
   */
  CacheTags: string[] | undefined;

  /**
   * <p>The period, in seconds, after which the revalidated content expires.</p>
   * @public
   */
  ExpirationPeriodSeconds?: number | undefined;
}

/**
 * @public
 */
export interface StartCacheRevalidationOutput {}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource to tag.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The tags to add to the resource.</p>
   * @public
   */
  Tags: Record<string, string> | undefined;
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
   * <p>The Amazon Resource Name (ARN) of the resource to remove tags from.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The keys of the tags to remove from the resource.</p>
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceResponse {}

/**
 * @public
 */
export interface UpdateAccessControlRequest {
  /**
   * <p>The name of the app.</p>
   * @public
   */
  AppName: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * <p>The scope that the access control configuration applies to.</p>
   * @public
   */
  Scope?: AccessControlScope | undefined;

  /**
   * <p>The rule that determines which users are granted access.</p>
   * @public
   */
  Rule?: AccessControlRule | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateAccessControlResponse {
  /**
   * <p>The status of the access control configuration.</p>
   * @public
   */
  Status: AccessControlStatus | undefined;

  /**
   * <p>The reason for the status.</p>
   * @public
   */
  StatusReason?: string | undefined;
}
