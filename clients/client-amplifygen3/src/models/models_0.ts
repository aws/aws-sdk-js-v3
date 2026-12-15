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
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The full commit SHA in the forked-repository pull request to accept.
   *
   * @public
   */
  CommitSha: string | undefined;

  /**
   * The number of the forked-repository pull request.
   *
   * @public
   */
  PullRequestNumber?: string | undefined;
}

/**
 * @public
 */
export interface AcceptForkPullRequestDeploymentResponse {
  /**
   * The outcome of the request. Indicates whether the commit was newly accepted or had already been accepted.
   *
   * @public
   */
  Outcome: ForkPullRequestAcceptanceOutcome | undefined;
}

/**
 * @public
 */
export interface Unit {}

/**
 * A condition that a user's claims must satisfy to be granted access.
 *
 * @public
 */
export interface AccessRuleCondition {
  /**
   * The name of the user claim to evaluate.
   *
   * @public
   */
  Key: string | undefined;

  /**
   * The operator used to compare the claim value.
   *
   * @public
   */
  Operator?: AccessRuleOperator | undefined;

  /**
   * The value to compare the claim against.
   *
   * @public
   */
  Value: string | undefined;
}

/**
 * A rule that determines which authenticated users can access deployments that require sign-in.
 *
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
   * Admits any user who signs in successfully.
   *
   * @public
   */
  export interface AnyAuthenticatedUserMember {
    AnyAuthenticatedUser: Unit;
    UserClaims?: never;
    $unknown?: never;
  }

  /**
   * Admits users whose token claims match the specified conditions.
   *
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
 * Summary information for an environment's access control configuration.
 *
 * @public
 */
export interface AccessControlSummary {
  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The type of identity provider.
   *
   * @public
   */
  ProviderType?: ProviderType | undefined;

  /**
   * The scope that the access control configuration applies to.
   *
   * @public
   */
  Scope?: AccessControlScope | undefined;

  /**
   * The rule that determines which users are granted access.
   *
   * @public
   */
  Rule?: AccessControlRule | undefined;

  /**
   * The status of the access control configuration.
   *
   * @public
   */
  Status: AccessControlStatus | undefined;

  /**
   * The time at which access control was enabled for the environment.
   *
   * @public
   */
  EnabledAt?: Date | undefined;
}

/**
 * The Amazon CloudWatch Logs delivery settings for access logs.
 *
 * @public
 */
export interface CloudWatchLogsDeliveryConfig {
  /**
   * The status of the resource.
   *
   * @public
   */
  Status: CloudWatchLogsDeliveryStatus | undefined;

  /**
   * The percentage of requests to log.
   *
   * @public
   */
  SamplingRate?: number | undefined;

  /**
   * The Amazon Resource Name (ARN) of the Amazon CloudWatch Logs log group.
   *
   * @public
   */
  LogGroupArn?: string | undefined;
}

/**
 * The Amazon S3 delivery settings for access logs.
 *
 * @public
 */
export interface S3DeliveryConfig {
  /**
   * The status of the resource.
   *
   * @public
   */
  Status: S3DeliveryStatus | undefined;

  /**
   * The percentage of requests to log.
   *
   * @public
   */
  SamplingRate?: number | undefined;

  /**
   * The Amazon Resource Name (ARN) of the Amazon S3 bucket.
   *
   * @public
   */
  BucketArn?: string | undefined;
}

/**
 * The access log delivery settings for an environment.
 *
 * @public
 */
export interface AccessLogConfig {
  /**
   * The Amazon CloudWatch Logs delivery settings.
   *
   * @public
   */
  CloudWatchLogsConfig?: CloudWatchLogsDeliveryConfig | undefined;

  /**
   * The Amazon S3 delivery settings.
   *
   * @public
   */
  S3Config?: S3DeliveryConfig | undefined;
}

/**
 * The Amazon CloudWatch Logs delivery settings to apply for access logs.
 *
 * @public
 */
export interface CloudWatchLogsDeliveryConfigRequest {
  /**
   * The status of the resource.
   *
   * @public
   */
  Status: CloudWatchLogsDeliveryStatus | undefined;

  /**
   * The percentage of requests to log.
   *
   * @public
   */
  SamplingRate?: number | undefined;
}

/**
 * The Amazon S3 delivery settings to apply for access logs.
 *
 * @public
 */
export interface S3DeliveryConfigRequest {
  /**
   * The status of the resource.
   *
   * @public
   */
  Status: S3DeliveryStatus | undefined;

  /**
   * The percentage of requests to log.
   *
   * @public
   */
  SamplingRate?: number | undefined;

  /**
   * The Amazon Resource Name (ARN) of the Amazon S3 bucket. If you specify a different bucket while S3 delivery is enabled, delivery moves
   * to that bucket. Logs written during the move may be lost.
   *
   * @public
   */
  BucketArn?: string | undefined;
}

/**
 * The access log delivery settings to apply to an environment.
 *
 * @public
 */
export interface AccessLogConfigRequest {
  /**
   * The Amazon CloudWatch Logs delivery settings.
   *
   * @public
   */
  CloudWatchLogsConfig?: CloudWatchLogsDeliveryConfigRequest | undefined;

  /**
   * The Amazon S3 delivery settings.
   *
   * @public
   */
  S3Config?: S3DeliveryConfigRequest | undefined;
}

/**
 * @public
 */
export interface CancelGradualRolloutRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The name of the alias.
   *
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
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The name of the alias.
   *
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
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The name of the alias.
   *
   * @public
   */
  AliasName: string | undefined;
}

/**
 * A predefined gradual rollout schedule.
 *
 * @public
 */
export interface PresetConfig {
  /**
   * The predefined gradual rollout schedule to use.
   *
   * @public
   */
  Preset: RolloutPreset | undefined;
}

/**
 * The settings for a gradual rollout.
 *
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
   * The predefined gradual rollout schedule.
   *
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
 * A stage in a gradual rollout schedule.
 *
 * @public
 */
export interface RolloutStage {
  /**
   * The percentage of traffic shifted to the new deployment at this stage.
   *
   * @public
   */
  Weight: number | undefined;

  /**
   * The time at which this rollout stage takes effect. The value is in ISO-8601 format.
   *
   * @public
   */
  EffectiveAt?: Date | undefined;
}

/**
 * An entry that maps a portion of traffic to a deployment.
 *
 * @public
 */
export interface RoutingConfigEntry {
  /**
   * The ID of the deployment that receives the traffic.
   *
   * @public
   */
  DeploymentId: string | undefined;

  /**
   * The percentage of traffic to route to the deployment.
   *
   * @public
   */
  Weight: number | undefined;
}

/**
 * The current state of a gradual rollout.
 *
 * @public
 */
export interface GradualRolloutState {
  /**
   * The status of the resource.
   *
   * @public
   */
  Status: GradualRolloutStatus | undefined;

  /**
   * The traffic routing at the start of the gradual rollout.
   *
   * @public
   */
  SourceRoutingConfig: RoutingConfigEntry[] | undefined;

  /**
   * The traffic routing at the end of the gradual rollout.
   *
   * @public
   */
  TargetRoutingConfig: RoutingConfigEntry[] | undefined;

  /**
   * The stages of the gradual rollout.
   *
   * @public
   */
  Schedule: RolloutStage[] | undefined;

  /**
   * The index of the current gradual rollout stage.
   *
   * @public
   */
  CurrentStageIndex: number | undefined;

  /**
   * The time at which processing started. The value is in ISO-8601 format.
   *
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * The time at which processing ended. The value is in ISO-8601 format.
   *
   * @public
   */
  EndedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetAliasResponse {
  /**
   * The name of the alias.
   *
   * @public
   */
  AliasName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the alias.
   *
   * @public
   */
  AliasArn: string | undefined;

  /**
   * The type of the alias.
   *
   * @public
   */
  Type: AliasType | undefined;

  /**
   * The URL of the alias.
   *
   * @public
   */
  Url?: string | undefined;

  /**
   * The traffic routing configuration.
   *
   * @public
   */
  RoutingConfig?: RoutingConfigEntry[] | undefined;

  /**
   * The gradual rollout settings.
   *
   * @public
   */
  GradualRolloutConfig?: GradualRolloutConfig | undefined;

  /**
   * The current state of the gradual rollout.
   *
   * @public
   */
  GradualRolloutState?: GradualRolloutState | undefined;

  /**
   * The time at which the alias was created. The value is in ISO-8601 format.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The time at which the alias was last updated. The value is in ISO-8601 format.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListAliasesRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return in a single response.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * Summary information for an alias.
 *
 * @public
 */
export interface AliasSummary {
  /**
   * The name of the alias.
   *
   * @public
   */
  AliasName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the alias.
   *
   * @public
   */
  AliasArn: string | undefined;

  /**
   * The type of the alias.
   *
   * @public
   */
  Type: AliasType | undefined;

  /**
   * The URL of the alias.
   *
   * @public
   */
  Url?: string | undefined;

  /**
   * The traffic routing configuration.
   *
   * @public
   */
  RoutingConfig?: RoutingConfigEntry[] | undefined;

  /**
   * The time at which the alias was created. The value is in ISO-8601 format.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The time at which the alias was last updated. The value is in ISO-8601 format.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListAliasesResponse {
  /**
   * The aliases.
   *
   * @public
   */
  Aliases: AliasSummary[] | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateAliasRoutingRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The name of the alias.
   *
   * @public
   */
  AliasName: string | undefined;

  /**
   * The traffic routing configuration to apply to the alias.
   *
   * @public
   */
  RoutingConfig: RoutingConfigEntry[] | undefined;

  /**
   * The gradual rollout settings to apply to the alias.
   *
   * @public
   */
  GradualRolloutConfig?: GradualRolloutConfig | undefined;
}

/**
 * @public
 */
export interface UpdateAliasRoutingResponse {
  /**
   * The current state of the gradual rollout.
   *
   * @public
   */
  GradualRolloutState?: GradualRolloutState | undefined;
}

/**
 * The routing settings for an alias.
 *
 * @public
 */
export interface AliasRouting {
  /**
   * The Amazon Resource Name (ARN) of the alias.
   *
   * @public
   */
  AliasArn: string | undefined;
}

/**
 * Summary information about an API key. The summary doesn't include the key value.
 *
 * @public
 */
export interface ApiKeySummary {
  /**
   * The ID of the API key.
   *
   * @public
   */
  ApiKeyId: string | undefined;

  /**
   * The status of the API key.
   *
   * @public
   */
  Status: ApiKeyStatus | undefined;

  /**
   * The time at which the API key was created. The value is in ISO-8601 format.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The time at which the API key was last updated. The value is in ISO-8601 format. For a key that was never updated, this is the same as
   * the creation time.
   *
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * The backend settings for an app. To add a backend with the default settings, specify an empty structure.
 *
 * @public
 */
export interface AppBackendRequest {
  /**
   * The directory that contains the migration files, relative to the root of the source. The default is migrations. Specify an empty string
   * to reset to the default.
   *
   * @public
   */
  MigrationsDirectory?: string | undefined;
}

/**
 * The database settings to apply to an environment. A member that you omit uses the plan's default. A value above your plan's limit
 * causes the next deployment to fail.
 *
 * @public
 */
export interface DatabaseConfigRequest {
  /**
   * The maximum number of backend capacity units that the environment's database can scale to.
   *
   * @public
   */
  MaxBackendCapacityUnits?: number | undefined;

  /**
   * The number of days to keep automated backups. This is also how far back the environment's database can be restored.
   *
   * @public
   */
  BackupRetentionDays?: number | undefined;
}

/**
 * The backend settings to apply to an environment when you create it. You can specify these only when the app has a backend.
 *
 * @public
 */
export interface EnvironmentBackendConfigRequest {
  /**
   * The authentication settings for the environment's backend, as a JSON document. A secret value must be a reference to a BACKEND-scoped
   * environment variable, in the form $\{env:NAME\}. If you omit this, the default settings are used.
   *
   * @public
   */
  Auth?: string | undefined;

  /**
   * The database settings for the environment. If you omit this, the plan's defaults are used. A value above the limit of the account's
   * plan causes the next deployment to fail, not this request, because the plan can change between the two.
   *
   * @public
   */
  Database?: DatabaseConfigRequest | undefined;
}

/**
 * The VPC network configuration to set for an environment.
 *
 * @public
 */
export interface EnvironmentNetworkConfigRequest {
  /**
   * The Amazon Resource Name (ARN) of the network connector used for VPC access during builds.
   *
   * @public
   */
  BuildNetworkConnectorArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the network connector used for VPC access at runtime.
   *
   * @public
   */
  ComputeNetworkConnectorArn?: string | undefined;
}

/**
 * The IAM role settings for an environment.
 *
 * @public
 */
export interface EnvironmentPermissionsConfigRequest {
  /**
   * The Amazon Resource Name (ARN) of the IAM role for the environment.
   *
   * @public
   */
  ExecutionRoleArn: string | undefined;

  /**
   * The permission mode for the environment's IAM role. The default is SCOPED.
   *
   * @public
   */
  PermissionMode?: EnvironmentRolePermissionMode | undefined;
}

/**
 * The settings for one of the environments that Amplify creates with an app.
 *
 * @public
 */
export interface DefaultEnvironmentConfiguration {
  /**
   * The type of the environment that these settings apply to.
   *
   * @public
   */
  EnvironmentType: AppEnvironmentType | undefined;

  /**
   * The IAM role settings for the environment.
   *
   * @public
   */
  EnvironmentPermissionsConfig: EnvironmentPermissionsConfigRequest | undefined;

  /**
   * The VPC network configuration for the environment's build and server-side rendering compute.
   *
   * @public
   */
  EnvironmentNetworkConfig?: EnvironmentNetworkConfigRequest | undefined;

  /**
   * The backend settings for the environment. You can specify this only when the app has a backend.
   *
   * @public
   */
  Backend?: EnvironmentBackendConfigRequest | undefined;
}

/**
 * The GitHub source repository settings to apply to a Gen 3 app.
 *
 * @public
 */
export interface AppGitHubSourceRequest {
  /**
   * The URL of the source repository.
   *
   * @public
   */
  RepositoryUrl: string | undefined;

  /**
   * The name of the production branch. CreateApp uses this only to set the branch patterns of the Production and Preview environments that
   * it creates. The app doesn't store it. To change the branches that an environment tracks, use UpdateEnvironment.
   *
   * @public
   */
  ProductionBranch: string | undefined;
}

/**
 * The GitLab source repository settings to apply to a Gen 3 app.
 *
 * @public
 */
export interface AppGitLabSourceRequest {
  /**
   * The URL of the source repository.
   *
   * @public
   */
  RepositoryUrl: string | undefined;

  /**
   * The owner of the repository in the Git provider.
   *
   * @public
   */
  Owner: string | undefined;

  /**
   * The name of the production branch. CreateApp uses this only to set the branch patterns of the Production and Preview environments that
   * it creates. The app doesn't store it. To change the branches that an environment tracks, use UpdateEnvironment.
   *
   * @public
   */
  ProductionBranch: string | undefined;
}

/**
 * The source repository configuration to apply to a Gen 3 app.
 *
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
   * The GitHub source repository settings.
   *
   * @public
   */
  export interface GitHubSourceMember {
    GitHubSource: AppGitHubSourceRequest;
    GitLabSource?: never;
    $unknown?: never;
  }

  /**
   * The GitLab source repository settings.
   *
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
 * The build settings to apply to a Gen 3 app.
 *
 * @public
 */
export interface AppBuildConfigRequest {
  /**
   * The command that installs dependencies during the build.
   *
   * @public
   */
  InstallCommand?: string | undefined;

  /**
   * The command that builds the application.
   *
   * @public
   */
  BuildCommand?: string | undefined;

  /**
   * The directory in the repository that contains the application source.
   *
   * @public
   */
  RootDirectory?: string | undefined;

  /**
   * The directory that contains the build output to deploy.
   *
   * @public
   */
  OutputDirectory?: string | undefined;
}

/**
 * The web hosting settings to apply to a Gen 3 app.
 *
 * @public
 */
export interface AppWebConfigRequest {
  /**
   * The build settings.
   *
   * @public
   */
  BuildConfig?: AppBuildConfigRequest | undefined;
}

/**
 * @public
 */
export interface CreateAppRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The source repository configuration for the app.
   *
   * @public
   */
  SourceConfig?: AppSourceConfigRequest | undefined;

  /**
   * The web hosting settings for the app.
   *
   * @public
   */
  Web?: AppWebConfigRequest | undefined;

  /**
   * The backend settings for the app. Omit this for a frontend-only app.
   *
   * @public
   */
  Backend?: AppBackendRequest | undefined;

  /**
   * The settings for the Production and Preview environments that Amplify creates for the app. Specify one entry for each environment.
   *
   * @public
   */
  DefaultEnvironmentsConfiguration: DefaultEnvironmentConfiguration[] | undefined;

  /**
   * The tags to apply to the resource.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateAppResponse {
  /**
   * The Amazon Resource Name (ARN) of the app.
   *
   * @public
   */
  AppArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteAppRequest {
  /**
   * The name of the app.
   *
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
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;
}

/**
 * @public
 */
export interface DeleteBackendFromAppResponse {}

/**
 * The redirect settings for a domain.
 *
 * @public
 */
export interface RedirectRouting {
  /**
   * The URL to redirect requests to.
   *
   * @public
   */
  TargetUrl: string | undefined;

  /**
   * The HTTP status code to return for the redirect.
   *
   * @public
   */
  StatusCode: RedirectStatusCode | undefined;
}

/**
 * The routing configuration for a domain.
 *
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
   * Routes traffic for the domain to an alias.
   *
   * @public
   */
  export interface AliasMember {
    alias: AliasRouting;
    redirect?: never;
    $unknown?: never;
  }

  /**
   * Redirects traffic for the domain to another URL.
   *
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
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The fully qualified domain name.
   *
   * @public
   */
  DomainName: string | undefined;

  /**
   * The routing configuration for the domain.
   *
   * @public
   */
  Routing: Routing | undefined;

  /**
   * How DNS records for the domain are managed.
   *
   * @public
   */
  DnsManagementType: DnsManagementType | undefined;

  /**
   * The tags to apply to the resource.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * A DNS record that must be configured for a domain association.
 *
 * @public
 */
export interface DnsRecord {
  /**
   * The type of the DNS record.
   *
   * @public
   */
  Type: DnsRecordType | undefined;

  /**
   * The name of the DNS record.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The value of the DNS record.
   *
   * @public
   */
  Value: string | undefined;

  /**
   * The purpose of the DNS record.
   *
   * @public
   */
  Purpose: DnsRecordPurpose | undefined;
}

/**
 * @public
 */
export interface CreateDomainAssociationResponse {
  /**
   * The Amazon Resource Name (ARN) of the domain association.
   *
   * @public
   */
  DomainAssociationArn: string | undefined;

  /**
   * The status of the domain association.
   *
   * @public
   */
  DomainStatus: DomainAssociationStatus | undefined;

  /**
   * The DNS records that must be configured for the domain.
   *
   * @public
   */
  DnsRecords: DnsRecord[] | undefined;
}

/**
 * @public
 */
export interface DeleteDomainAssociationRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The fully qualified domain name.
   *
   * @public
   */
  DomainName: string | undefined;
}

/**
 * @public
 */
export interface DeleteDomainAssociationResponse {
  /**
   * The status of the domain association.
   *
   * @public
   */
  DomainStatus: DomainAssociationStatus | undefined;
}

/**
 * @public
 */
export interface GetDomainAssociationRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The fully qualified domain name.
   *
   * @public
   */
  DomainName: string | undefined;
}

/**
 * @public
 */
export interface GetDomainAssociationResponse {
  /**
   * The Amazon Resource Name (ARN) of the domain association.
   *
   * @public
   */
  DomainAssociationArn: string | undefined;

  /**
   * The fully qualified domain name.
   *
   * @public
   */
  DomainName: string | undefined;

  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The routing configuration for the domain.
   *
   * @public
   */
  Routing: Routing | undefined;

  /**
   * How DNS records for the domain are managed.
   *
   * @public
   */
  DnsManagementType: DnsManagementType | undefined;

  /**
   * The status of the domain association.
   *
   * @public
   */
  DomainStatus: DomainAssociationStatus | undefined;

  /**
   * A code that identifies the reason for the status.
   *
   * @public
   */
  StatusReasonCode?: DomainStatusReasonCode | undefined;

  /**
   * A message describing the status.
   *
   * @public
   */
  StatusMessage?: string | undefined;

  /**
   * The status of domain ownership verification.
   *
   * @public
   */
  OwnershipVerificationStatus?: OwnershipVerificationStatus | undefined;

  /**
   * The status of the domain's TLS certificate.
   *
   * @public
   */
  CertificateStatus?: CertificateStatus | undefined;

  /**
   * The DNS records that must be configured for the domain.
   *
   * @public
   */
  DnsRecords: DnsRecord[] | undefined;

  /**
   * The time at which the domain association was created. The value is in ISO-8601 format.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The time at which the domain association was last updated. The value is in ISO-8601 format.
   *
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface GetDomainConnectUrlRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The domain name.
   *
   * @public
   */
  DomainName: string | undefined;

  /**
   * The URL to return to after the registrar setup completes.
   *
   * @public
   */
  CallbackUrl?: string | undefined;
}

/**
 * @public
 */
export interface GetDomainConnectUrlResponse {
  /**
   * Whether one-click setup is available for the domain's registrar.
   *
   * @public
   */
  Status: DomainConnectStatus | undefined;

  /**
   * The signed URL that starts the registrar setup. Present only when one-click setup is available.
   *
   * @public
   */
  SignedRedirectUrl?: string | undefined;

  /**
   * The identifier of the domain's registrar.
   *
   * @public
   */
  ProviderId?: string | undefined;

  /**
   * The display name of the domain's registrar.
   *
   * @public
   */
  ProviderDisplayName?: string | undefined;
}

/**
 * @public
 */
export interface ListDomainAssociationsForAppRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The maximum number of results to return in a single response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Summary information for a domain association.
 *
 * @public
 */
export interface DomainAssociationSummary {
  /**
   * The Amazon Resource Name (ARN) of the domain association.
   *
   * @public
   */
  DomainAssociationArn: string | undefined;

  /**
   * The fully qualified domain name.
   *
   * @public
   */
  DomainName: string | undefined;

  /**
   * The status of the domain association.
   *
   * @public
   */
  DomainStatus: DomainAssociationStatus | undefined;

  /**
   * The routing configuration for the domain.
   *
   * @public
   */
  Routing: Routing | undefined;
}

/**
 * @public
 */
export interface ListDomainAssociationsForAppResponse {
  /**
   * The domain associations.
   *
   * @public
   */
  DomainAssociations: DomainAssociationSummary[] | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateDomainAssociationRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The fully qualified domain name.
   *
   * @public
   */
  DomainName: string | undefined;

  /**
   * The routing configuration for the domain.
   *
   * @public
   */
  Routing?: Routing | undefined;
}

/**
 * @public
 */
export interface UpdateDomainAssociationResponse {
  /**
   * The status of the domain association.
   *
   * @public
   */
  DomainStatus: DomainAssociationStatus | undefined;
}

/**
 * @public
 */
export interface DeleteBranchRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The name of the branch to delete.
   *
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
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The name of the branch.
   *
   * @public
   */
  BranchName: string | undefined;
}

/**
 * The database settings that are in effect on a branch. A member is absent when its value isn't available.
 *
 * @public
 */
export interface BranchDatabaseConfiguration {
  /**
   * The maximum number of backend capacity units that the branch's database can scale to.
   *
   * @public
   */
  MaxBackendCapacityUnits?: number | undefined;

  /**
   * The number of days that automated backups are kept.
   *
   * @public
   */
  BackupRetentionDays?: number | undefined;
}

/**
 * The connection details for a branch's database. To get the password, generate an authentication token with your own credentials. None
 * of these values is a credential.
 *
 * @public
 */
export interface BranchDatabaseConnection {
  /**
   * The host name to connect to. Connect to this name, not to an IP address, because the TLS server name routes the session.
   *
   * @public
   */
  Host: string | undefined;

  /**
   * The port to connect to.
   *
   * @public
   */
  Port: number | undefined;

  /**
   * The user name to connect as.
   *
   * @public
   */
  Username: string | undefined;

  /**
   * The name of the database to connect to.
   *
   * @public
   */
  DatabaseName: string | undefined;
}

/**
 * The usage of a branch's database, sampled once per sampling window of a few minutes. Sampling stops while the backend is paused. A
 * member is absent when its value isn't reported.
 *
 * @public
 */
export interface BranchDatabaseUsage {
  /**
   * The size of the database, in bytes. The database's storage limit applies to this size.
   *
   * @public
   */
  StorageBytes?: number | undefined;

  /**
   * The number of sessions, including idle sessions, that were connected to the database at the time of SampledAt.
   *
   * @public
   */
  Connections?: number | undefined;

  /**
   * The end of the most recent sampling window in which the database was used, either by a new connection or by load on an existing
   * connection. The value is in ISO-8601 format.
   *
   * @public
   */
  LastUsedAt?: Date | undefined;

  /**
   * The end of the most recent sampling window in which one of these values changed. For a branch with steady usage, this time can be old
   * even though the values are current. The value is in ISO-8601 format.
   *
   * @public
   */
  SampledAt?: Date | undefined;

  /**
   * The backend capacity unit hours (BCU-hours) that the branch's database used in the current calendar month (UTC). This value is the
   * branch's share of the backend's MonthlyBackendCapacityUnitHours and is counted the same way. The value is 0 when the database used none
   * this month, resets to 0 at 00:00 UTC on the first day of each month, and lags actual use by about one hour. It is absent when the value
   * can't be read.
   *
   * @public
   */
  MonthlyBackendCapacityUnitHours?: number | undefined;
}

/**
 * The backend of a branch. Every member except Url is read from the backend each time you call GetBranch. If the backend can't be read,
 * GetBranch fails with a ThrottlingException when the request is throttled, or with a server error otherwise.
 *
 * @public
 */
export interface BranchBackend {
  /**
   * The URL of the branch's backend.
   *
   * @public
   */
  Url?: string | undefined;

  /**
   * The lifecycle status of the branch. Absent only when the status isn't one that this API recognizes.
   *
   * @public
   */
  Status?: BranchStatus | undefined;

  /**
   * The database settings that are in effect on the branch's database cluster. These are the settings that the most recent deployment
   * applied, or the cluster's defaults if no deployment has set any. A deployment that changes them completes only after they are applied.
   * They can differ from the environment's Backend.Database settings, which take effect at the next deployment. Absent before the branch
   * has its own database cluster.
   *
   * @public
   */
  DatabaseConfig?: BranchDatabaseConfiguration | undefined;

  /**
   * The authentication settings of the branch's live deployment, as a JSON document. These can differ from the environment's Backend.Auth
   * settings, which take effect at the next deployment. Absent when the live deployment's configuration has no authentication settings, or
   * when no deployment with backend settings has gone live.
   *
   * @public
   */
  Auth?: string | undefined;

  /**
   * The latest usage sample of the branch's database. Absent before the first sample, or for a branch that was created by RestoreBranch.
   *
   * @public
   */
  DatabaseUsage?: BranchDatabaseUsage | undefined;

  /**
   * The connection details for the branch's database. Absent when connections aren't available for the branch, or before the branch has a
   * database.
   *
   * @public
   */
  DatabaseConnection?: BranchDatabaseConnection | undefined;
}

/**
 * The branch that a restored branch was restored from, and the point in time it was restored to.
 *
 * @public
 */
export interface RestoreSourceBranch {
  /**
   * The name of the branch that the data was restored from.
   *
   * @public
   */
  BranchName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the branch that the data was restored from.
   *
   * @public
   */
  BranchArn: string | undefined;

  /**
   * The point in time that the data was restored to.
   *
   * @public
   */
  RestoreToTime: Date | undefined;
}

/**
 * @public
 */
export interface GetBranchResponse {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The name of the branch.
   *
   * @public
   */
  BranchName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the branch.
   *
   * @public
   */
  BranchArn: string | undefined;

  /**
   * The name of the Git branch that the branch was created for. Present only for a branch that was created for a Git branch.
   *
   * @public
   */
  GitBranchName?: string | undefined;

  /**
   * The time at which the branch was created. The value is in ISO-8601 format.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The backend of the branch. If Amplify can't read the state of the backend, the request fails.
   *
   * @public
   */
  Backend?: BranchBackend | undefined;

  /**
   * The branch that this branch was restored from, and the point in time it was restored to. Present only for a branch that was created by
   * RestoreBranch.
   *
   * @public
   */
  SourceBranch?: RestoreSourceBranch | undefined;
}

/**
 * @public
 */
export interface ListBranchesRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return in a single response.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * Summary information about a branch.
 *
 * @public
 */
export interface BranchSummary {
  /**
   * The name of the branch.
   *
   * @public
   */
  BranchName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the branch.
   *
   * @public
   */
  BranchArn: string | undefined;

  /**
   * The name of the Git branch that the branch was created for. Present only for a branch that was created for a Git branch.
   *
   * @public
   */
  GitBranchName?: string | undefined;

  /**
   * The time at which the branch was created. The value is in ISO-8601 format.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The branch that this branch was restored from. Present only for a branch that was created by RestoreBranch.
   *
   * @public
   */
  SourceBranch?: RestoreSourceBranch | undefined;
}

/**
 * @public
 */
export interface ListBranchesResponse {
  /**
   * The branches for the environment.
   *
   * @public
   */
  Branches: BranchSummary[] | undefined;

  /**
   * The pagination token to use to retrieve the next page of results. This value is null when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * The Git source settings to apply to an environment.
 *
 * @public
 */
export interface EnvironmentGitSourceRequest {
  /**
   * The branch name patterns that trigger a deployment.
   *
   * @public
   */
  BranchMatchPatterns: string[] | undefined;

  /**
   * The Git events that trigger a deployment.
   *
   * @public
   */
  DeploymentTriggerEvents?: DeploymentTriggerEvent[] | undefined;
}

/**
 * The source configuration to apply to an environment.
 *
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
   * The Git source information.
   *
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
 * The alias routing settings for an environment.
 *
 * @public
 */
export interface EnvironmentAliasConfig {
  /**
   * How the environment alias routes traffic to deployments.
   *
   * @public
   */
  RoutingMode?: EnvironmentAliasRoutingMode | undefined;
}

/**
 * The version skew protection settings for an environment.
 *
 * @public
 */
export interface SkewProtectionConfig {
  /**
   * The status of the resource.
   *
   * @public
   */
  Status?: SkewProtectionStatus | undefined;

  /**
   * The maximum age, in seconds, of the version skew protection cookie.
   *
   * @public
   */
  CookieMaxAgeSeconds?: number | undefined;
}

/**
 * The web hosting settings to apply to an environment.
 *
 * @public
 */
export interface EnvironmentWebConfigRequest {
  /**
   * The alias routing settings for the environment.
   *
   * @public
   */
  EnvironmentAliasConfig?: EnvironmentAliasConfig | undefined;

  /**
   * The version skew protection settings.
   *
   * @public
   */
  SkewProtectionConfig?: SkewProtectionConfig | undefined;
}

/**
 * @public
 */
export interface CreateEnvironmentRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM role for the environment.
   *
   * @public
   */
  EnvironmentRoleArn: string | undefined;

  /**
   * The permission mode for the environment's IAM role.
   *
   * @public
   */
  EnvironmentRolePermissionMode?: EnvironmentRolePermissionMode | undefined;

  /**
   * The source configuration for the environment.
   *
   * @public
   */
  SourceConfig?: EnvironmentSourceConfigRequest | undefined;

  /**
   * The gradual rollout settings for the environment.
   *
   * @public
   */
  GradualRolloutConfig?: GradualRolloutConfig | undefined;

  /**
   * The tags to apply to the resource.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * The web hosting settings for the environment.
   *
   * @public
   */
  Web?: EnvironmentWebConfigRequest | undefined;

  /**
   * The VPC network configuration for the environment.
   *
   * @public
   */
  NetworkConfig?: EnvironmentNetworkConfigRequest | undefined;

  /**
   * The backend settings for the environment. You can specify this only when the app has a backend. If you omit this, the default
   * authentication settings and the plan's default database settings are used.
   *
   * @public
   */
  Backend?: EnvironmentBackendConfigRequest | undefined;
}

/**
 * @public
 */
export interface CreateEnvironmentResponse {
  /**
   * The Amazon Resource Name (ARN) of the environment.
   *
   * @public
   */
  EnvironmentArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteEnvironmentRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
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
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The keys of the environment variables to delete.
   *
   * @public
   */
  Keys: string[] | undefined;
}

/**
 * @public
 */
export interface DeleteEnvironmentVariablesResponse {}

/**
 * The Git source information to use for a deployment.
 *
 * @public
 */
export interface DeploymentGitSourceRequest {
  /**
   * The Git reference to deploy, such as a branch or tag.
   *
   * @public
   */
  GitRef: string | undefined;
}

/**
 * The manually uploaded source information to use for a deployment.
 *
 * @public
 */
export interface DeploymentManualUploadSourceRequest {
  /**
   * The ID of the source upload.
   *
   * @public
   */
  SourceUploadId: string | undefined;

  /**
   * The type of source, such as source code or a prebuilt artifact.
   *
   * @public
   */
  SourceType: SourceType | undefined;
}

/**
 * The source configuration to use for a deployment.
 *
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
   * The Git source information.
   *
   * @public
   */
  export interface GitSourceMember {
    GitSource: DeploymentGitSourceRequest;
    ManualUploadSource?: never;
    $unknown?: never;
  }

  /**
   * The manually uploaded source information.
   *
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
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The source to deploy.
   *
   * @public
   */
  SourceConfig?: DeploymentSourceConfigRequest | undefined;

  /**
   * The description of the deployment.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The tags to apply to the resource.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * The Amazon Resource Name (ARN) of the branch to deploy to. This applies only to an app with a backend. The branch must belong to the
   * same app and environment. In the Production environment, it must be the production branch. If you omit this, Amplify chooses the branch
   * and creates it if it doesn't exist.
   *
   * @public
   */
  BranchArn?: string | undefined;

  /**
   * Specifies what the deployment does with the branch's publishable key, for an app with a backend. CREATE_NEW creates a new key that this
   * deployment and later deployments use. The previous key stays active until you revoke it with RevokeApiKey. REUSE, the default, uses the
   * branch's current key.
   *
   * @public
   */
  PublishableKeyAction?: PublishableKeyAction | undefined;
}

/**
 * @public
 */
export interface CreateDeploymentResponse {
  /**
   * The ID of the deployment.
   *
   * @public
   */
  DeploymentId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the deployment.
   *
   * @public
   */
  DeploymentArn: string | undefined;

  /**
   * The status of the deployment.
   *
   * @public
   */
  Status: DeploymentStatus | undefined;
}

/**
 * @public
 */
export interface DeleteDeploymentRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The ID of the deployment.
   *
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
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The ID of the deployment.
   *
   * @public
   */
  DeploymentId: string | undefined;
}

/**
 * The database settings for an environment. An absent member uses the plan's default.
 *
 * @public
 */
export interface DatabaseConfig {
  /**
   * The maximum number of backend capacity units that the environment's database can scale to.
   *
   * @public
   */
  MaxBackendCapacityUnits?: number | undefined;

  /**
   * The number of days that automated backups are kept. This is also how far back the environment's database can be restored.
   *
   * @public
   */
  BackupRetentionDays?: number | undefined;
}

/**
 * The backend settings that a deployment captured when it was created.
 *
 * @public
 */
export interface DeploymentBackend {
  /**
   * The directory that contains the migration files, relative to the root of the source.
   *
   * @public
   */
  MigrationsDirectory?: string | undefined;

  /**
   * The authentication settings that the deployment sent to its branch, as a JSON document, whether or not the deployment succeeded.
   *
   * @public
   */
  Auth?: string | undefined;

  /**
   * The database settings that the deployment sent to its branch, whether or not the deployment succeeded.
   *
   * @public
   */
  Database?: DatabaseConfig | undefined;
}

/**
 * The backend settings of a branch when a deployment ran.
 *
 * @public
 */
export interface DeploymentBranchBackend {
  /**
   * The URL of the branch's backend when the deployment ran.
   *
   * @public
   */
  Url?: string | undefined;

  /**
   * The ID of the publishable key that the deployment was built with. Use this ID with GetApiKey or RevokeApiKey.
   *
   * @public
   */
  PublishableKeyId?: string | undefined;
}

/**
 * The branch that a deployment ran against.
 *
 * @public
 */
export interface DeploymentBranch {
  /**
   * The name of the branch.
   *
   * @public
   */
  BranchName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the branch.
   *
   * @public
   */
  BranchArn: string | undefined;

  /**
   * The backend settings of the branch when the deployment ran.
   *
   * @public
   */
  Backend?: DeploymentBranchBackend | undefined;
}

/**
 * An environment variable for an environment.
 *
 * @public
 */
export interface EnvironmentVariableOutput {
  /**
   * The key of the environment variable.
   *
   * @public
   */
  Key: string | undefined;

  /**
   * The value of the environment variable. Omitted for secrets.
   *
   * @public
   */
  Value?: string | undefined;

  /**
   * The type of the environment variable.
   *
   * @public
   */
  Type: EnvironmentVariableType | undefined;

  /**
   * An optional comment describing the environment variable.
   *
   * @public
   */
  Comment?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the integration that provides this environment variable, if any.
   *
   * @public
   */
  SourceIntegrationArn?: string | undefined;

  /**
   * The scope where the environment variable is available.
   *
   * @public
   */
  Scope?: EnvironmentVariableScope | undefined;
}

/**
 * The Git source information for a deployment.
 *
 * @public
 */
export interface DeploymentGitSource {
  /**
   * The Git reference to deploy, such as a branch or tag.
   *
   * @public
   */
  GitRef: string | undefined;

  /**
   * The URL of the source repository.
   *
   * @public
   */
  RepositoryUrl: string | undefined;

  /**
   * The commit ID of the source.
   *
   * @public
   */
  CommitId?: string | undefined;

  /**
   * The commit message of the source.
   *
   * @public
   */
  CommitMessage?: string | undefined;

  /**
   * The author of the commit.
   *
   * @public
   */
  Author?: string | undefined;
}

/**
 * The manually uploaded source information for a deployment.
 *
 * @public
 */
export interface DeploymentManualUploadSource {
  /**
   * The ID of the source upload.
   *
   * @public
   */
  SourceUploadId: string | undefined;

  /**
   * The type of source, such as source code or a prebuilt artifact. If you use PREBUILT_ARTIFACT, Amplify Gen 3 uploads your source as-is;
   * however, when you deploy your app, Amplify Gen 3 still optimizes artifacts for performance.
   *
   * @public
   */
  SourceType: SourceType | undefined;
}

/**
 * The source configuration for a deployment.
 *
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
   * The Git source information.
   *
   * @public
   */
  export interface GitSourceMember {
    GitSource: DeploymentGitSource;
    ManualUploadSource?: never;
    $unknown?: never;
  }

  /**
   * The manually uploaded source information.
   *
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
 * The build step of a deployment.
 *
 * @public
 */
export interface BuildStep {
  /**
   * The status of the step.
   *
   * @public
   */
  Status: DeploymentStepStatus | undefined;

  /**
   * The time at which the step started.
   *
   * @public
   */
  StartedAt?: Date | undefined;

  /**
   * The time at which the step ended.
   *
   * @public
   */
  EndedAt?: Date | undefined;
}

/**
 * The deploy step of a deployment.
 *
 * @public
 */
export interface DeployStep {
  /**
   * The status of the step.
   *
   * @public
   */
  Status: DeploymentStepStatus | undefined;

  /**
   * The time at which the step started.
   *
   * @public
   */
  StartedAt?: Date | undefined;

  /**
   * The time at which the step ended.
   *
   * @public
   */
  EndedAt?: Date | undefined;
}

/**
 * The database migration step of a deployment. A step with no migrations to apply succeeds with an empty list of applied migrations.
 *
 * @public
 */
export interface MigrationStep {
  /**
   * The status of the step.
   *
   * @public
   */
  Status: DeploymentStepStatus | undefined;

  /**
   * The time at which the step started.
   *
   * @public
   */
  StartedAt?: Date | undefined;

  /**
   * The time at which the step ended.
   *
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * The names of the migrations that the step applied.
   *
   * @public
   */
  AppliedMigrationNames?: string[] | undefined;

  /**
   * The names of the migrations that the step skipped.
   *
   * @public
   */
  SkippedMigrationNames?: string[] | undefined;
}

/**
 * The steps of a deployment. A step that doesn't apply to the deployment is absent. For example, a frontend-only app has no migration
 * step. A step that hasn't run has a status of NOT_STARTED.
 *
 * @public
 */
export interface DeploymentSteps {
  /**
   * The build step.
   *
   * @public
   */
  Build?: BuildStep | undefined;

  /**
   * The database migration step.
   *
   * @public
   */
  Migration?: MigrationStep | undefined;

  /**
   * The deploy step.
   *
   * @public
   */
  Deploy?: DeployStep | undefined;
}

/**
 * @public
 */
export interface GetDeploymentResponse {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The ID of the deployment.
   *
   * @public
   */
  DeploymentId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the deployment.
   *
   * @public
   */
  DeploymentArn: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The source configuration for the deployment.
   *
   * @public
   */
  SourceConfig?: DeploymentSourceConfig | undefined;

  /**
   * The description of the deployment.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The status of the deployment.
   *
   * @public
   */
  Status: DeploymentStatus | undefined;

  /**
   * The fully qualified domain name.
   *
   * @public
   */
  DomainName?: string | undefined;

  /**
   * The aliases.
   *
   * @public
   */
  Aliases?: AliasSummary[] | undefined;

  /**
   * The environment variables.
   *
   * @public
   */
  EnvironmentVariables?: EnvironmentVariableOutput[] | undefined;

  /**
   * The time at which the deployment was created. The value is in ISO-8601 format.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The time at which processing started. The value is in ISO-8601 format.
   *
   * @public
   */
  StartedAt?: Date | undefined;

  /**
   * The time at which processing ended. The value is in ISO-8601 format.
   *
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * The time at which the deployment expired. The value is in ISO-8601 format.
   *
   * @public
   */
  ExpiredAt?: Date | undefined;

  /**
   * The reason for the status.
   *
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * A code that identifies the reason for the status.
   *
   * @public
   */
  StatusReasonCode?: DeploymentStatusReasonCode | undefined;

  /**
   * The IAM session policy, as a JSON document, that the app's runtime was scoped to for this deployment.
   *
   * @public
   */
  SessionPolicy?: string | undefined;

  /**
   * The branch that the deployment ran against. Present after the deployment's branch exists.
   *
   * @public
   */
  Branch?: DeploymentBranch | undefined;

  /**
   * The backend settings that the deployment captured when it was created. Present only when the app has a backend.
   *
   * @public
   */
  Backend?: DeploymentBackend | undefined;

  /**
   * The steps of the deployment. Each step that applies to the deployment is present from the time that the deployment is created.
   *
   * @public
   */
  Steps?: DeploymentSteps | undefined;
}

/**
 * @public
 */
export interface GetEnvironmentRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;
}

/**
 * The Amazon CloudWatch Logs delivery settings for database logs. Amplify delivers the logs to a log group that it creates in your
 * account, named /aws/amplifygen3/app-name/environment-name/database-logs.
 *
 * @public
 */
export interface DatabaseCloudWatchLogsDeliveryConfig {
  /**
   * Specifies whether database logs are delivered to CloudWatch Logs.
   *
   * @public
   */
  Status: DatabaseCloudWatchLogsDeliveryStatus | undefined;

  /**
   * The percentage of database log lines that are delivered to CloudWatch Logs, from 0 to 100. Absent when no rate is stored, in which case
   * 100% of the lines are delivered.
   *
   * @public
   */
  SamplingRate?: number | undefined;

  /**
   * The Amazon Resource Name (ARN) of the Amazon CloudWatch Logs log group that receives the database logs. Present while delivery is
   * ENABLED.
   *
   * @public
   */
  LogGroupArn?: string | undefined;
}

/**
 * The Amazon S3 delivery settings for database logs. Amplify delivers the logs to an S3 bucket in your account.
 *
 * @public
 */
export interface DatabaseS3DeliveryConfig {
  /**
   * Specifies whether database logs are delivered to Amazon S3.
   *
   * @public
   */
  Status: DatabaseS3DeliveryStatus | undefined;

  /**
   * The percentage of database log lines that are delivered to Amazon S3, from 0 to 100. Absent when no rate is stored, in which case 100%
   * of the lines are delivered.
   *
   * @public
   */
  SamplingRate?: number | undefined;

  /**
   * The Amazon Resource Name (ARN) of the S3 bucket that receives the database logs. The bucket is kept while delivery is DISABLED.
   *
   * @public
   */
  BucketArn?: string | undefined;
}

/**
 * The delivery settings for an environment's database logs. Database logs contain the error, warning, and migration messages from the
 * databases of every branch of the environment. Each destination has its own status and sampling rate.
 *
 * @public
 */
export interface DatabaseLogConfig {
  /**
   * The Amazon CloudWatch Logs delivery settings.
   *
   * @public
   */
  CloudWatchLogsConfig?: DatabaseCloudWatchLogsDeliveryConfig | undefined;

  /**
   * The Amazon S3 delivery settings.
   *
   * @public
   */
  S3Config?: DatabaseS3DeliveryConfig | undefined;
}

/**
 * The backend settings for an environment.
 *
 * @public
 */
export interface EnvironmentBackend {
  /**
   * The authentication settings for the environment's backend, as a JSON document, from the most recent successful CreateEnvironment or
   * UpdateEnvironment request. The settings take effect at the next deployment.
   *
   * @public
   */
  Auth?: string | undefined;

  /**
   * The database settings for the environment, from the most recent successful CreateEnvironment or UpdateEnvironment request. The settings
   * take effect at the next deployment.
   *
   * @public
   */
  Database?: DatabaseConfig | undefined;

  /**
   * The delivery settings for the environment's database logs.
   *
   * @public
   */
  DatabaseLogConfig?: DatabaseLogConfig | undefined;
}

/**
 * The VPC network configuration for an environment.
 *
 * @public
 */
export interface EnvironmentNetworkConfig {
  /**
   * The Amazon Resource Name (ARN) of the network connector used for VPC access during builds.
   *
   * @public
   */
  BuildNetworkConnectorArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the network connector used for VPC access at runtime.
   *
   * @public
   */
  ComputeNetworkConnectorArn?: string | undefined;
}

/**
 * The Git source settings for an environment.
 *
 * @public
 */
export interface EnvironmentGitSource {
  /**
   * The branch name patterns that trigger a deployment.
   *
   * @public
   */
  BranchMatchPatterns: string[] | undefined;

  /**
   * The Git events that trigger a deployment.
   *
   * @public
   */
  DeploymentTriggerEvents?: DeploymentTriggerEvent[] | undefined;
}

/**
 * The source configuration for an environment.
 *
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
   * The Git source information.
   *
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
 * The Amazon CloudWatch Logs delivery settings for AWS WAF logs.
 *
 * @public
 */
export interface WafCloudWatchLogsDeliveryConfig {
  /**
   * The status of the resource.
   *
   * @public
   */
  Status: WafCloudWatchLogsDeliveryStatus | undefined;

  /**
   * The percentage of requests to log.
   *
   * @public
   */
  SamplingRate?: number | undefined;

  /**
   * The scope that the setting applies to.
   *
   * @public
   */
  Scope?: WafLogScope | undefined;

  /**
   * The Amazon Resource Name (ARN) of the Amazon CloudWatch Logs log group.
   *
   * @public
   */
  LogGroupArn?: string | undefined;
}

/**
 * The Amazon S3 delivery settings for AWS WAF logs.
 *
 * @public
 */
export interface WafS3DeliveryConfig {
  /**
   * The status of the resource.
   *
   * @public
   */
  Status: WafS3DeliveryStatus | undefined;

  /**
   * The percentage of requests to log.
   *
   * @public
   */
  SamplingRate?: number | undefined;

  /**
   * The scope that the setting applies to.
   *
   * @public
   */
  Scope?: WafLogScope | undefined;

  /**
   * The Amazon Resource Name (ARN) of the Amazon S3 bucket.
   *
   * @public
   */
  BucketArn?: string | undefined;
}

/**
 * The AWS WAF log delivery settings for an environment.
 *
 * @public
 */
export interface WafLogConfig {
  /**
   * The Amazon CloudWatch Logs delivery settings.
   *
   * @public
   */
  CloudWatchLogsConfig?: WafCloudWatchLogsDeliveryConfig | undefined;

  /**
   * The Amazon S3 delivery settings.
   *
   * @public
   */
  S3Config?: WafS3DeliveryConfig | undefined;
}

/**
 * The web hosting settings for an environment.
 *
 * @public
 */
export interface EnvironmentWebConfig {
  /**
   * The access log delivery settings.
   *
   * @public
   */
  AccessLogConfig?: AccessLogConfig | undefined;

  /**
   * The alias routing settings for the environment.
   *
   * @public
   */
  EnvironmentAliasConfig?: EnvironmentAliasConfig | undefined;

  /**
   * The version skew protection settings.
   *
   * @public
   */
  SkewProtectionConfig?: SkewProtectionConfig | undefined;
}

/**
 * @public
 */
export interface GetEnvironmentResponse {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the environment.
   *
   * @public
   */
  EnvironmentArn: string | undefined;

  /**
   * The type of the environment.
   *
   * @public
   */
  Type: EnvironmentType | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM role for the environment.
   *
   * @public
   */
  EnvironmentRoleArn: string | undefined;

  /**
   * The permission mode for the environment's IAM role.
   *
   * @public
   */
  EnvironmentRolePermissionMode?: EnvironmentRolePermissionMode | undefined;

  /**
   * The source configuration for the environment.
   *
   * @public
   */
  SourceConfig?: EnvironmentSourceConfig | undefined;

  /**
   * A list of the environment's AWS WAF log configurations. Omitted when the environment has no WAF log configuration.
   *
   * @public
   */
  WafLogConfigs?: WafLogConfig[] | undefined;

  /**
   * The gradual rollout settings.
   *
   * @public
   */
  GradualRolloutConfig?: GradualRolloutConfig | undefined;

  /**
   * The web hosting settings for the environment.
   *
   * @public
   */
  Web?: EnvironmentWebConfig | undefined;

  /**
   * The backend settings for the environment. Database is present only when the app has a backend. Auth is present whenever it is stored.
   *
   * @public
   */
  Backend?: EnvironmentBackend | undefined;

  /**
   * The VPC network configuration for the environment.
   *
   * @public
   */
  NetworkConfig?: EnvironmentNetworkConfig | undefined;

  /**
   * The time at which the environment was created. The value is in ISO-8601 format.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The time at which the environment was last updated. The value is in ISO-8601 format.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListDeploymentsForEnvironmentRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The maximum number of results to return in a single response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Summary information for a deployment.
 *
 * @public
 */
export interface DeploymentSummary {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName?: string | undefined;

  /**
   * The ID of the deployment.
   *
   * @public
   */
  DeploymentId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the deployment.
   *
   * @public
   */
  DeploymentArn: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The status of the deployment.
   *
   * @public
   */
  Status: DeploymentStatus | undefined;

  /**
   * The source configuration for the deployment.
   *
   * @public
   */
  SourceConfig?: DeploymentSourceConfig | undefined;

  /**
   * The description of the deployment.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The fully qualified domain name.
   *
   * @public
   */
  DomainName?: string | undefined;

  /**
   * The time at which the deployment was created. The value is in ISO-8601 format.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The time at which processing started. The value is in ISO-8601 format.
   *
   * @public
   */
  StartedAt?: Date | undefined;

  /**
   * The time at which processing ended. The value is in ISO-8601 format.
   *
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * The time at which the deployment expired. The value is in ISO-8601 format.
   *
   * @public
   */
  ExpiredAt?: Date | undefined;

  /**
   * The reason for the status.
   *
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * A code that identifies the reason for the status.
   *
   * @public
   */
  StatusReasonCode?: DeploymentStatusReasonCode | undefined;

  /**
   * The name of the branch that the deployment ran against.
   *
   * @public
   */
  BranchName?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the branch that the deployment ran against.
   *
   * @public
   */
  BranchArn?: string | undefined;
}

/**
 * @public
 */
export interface ListDeploymentsForEnvironmentResponse {
  /**
   * The deployments.
   *
   * @public
   */
  Deployments: DeploymentSummary[] | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListEnvironmentsRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The maximum number of results to return in a single response.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * Summary information about the backend settings for an environment.
 *
 * @public
 */
export interface EnvironmentBackendSummary {
  /**
   * The delivery settings for the environment's database logs.
   *
   * @public
   */
  DatabaseLogConfig?: DatabaseLogConfig | undefined;
}

/**
 * Summary of the web hosting settings for an environment.
 *
 * @public
 */
export interface EnvironmentWebConfigSummary {
  /**
   * The access log delivery settings.
   *
   * @public
   */
  AccessLogConfig?: AccessLogConfig | undefined;
}

/**
 * Summary information for an environment.
 *
 * @public
 */
export interface EnvironmentSummary {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the environment.
   *
   * @public
   */
  EnvironmentArn: string | undefined;

  /**
   * The type of the environment.
   *
   * @public
   */
  Type: EnvironmentType | undefined;

  /**
   * The source configuration for the environment.
   *
   * @public
   */
  SourceConfig?: EnvironmentSourceConfig | undefined;

  /**
   * A list of the environment's AWS WAF log configurations. Omitted when the environment has no WAF log configuration.
   *
   * @public
   */
  WafLogConfigs?: WafLogConfig[] | undefined;

  /**
   * The web hosting settings for the environment.
   *
   * @public
   */
  Web?: EnvironmentWebConfigSummary | undefined;

  /**
   * The backend log settings for the environment. Present only when the app has a backend.
   *
   * @public
   */
  Backend?: EnvironmentBackendSummary | undefined;

  /**
   * The time at which the environment was created. The value is in ISO-8601 format.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The time at which the environment was last updated. The value is in ISO-8601 format.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListEnvironmentsResponse {
  /**
   * The environments.
   *
   * @public
   */
  Environments: EnvironmentSummary[] | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListEnvironmentVariablesRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The maximum number of results to return in a single response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListEnvironmentVariablesResponse {
  /**
   * The environment variables.
   *
   * @public
   */
  EnvironmentVariables: EnvironmentVariableOutput[] | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * An environment variable to set.
 *
 * @public
 */
export interface EnvironmentVariableInput {
  /**
   * The key of the environment variable.
   *
   * @public
   */
  Key: string | undefined;

  /**
   * The value of the environment variable.
   *
   * @public
   */
  Value: string | undefined;

  /**
   * The type of the environment.
   *
   * @public
   */
  Type: EnvironmentVariableType | undefined;

  /**
   * An optional comment describing the environment variable.
   *
   * @public
   */
  Comment?: string | undefined;

  /**
   * The scope where the environment variable is available. Valid values are BUILD, RUNTIME, BACKEND, and ALL. The default is ALL.
   *
   * @public
   */
  Scope?: EnvironmentVariableScope | undefined;
}

/**
 * @public
 */
export interface PutEnvironmentVariablesRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The environment variables.
   *
   * @public
   */
  EnvironmentVariables: EnvironmentVariableInput[] | undefined;
}

/**
 * @public
 */
export interface PutEnvironmentVariablesResponse {}

/**
 * The Amazon CloudWatch Logs delivery settings to apply to database logs. Amplify delivers the logs to a log group that it creates in
 * your account, named /aws/amplifygen3/app-name/environment-name/database-logs.
 *
 * @public
 */
export interface DatabaseCloudWatchLogsDeliveryConfigRequest {
  /**
   * Specifies whether to deliver database logs to CloudWatch Logs.
   *
   * @public
   */
  Status: DatabaseCloudWatchLogsDeliveryStatus | undefined;

  /**
   * The percentage of database log lines to deliver to CloudWatch Logs. When Status is ENABLED, specify a value from 1 to 100. When Status
   * is DISABLED, omit this or specify 0. If you omit this, the stored rate is used, or 100 if no rate is stored.
   *
   * @public
   */
  SamplingRate?: number | undefined;
}

/**
 * The Amazon S3 delivery settings to apply to database logs. Amplify delivers the logs to an S3 bucket in your account.
 *
 * @public
 */
export interface DatabaseS3DeliveryConfigRequest {
  /**
   * Specifies whether to deliver database logs to Amazon S3.
   *
   * @public
   */
  Status: DatabaseS3DeliveryStatus | undefined;

  /**
   * The percentage of database log lines to deliver to Amazon S3. When Status is ENABLED, specify a value from 1 to 100. When Status is
   * DISABLED, omit this or specify 0. If you omit this, the stored rate is used, or 100 if no rate is stored.
   *
   * @public
   */
  SamplingRate?: number | undefined;

  /**
   * The Amazon Resource Name (ARN) of the S3 bucket to deliver the database logs to. Required when Status is ENABLED, unless a bucket is
   * already stored. If you omit this, the stored bucket is used. If you specify a different bucket, delivery moves to that bucket.
   *
   * @public
   */
  BucketArn?: string | undefined;
}

/**
 * The delivery settings to apply to an environment's database logs. If you omit a destination, its stored settings are unchanged. For an
 * environment of an app with a backend, delivery to CloudWatch Logs is enabled at 100% by default, and delivery to Amazon S3 isn't set.
 *
 * @public
 */
export interface DatabaseLogConfigRequest {
  /**
   * The Amazon CloudWatch Logs delivery settings.
   *
   * @public
   */
  CloudWatchLogsConfig?: DatabaseCloudWatchLogsDeliveryConfigRequest | undefined;

  /**
   * The Amazon S3 delivery settings.
   *
   * @public
   */
  S3Config?: DatabaseS3DeliveryConfigRequest | undefined;
}

/**
 * The backend settings to update for an environment. If you omit a member, that setting is unchanged.
 *
 * @public
 */
export interface EnvironmentUpdateBackendRequest {
  /**
   * The authentication settings for the environment's backend, as a JSON document. If you omit this, the stored settings are unchanged.
   * Specify an empty JSON object (\{\}) to reset the settings to the defaults.
   *
   * @public
   */
  Auth?: string | undefined;

  /**
   * The database settings for the environment. If you omit this, the stored settings are unchanged. If you specify this, it replaces the
   * stored settings, so a member that you omit uses the plan's default. A value above the limit of the account's plan causes the next
   * deployment to fail, not this request, because the plan can change between the two.
   *
   * @public
   */
  Database?: DatabaseConfigRequest | undefined;

  /**
   * The delivery settings for the environment's database logs. If you omit this, the stored settings are unchanged. You can specify this
   * only when the app has a backend, unless the request only turns off delivery destinations.
   *
   * @public
   */
  DatabaseLogConfig?: DatabaseLogConfigRequest | undefined;
}

/**
 * The VPC network configuration to update for an environment.
 *
 * @public
 */
export interface EnvironmentUpdateNetworkConfigRequest {
  /**
   * The Amazon Resource Name (ARN) of the network connector used for VPC access during builds. Set an empty value to remove it.
   *
   * @public
   */
  BuildNetworkConnectorArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the network connector used for VPC access at runtime. Set an empty value to remove it.
   *
   * @public
   */
  ComputeNetworkConnectorArn?: string | undefined;
}

/**
 * Indicates that no source repository is configured.
 *
 * @public
 */
export interface NoSource {}

/**
 * The source configuration to update for an environment.
 *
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
   * The Git source information.
   *
   * @public
   */
  export interface GitSourceMember {
    GitSource: EnvironmentGitSourceRequest;
    NoSource?: never;
    $unknown?: never;
  }

  /**
   * Removes the configured source repository.
   *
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
 * The Amazon CloudWatch Logs delivery settings to apply for AWS WAF logs.
 *
 * @public
 */
export interface WafCloudWatchLogsDeliveryConfigRequest {
  /**
   * The status of the resource.
   *
   * @public
   */
  Status: WafCloudWatchLogsDeliveryStatus | undefined;

  /**
   * The percentage of requests to log.
   *
   * @public
   */
  SamplingRate?: number | undefined;

  /**
   * The scope that the setting applies to.
   *
   * @public
   */
  Scope?: WafLogScope | undefined;
}

/**
 * The Amazon S3 delivery settings to apply for AWS WAF logs.
 *
 * @public
 */
export interface WafS3DeliveryConfigRequest {
  /**
   * The status of the resource.
   *
   * @public
   */
  Status: WafS3DeliveryStatus | undefined;

  /**
   * The percentage of requests to log.
   *
   * @public
   */
  SamplingRate?: number | undefined;

  /**
   * The scope that the setting applies to.
   *
   * @public
   */
  Scope?: WafLogScope | undefined;

  /**
   * The Amazon Resource Name (ARN) of the Amazon S3 bucket. If you specify a different bucket while S3 delivery is enabled, delivery moves
   * to that bucket. Logs written during the move may be lost.
   *
   * @public
   */
  BucketArn?: string | undefined;
}

/**
 * The AWS WAF log delivery settings to apply to an environment.
 *
 * @public
 */
export interface WafLogConfigRequest {
  /**
   * The Amazon CloudWatch Logs delivery settings.
   *
   * @public
   */
  CloudWatchLogsConfig?: WafCloudWatchLogsDeliveryConfigRequest | undefined;

  /**
   * The Amazon S3 delivery settings.
   *
   * @public
   */
  S3Config?: WafS3DeliveryConfigRequest | undefined;
}

/**
 * The web hosting settings to update for an environment.
 *
 * @public
 */
export interface EnvironmentUpdateWebConfigRequest {
  /**
   * The access log delivery settings.
   *
   * @public
   */
  AccessLogConfig?: AccessLogConfigRequest | undefined;

  /**
   * The alias routing settings for the environment.
   *
   * @public
   */
  EnvironmentAliasConfig?: EnvironmentAliasConfig | undefined;

  /**
   * The version skew protection settings.
   *
   * @public
   */
  SkewProtectionConfig?: SkewProtectionConfig | undefined;
}

/**
 * @public
 */
export interface UpdateEnvironmentRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM role for the environment.
   *
   * @public
   */
  EnvironmentRoleArn?: string | undefined;

  /**
   * The permission mode for the environment's IAM role.
   *
   * @public
   */
  EnvironmentRolePermissionMode?: EnvironmentRolePermissionMode | undefined;

  /**
   * The source configuration for the environment.
   *
   * @public
   */
  SourceConfig?: EnvironmentUpdateSourceConfigRequest | undefined;

  /**
   * A list of the environment's AWS WAF log configurations.
   *
   * @public
   */
  WafLogConfigs?: WafLogConfigRequest[] | undefined;

  /**
   * The gradual rollout settings.
   *
   * @public
   */
  GradualRolloutConfig?: GradualRolloutConfig | undefined;

  /**
   * The web hosting settings for the environment.
   *
   * @public
   */
  Web?: EnvironmentUpdateWebConfigRequest | undefined;

  /**
   * The backend settings for the environment. You can specify Auth and Database only when the app has a backend. An app without a backend
   * can specify this only to turn off backend log delivery. If you omit a member, that setting is unchanged.
   *
   * @public
   */
  Backend?: EnvironmentUpdateBackendRequest | undefined;

  /**
   * The VPC network configuration for the environment.
   *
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
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;
}

/**
 * The usage across all of a backend's branch databases, including branches that were deleted.
 *
 * @public
 */
export interface BackendDatabaseUsage {
  /**
   * The time at which any of the backend's databases was last used, either by a new connection or by load on an existing connection. An
   * open idle connection doesn't count as use. The value lags by a few minutes and is in ISO-8601 format. Absent when it isn't reported.
   *
   * @public
   */
  LastUsedAt?: Date | undefined;

  /**
   * The backend capacity unit hours (BCU-hours) that the backend's databases used in the current calendar month (UTC), across all branches.
   * The value is 0 when the databases used none this month, resets to 0 at 00:00 UTC on the first day of each month, and lags actual use by
   * about one hour. Only the Basic plan has a per-backend allowance that this value is compared with.
   *
   * @public
   */
  MonthlyBackendCapacityUnitHours?: number | undefined;
}

/**
 * The backend settings for an app, with defaults applied.
 *
 * @public
 */
export interface AppBackend {
  /**
   * The directory that contains the migration files, relative to the root of the source.
   *
   * @public
   */
  MigrationsDirectory?: string | undefined;

  /**
   * The status of the app's backend. The backend is created asynchronously, so wait until the status is READY before you deploy. Absent
   * when the status can't be read. An absent status doesn't indicate a failure.
   *
   * @public
   */
  Status?: BackendStatus | undefined;

  /**
   * The usage of the backend's databases. Absent when the usage can't be read.
   *
   * @public
   */
  DatabaseUsage?: BackendDatabaseUsage | undefined;
}

/**
 * The GitHub source repository settings for a Gen 3 app.
 *
 * @public
 */
export interface AppGitHubSource {
  /**
   * The URL of the source repository.
   *
   * @public
   */
  RepositoryUrl: string | undefined;
}

/**
 * The GitLab source repository settings for a Gen 3 app.
 *
 * @public
 */
export interface AppGitLabSource {
  /**
   * The URL of the source repository.
   *
   * @public
   */
  RepositoryUrl: string | undefined;

  /**
   * The owner of the repository in the Git provider.
   *
   * @public
   */
  Owner: string | undefined;
}

/**
 * The source repository configuration for a Gen 3 app.
 *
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
   * The GitHub source repository settings.
   *
   * @public
   */
  export interface GitHubSourceMember {
    GitHubSource: AppGitHubSource;
    GitLabSource?: never;
    $unknown?: never;
  }

  /**
   * The GitLab source repository settings.
   *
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
 * The AWS WAF web ACL association settings for a Gen 3 app.
 *
 * @public
 */
export interface WafConfig {
  /**
   * The Amazon Resource Name (ARN) of the AWS WAF web ACL.
   *
   * @public
   */
  WebAclArn?: string | undefined;

  /**
   * The status of the AWS WAF web ACL association.
   *
   * @public
   */
  WafStatus?: WafStatus | undefined;

  /**
   * A human-readable explanation of the status. Present when WafStatus is ASSOCIATION_FAILED or DISASSOCIATION_FAILED.
   *
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * A code that identifies the reason for the status. Present when WafStatus is ASSOCIATION_FAILED or DISASSOCIATION_FAILED.
   *
   * @public
   */
  StatusReasonCode?: WafStatusReasonCode | undefined;
}

/**
 * The build settings for a Gen 3 app.
 *
 * @public
 */
export interface AppBuildConfig {
  /**
   * The command that installs dependencies during the build.
   *
   * @public
   */
  InstallCommand: string | undefined;

  /**
   * The command that builds the application.
   *
   * @public
   */
  BuildCommand: string | undefined;

  /**
   * The directory in the repository that contains the application source.
   *
   * @public
   */
  RootDirectory?: string | undefined;

  /**
   * The directory that contains the build output to deploy.
   *
   * @public
   */
  OutputDirectory: string | undefined;
}

/**
 * The web hosting settings for a Gen 3 app.
 *
 * @public
 */
export interface AppWebConfig {
  /**
   * The build settings.
   *
   * @public
   */
  BuildConfig: AppBuildConfig | undefined;
}

/**
 * @public
 */
export interface GetAppResponse {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the app.
   *
   * @public
   */
  AppArn: string | undefined;

  /**
   * The source configuration for the app.
   *
   * @public
   */
  SourceConfig?: AppSourceConfig | undefined;

  /**
   * The web hosting settings for the app.
   *
   * @public
   */
  Web?: AppWebConfig | undefined;

  /**
   * The backend settings for the app. Present only when the app has a backend.
   *
   * @public
   */
  Backend?: AppBackend | undefined;

  /**
   * A list of the app's AWS WAF configurations. Omitted when the app has no web ACL association.
   *
   * @public
   */
  WafConfigs?: WafConfig[] | undefined;

  /**
   * The time at which the app was created. The value is in ISO-8601 format.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The time at which the app was last updated. The value is in ISO-8601 format.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListAppsRequest {
  /**
   * The maximum number of results to return in a single response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Summary information for a Gen 3 app.
 *
 * @public
 */
export interface AppSummary {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the app.
   *
   * @public
   */
  AppArn: string | undefined;

  /**
   * The source configuration for the app.
   *
   * @public
   */
  SourceConfig?: AppSourceConfig | undefined;

  /**
   * The time at which the app was created. The value is in ISO-8601 format.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The time at which the app was last updated. The value is in ISO-8601 format.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListAppsResponse {
  /**
   * The Gen 3 apps.
   *
   * @public
   */
  Apps: AppSummary[] | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDeploymentsForAppRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The maximum number of results to return in a single response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDeploymentsForAppResponse {
  /**
   * The deployments.
   *
   * @public
   */
  Deployments: DeploymentSummary[] | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ResumeBackendRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;
}

/**
 * @public
 */
export interface ResumeBackendResponse {
  /**
   * The status of the backend after the request. The status is RESUMING, or PAUSING if a pause is still in progress. In that case, the
   * resume starts after the pause finishes.
   *
   * @public
   */
  Status: BackendStatus | undefined;
}

/**
 * The GitHub source repository settings to update for a Gen 3 app.
 *
 * @public
 */
export interface AppUpdateGitHubSourceRequest {
  /**
   * The URL of the source repository.
   *
   * @public
   */
  RepositoryUrl: string | undefined;
}

/**
 * The GitLab source repository settings to update for a Gen 3 app.
 *
 * @public
 */
export interface AppUpdateGitLabSourceRequest {
  /**
   * The URL of the source repository.
   *
   * @public
   */
  RepositoryUrl: string | undefined;

  /**
   * The owner of the repository in the Git provider.
   *
   * @public
   */
  Owner: string | undefined;
}

/**
 * The source repository configuration to update for a Gen 3 app.
 *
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
   * The GitHub source repository settings.
   *
   * @public
   */
  export interface GitHubSourceMember {
    GitHubSource: AppUpdateGitHubSourceRequest;
    GitLabSource?: never;
    NoSource?: never;
    $unknown?: never;
  }

  /**
   * The GitLab source repository settings.
   *
   * @public
   */
  export interface GitLabSourceMember {
    GitHubSource?: never;
    GitLabSource: AppUpdateGitLabSourceRequest;
    NoSource?: never;
    $unknown?: never;
  }

  /**
   * Removes the configured source repository.
   *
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
 * The build settings to update for a Gen 3 app.
 *
 * @public
 */
export interface AppUpdateBuildConfigRequest {
  /**
   * The command that installs dependencies during the build.
   *
   * @public
   */
  InstallCommand?: string | undefined;

  /**
   * The command that builds the application.
   *
   * @public
   */
  BuildCommand?: string | undefined;

  /**
   * The directory in the repository that contains the application source.
   *
   * @public
   */
  RootDirectory?: string | undefined;

  /**
   * The directory that contains the build output to deploy.
   *
   * @public
   */
  OutputDirectory?: string | undefined;
}

/**
 * The web hosting settings to update for a Gen 3 app.
 *
 * @public
 */
export interface AppUpdateWebConfigRequest {
  /**
   * The build settings.
   *
   * @public
   */
  BuildConfig?: AppUpdateBuildConfigRequest | undefined;
}

/**
 * @public
 */
export interface UpdateAppRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The source configuration for the app.
   *
   * @public
   */
  SourceConfig?: AppUpdateSourceConfigRequest | undefined;

  /**
   * The web hosting settings for the app.
   *
   * @public
   */
  Web?: AppUpdateWebConfigRequest | undefined;

  /**
   * The backend settings for the app. Specify this to add a backend to an app that doesn't have one. For an app that already has a backend,
   * you can change only the migrations directory. Omit this to leave the backend unchanged.
   *
   * @public
   */
  Backend?: AppBackendRequest | undefined;
}

/**
 * @public
 */
export interface UpdateAppResponse {}

/**
 * An app whose usage of a per-app limit exceeds the target plan's limit.
 *
 * @public
 */
export interface AppLimit {
  /**
   * The Amazon Resource Name (ARN) of the app.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The AWS Region of the app.
   *
   * @public
   */
  Region: string | undefined;

  /**
   * The app's current usage.
   *
   * @public
   */
  Current: number | undefined;

  /**
   * The target plan's limit for each app.
   *
   * @public
   */
  TargetLimit: number | undefined;
}

/**
 * The configuration for an Amazon Bedrock integration resource.
 *
 * @public
 */
export interface BedrockConfiguration {
  /**
   * The AWS Region of the resource.
   *
   * @public
   */
  RegionName: string | undefined;

  /**
   * The ID of the Amazon Bedrock model.
   *
   * @public
   */
  ModelId?: string | undefined;
}

/**
 * Summary information for an environment that uses a network connector.
 *
 * @public
 */
export interface ConnectorReferenceSummary {
  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the environment.
   *
   * @public
   */
  EnvironmentArn: string | undefined;

  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the app.
   *
   * @public
   */
  AppArn: string | undefined;

  /**
   * The connection types used by the environment.
   *
   * @public
   */
  ConnectionTypes: ConnectionType[] | undefined;
}

/**
 * An environment variable to set for an integration.
 *
 * @public
 */
export interface IntegrationEnvironmentVariableInput {
  /**
   * The key of the environment variable.
   *
   * @public
   */
  Key: string | undefined;

  /**
   * An alternate key to expose the environment variable under in your environment.
   *
   * @public
   */
  KeyOverride?: string | undefined;

  /**
   * The value of the environment variable.
   *
   * @public
   */
  Value?: string | undefined;

  /**
   * The type of the environment variable.
   *
   * @public
   */
  Type?: EnvironmentVariableType | undefined;
}

/**
 * The configuration for a custom integration resource that you bring to the integration.
 *
 * @public
 */
export interface CustomConfiguration {
  /**
   * The Amazon Resource Name (ARN) of the resource.
   *
   * @public
   */
  ResourceArn?: string | undefined;
}

/**
 * The configuration for an Amazon Aurora DSQL integration resource.
 *
 * @public
 */
export interface DsqlConfiguration {
  /**
   * The Amazon Resource Name (ARN) of the Amazon Aurora DSQL cluster.
   *
   * @public
   */
  ClusterArn: string | undefined;

  /**
   * The database user to connect as.
   *
   * @public
   */
  DatabaseUser: string | undefined;
}

/**
 * The configuration for an Amazon S3 integration resource.
 *
 * @public
 */
export interface S3Configuration {
  /**
   * The Amazon Resource Name (ARN) of the Amazon S3 bucket.
   *
   * @public
   */
  BucketArn: string | undefined;
}

/**
 * The resource configuration for an integration.
 *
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
   * The Amazon S3 integration resource configuration.
   *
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
   * The Amazon Aurora DSQL integration resource configuration.
   *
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
   * The Amazon Bedrock integration resource configuration.
   *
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
   * The custom integration resource configuration.
   *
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
   * The name of the integration.
   *
   * @public
   */
  IntegrationName: string | undefined;

  /**
   * The ID of the integration type.
   *
   * @public
   */
  IntegrationTypeId: string | undefined;

  /**
   * The resource configuration for the integration.
   *
   * @public
   */
  ResourceConfiguration?: ResourceConfiguration | undefined;

  /**
   * The tags to apply to the resource.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * The environment variables.
   *
   * @public
   */
  EnvironmentVariables?: IntegrationEnvironmentVariableInput[] | undefined;
}

/**
 * @public
 */
export interface CreateIntegrationConfigurationResponse {
  /**
   * The Amazon Resource Name (ARN) of the integration configuration.
   *
   * @public
   */
  IntegrationArn: string | undefined;
}

/**
 * @public
 */
export interface CreateIntegrationConnectionRequest {
  /**
   * The Amazon Resource Name (ARN) of the integration configuration to connect.
   *
   * @public
   */
  IntegrationArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the environment to connect the integration to.
   *
   * @public
   */
  EnvironmentArn: string | undefined;
}

/**
 * @public
 */
export interface CreateIntegrationConnectionResponse {
  /**
   * The ID of the integration connection.
   *
   * @public
   */
  ConnectionId: string | undefined;

  /**
   * The name of the integration.
   *
   * @public
   */
  IntegrationName: string | undefined;
}

/**
 * @public
 */
export interface CreateNetworkConnectorRequest {
  /**
   * The name of the network connector.
   *
   * @public
   */
  NetworkConnectorName: string | undefined;

  /**
   * The IDs of the subnets for the network connector. The network connector uses the virtual private cloud (VPC) that the subnets belong
   * to.
   *
   * @public
   */
  SubnetIds: string[] | undefined;

  /**
   * The IDs of the security groups for the network connector.
   *
   * @public
   */
  SecurityGroupIds: string[] | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM role for the network connector.
   *
   * @public
   */
  NetworkConnectorRoleArn: string | undefined;

  /**
   * The tags to apply to the resource.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateNetworkConnectorResponse {
  /**
   * The status of the network connector.
   *
   * @public
   */
  Status: NetworkConnectorStatus | undefined;
}

/**
 * The .zip file upload information to use for a source upload.
 *
 * @public
 */
export interface ZipUploadRequest {
  /**
   * The digest of the uploaded .zip file.
   *
   * @public
   */
  Digest: string | undefined;
}

/**
 * @public
 */
export interface CreateSourceUploadRequest {
  /**
   * The .zip file to upload as the source.
   *
   * @public
   */
  ZipUpload: ZipUploadRequest | undefined;
}

/**
 * The .zip file upload information for a source upload.
 *
 * @public
 */
export interface ZipUpload {
  /**
   * The digest of the uploaded .zip file.
   *
   * @public
   */
  Digest: string | undefined;

  /**
   * The presigned URL to upload the .zip file to.
   *
   * @public
   */
  UploadUrl: string | undefined;

  /**
   * The time at which the URL expires. The value is in ISO-8601 format.
   *
   * @public
   */
  UrlExpiresAt: Date | undefined;
}

/**
 * @public
 */
export interface CreateSourceUploadResponse {
  /**
   * The ID of the source upload.
   *
   * @public
   */
  SourceUploadId: string | undefined;

  /**
   * The upload details, including the presigned URL for uploading the .zip file.
   *
   * @public
   */
  ZipUpload: ZipUpload | undefined;

  /**
   * The time at which the upload expires. The value is in ISO-8601 format.
   *
   * @public
   */
  UploadExpiresAt: Date | undefined;
}

/**
 * @public
 */
export interface DeleteGitConnectionRequest {
  /**
   * The Git provider.
   *
   * @public
   */
  Provider: GitProvider | undefined;

  /**
   * The account that the Git connection is for. The value depends on the provider:
   *
   * - For GitHub, specify the user or organization name.
   * - For GitLab, specify the user name.
   *
   * To get this value, call ListGitConnections.
   *
   * @public
   */
  Owner: string | undefined;
}

/**
 * @public
 */
export interface DeleteIdentityProviderConfigRequest {
  /**
   * The name of the app.
   *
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
   * The name of the integration.
   *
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
   * The ID of the integration connection.
   *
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
   * The name of the network connector.
   *
   * @public
   */
  NetworkConnectorName: string | undefined;
}

/**
 * @public
 */
export interface DeleteNetworkConnectorResponse {
  /**
   * The status of the network connector.
   *
   * @public
   */
  Status: NetworkConnectorStatus | undefined;
}

/**
 * @public
 */
export interface DeleteSourceUploadRequest {
  /**
   * The ID of the source upload.
   *
   * @public
   */
  SourceUploadId: string | undefined;
}

/**
 * @public
 */
export interface DisableAccessControlRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;
}

/**
 * @public
 */
export interface DisableAccessControlResponse {}

/**
 * Summary information for a domain association, including the app it belongs to.
 *
 * @public
 */
export interface DomainAssociationAccountSummary {
  /**
   * The fully qualified domain name.
   *
   * @public
   */
  DomainName: string | undefined;

  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The status of the domain association.
   *
   * @public
   */
  DomainStatus: DomainAssociationStatus | undefined;

  /**
   * The routing configuration for the domain.
   *
   * @public
   */
  Routing: Routing | undefined;
}

/**
 * @public
 */
export interface EnableAccessControlRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The scope that the access control configuration applies to.
   *
   * @public
   */
  Scope?: AccessControlScope | undefined;

  /**
   * The rule that determines which users are granted access.
   *
   * @public
   */
  Rule?: AccessControlRule | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface EnableAccessControlResponse {
  /**
   * The status of the access control configuration.
   *
   * @public
   */
  Status: AccessControlStatus | undefined;

  /**
   * The reason for the status.
   *
   * @public
   */
  StatusReason?: string | undefined;
}

/**
 * A file in a repository.
 *
 * @public
 */
export interface FileReference {
  /**
   * The path from the root of the repository, for example src/app/index.ts.
   *
   * @public
   */
  AbsolutePath: string | undefined;

  /**
   * The name relative to the folder that was listed, for example index.ts.
   *
   * @public
   */
  RelativePath: string | undefined;
}

/**
 * A folder in a repository.
 *
 * @public
 */
export interface FolderReference {
  /**
   * The path from the root of the repository, for example src/app.
   *
   * @public
   */
  AbsolutePath: string | undefined;

  /**
   * The name relative to the folder that was listed, for example app.
   *
   * @public
   */
  RelativePath: string | undefined;
}

/**
 * @public
 */
export interface GetAccessControlRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;
}

/**
 * @public
 */
export interface GetAccessControlResponse {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The type of identity provider.
   *
   * @public
   */
  ProviderType?: ProviderType | undefined;

  /**
   * The scope that the access control configuration applies to.
   *
   * @public
   */
  Scope?: AccessControlScope | undefined;

  /**
   * The rule that determines which users are granted access.
   *
   * @public
   */
  Rule?: AccessControlRule | undefined;

  /**
   * The status of the access control configuration.
   *
   * @public
   */
  Status: AccessControlStatus | undefined;

  /**
   * The reason for the status.
   *
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * The time at which access control was enabled for the environment.
   *
   * @public
   */
  EnabledAt?: Date | undefined;

  /**
   * The time at which the access control configuration was last updated. The value is in ISO-8601 format.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetApiKeyRequest {
  /**
   * The Amazon Resource Name (ARN) of the branch that the API key belongs to.
   *
   * @public
   */
  BranchArn: string | undefined;

  /**
   * The ID of the API key to return.
   *
   * @public
   */
  ApiKeyId: string | undefined;
}

/**
 * @public
 */
export interface GetApiKeyResponse {
  /**
   * The value of the API key. The key value is a credential. Store it securely and don't log it.
   *
   * @public
   */
  ApiKey: string | undefined;

  /**
   * The ID of the API key. Use the ID to identify the key when you list or revoke keys.
   *
   * @public
   */
  ApiKeyId: string | undefined;

  /**
   * The time at which the API key was created. The value is in ISO-8601 format.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The status of the API key.
   *
   * @public
   */
  Status: ApiKeyStatus | undefined;

  /**
   * The time at which the API key was last updated. The value is in ISO-8601 format. For a key that was never updated, this is the same as
   * the creation time.
   *
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface GetEnvironmentsForNetworkConnectorRequest {
  /**
   * The name of the network connector.
   *
   * @public
   */
  NetworkConnectorName: string | undefined;

  /**
   * The maximum number of results to return in a single response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetEnvironmentsForNetworkConnectorResponse {
  /**
   * The environments that use the network connector.
   *
   * @public
   */
  ConnectorReferences: ConnectorReferenceSummary[] | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetFileRequest {
  /**
   * The Git provider.
   *
   * @public
   */
  Provider: GitProvider | undefined;

  /**
   * The account that the Git connection is for. The value depends on the provider:
   *
   * - For GitHub, specify the user or organization name.
   * - For GitLab, specify the user name.
   *
   * To get this value, call ListGitConnections.
   *
   * @public
   */
  Owner: string | undefined;

  /**
   * The name of the repository, which is the last segment of RepositoryPath.
   *
   * @public
   */
  RepositoryName?: string | undefined;

  /**
   * The full path of the repository in the Git provider, for example my-org/my-app. GitLab paths can include subgroups, for example
   * my-group/subgroup/my-app. To get this value, call ListRepositories.
   *
   * @public
   */
  RepositoryPath: string | undefined;

  /**
   * The path of the file, relative to the root of the repository, for example package.json.
   *
   * @public
   */
  FilePath: string | undefined;

  /**
   * The name of the branch to read from.
   *
   * @public
   */
  Branch: string | undefined;
}

/**
 * @public
 */
export interface GetFileResponse {
  /**
   * The path of the file that was returned.
   *
   * @public
   */
  FilePath: string | undefined;

  /**
   * The contents of the file.
   *
   * @public
   */
  Content: Uint8Array | undefined;

  /**
   * The Git object ID (blob SHA) of the file's contents. It changes whenever the file's contents change.
   *
   * @public
   */
  Sha: string | undefined;

  /**
   * The size of the file, in bytes.
   *
   * @public
   */
  Size: number | undefined;
}

/**
 * @public
 */
export interface GetFolderRequest {
  /**
   * The Git provider.
   *
   * @public
   */
  Provider: GitProvider | undefined;

  /**
   * The account that the Git connection is for. The value depends on the provider:
   *
   * - For GitHub, specify the user or organization name.
   * - For GitLab, specify the user name.
   *
   * To get this value, call ListGitConnections.
   *
   * @public
   */
  Owner: string | undefined;

  /**
   * The name of the repository, which is the last segment of RepositoryPath.
   *
   * @public
   */
  RepositoryName?: string | undefined;

  /**
   * The full path of the repository in the Git provider, for example my-org/my-app. GitLab paths can include subgroups, for example
   * my-group/subgroup/my-app. To get this value, call ListRepositories.
   *
   * @public
   */
  RepositoryPath: string | undefined;

  /**
   * The path of the folder, relative to the root of the repository, for example src/app. To list the root of the repository, use /.
   *
   * @public
   */
  FolderPath: string | undefined;

  /**
   * The name of the branch to read from.
   *
   * @public
   */
  Branch: string | undefined;
}

/**
 * @public
 */
export interface GetFolderResponse {
  /**
   * The path of the folder that was listed.
   *
   * @public
   */
  FolderPath: string | undefined;

  /**
   * The folders directly inside the folder.
   *
   * @public
   */
  SubFolders: FolderReference[] | undefined;

  /**
   * The files directly inside the folder.
   *
   * @public
   */
  Files: FileReference[] | undefined;
}

/**
 * @public
 */
export interface GetIdentityProviderConfigRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;
}

/**
 * The IAM Identity Center settings for an identity provider.
 *
 * @public
 */
export interface IamIdentityCenterConfig {
  /**
   * The Amazon Resource Name (ARN) of the IAM Identity Center instance.
   *
   * @public
   */
  InstanceArn?: string | undefined;

  /**
   * The ID of the IAM Identity Center group that is granted access.
   *
   * @public
   */
  GroupId?: string | undefined;
}

/**
 * The OpenID Connect (OIDC) settings for an identity provider.
 *
 * @public
 */
export interface OidcConfigOutput {
  /**
   * The issuer URL for the OpenID Connect (OIDC) provider.
   *
   * @public
   */
  IssuerUrl?: string | undefined;

  /**
   * The client ID for the identity provider.
   *
   * @public
   */
  ClientId?: string | undefined;

  /**
   * The type of token used to authorize requests.
   *
   * @public
   */
  TokenType?: AccessControlTokenType | undefined;

  /**
   * The validations applied to tokens.
   *
   * @public
   */
  TokenValidations?: string[] | undefined;

  /**
   * The authorization endpoint of the OpenID Connect (OIDC) provider.
   *
   * @public
   */
  AuthorizationEndpoint?: string | undefined;

  /**
   * The token endpoint of the OpenID Connect (OIDC) provider.
   *
   * @public
   */
  TokenEndpoint?: string | undefined;

  /**
   * The OAuth grant type used to obtain tokens.
   *
   * @public
   */
  GrantType?: AccessControlGrantType | undefined;

  /**
   * The strategy used to obtain refresh tokens.
   *
   * @public
   */
  RefreshTokenStrategy?: RefreshTokenStrategy | undefined;

  /**
   * Additional parameters to include in the authorization request.
   *
   * @public
   */
  AuthorizeRequestParams?: Record<string, string> | undefined;

  /**
   * Additional parameters to include in the token request.
   *
   * @public
   */
  TokenRequestParams?: Record<string, string> | undefined;
}

/**
 * The identity provider configuration for a Gen 3 app.
 *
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
   * The OpenID Connect (OIDC) settings.
   *
   * @public
   */
  export interface OidcMember {
    Oidc: OidcConfigOutput;
    IamIdentityCenter?: never;
    $unknown?: never;
  }

  /**
   * The IAM Identity Center settings.
   *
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
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the identity provider.
   *
   * @public
   */
  IdentityProviderName: string | undefined;

  /**
   * The identity provider configuration.
   *
   * @public
   */
  IdentityProviderConfig: IdentityProviderConfig | undefined;

  /**
   * The status of the identity provider configuration.
   *
   * @public
   */
  Status: IdentityProviderStatus | undefined;

  /**
   * The reason for the status.
   *
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * The time at which the identity provider configuration was created. The value is in ISO-8601 format.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The time at which the identity provider configuration was last updated. The value is in ISO-8601 format.
   *
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface GetIntegrationConfigurationRequest {
  /**
   * The name of the integration.
   *
   * @public
   */
  IntegrationName: string | undefined;
}

/**
 * An environment variable provided by an integration.
 *
 * @public
 */
export interface IntegrationEnvironmentVariable {
  /**
   * The key of the environment variable.
   *
   * @public
   */
  Key: string | undefined;

  /**
   * An alternate key to expose the environment variable under in your environment.
   *
   * @public
   */
  KeyOverride?: string | undefined;

  /**
   * The value of the environment variable. Omitted for secrets.
   *
   * @public
   */
  Value?: string | undefined;

  /**
   * The type of the environment variable.
   *
   * @public
   */
  Type?: EnvironmentVariableType | undefined;
}

/**
 * @public
 */
export interface GetIntegrationConfigurationResponse {
  /**
   * The name of the integration.
   *
   * @public
   */
  IntegrationName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the integration.
   *
   * @public
   */
  IntegrationArn: string | undefined;

  /**
   * The ID of the integration type.
   *
   * @public
   */
  IntegrationTypeId: string | undefined;

  /**
   * The resource configuration for the integration.
   *
   * @public
   */
  ResourceConfiguration?: ResourceConfiguration | undefined;

  /**
   * The time at which the integration configuration was created. The value is in ISO-8601 format.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The time at which the integration configuration was last updated. The value is in ISO-8601 format.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;

  /**
   * The environment variables.
   *
   * @public
   */
  EnvironmentVariables: IntegrationEnvironmentVariable[] | undefined;
}

/**
 * @public
 */
export interface GetIntegrationConnectionRequest {
  /**
   * The ID of the integration connection.
   *
   * @public
   */
  ConnectionId: string | undefined;
}

/**
 * @public
 */
export interface GetIntegrationConnectionResponse {
  /**
   * The ID of the integration connection.
   *
   * @public
   */
  ConnectionId: string | undefined;

  /**
   * The name of the integration.
   *
   * @public
   */
  IntegrationName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the integration.
   *
   * @public
   */
  IntegrationArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the environment.
   *
   * @public
   */
  EnvironmentArn: string | undefined;

  /**
   * The time at which the integration connection was created. The value is in ISO-8601 format.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The time at which the integration connection was last updated. The value is in ISO-8601 format.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetNetworkConnectorRequest {
  /**
   * The name of the network connector.
   *
   * @public
   */
  NetworkConnectorName: string | undefined;
}

/**
 * @public
 */
export interface GetNetworkConnectorResponse {
  /**
   * The name of the network connector.
   *
   * @public
   */
  NetworkConnectorName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the network connector.
   *
   * @public
   */
  NetworkConnectorArn: string | undefined;

  /**
   * The IDs of the subnets.
   *
   * @public
   */
  SubnetIds: string[] | undefined;

  /**
   * The IDs of the security groups.
   *
   * @public
   */
  SecurityGroupIds: string[] | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM role for the network connector.
   *
   * @public
   */
  NetworkConnectorRoleArn: string | undefined;

  /**
   * The status of the network connector.
   *
   * @public
   */
  Status: NetworkConnectorStatus | undefined;

  /**
   * The reason for the status.
   *
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * The time at which the network connector was created. The value is in ISO-8601 format.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The time at which the network connector was last updated. The value is in ISO-8601 format.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetRestoreWindowRequest {
  /**
   * The Amazon Resource Name (ARN) of the production branch of the Production environment. Other branches can't be restored.
   *
   * @public
   */
  BranchArn: string | undefined;
}

/**
 * @public
 */
export interface GetRestoreWindowResponse {
  /**
   * The earliest time that you can restore the production branch to. Absent when no restore window is available yet.
   *
   * @public
   */
  EarliestRestorableTime?: Date | undefined;

  /**
   * The latest time that you can restore the production branch to. Absent when no restore window is available yet.
   *
   * @public
   */
  LatestRestorableTime?: Date | undefined;
}

/**
 * @public
 */
export interface GetSourceUploadRequest {
  /**
   * The ID of the source upload.
   *
   * @public
   */
  SourceUploadId: string | undefined;
}

/**
 * @public
 */
export interface GetSourceUploadResponse {
  /**
   * The ID of the source upload.
   *
   * @public
   */
  SourceUploadId: string | undefined;

  /**
   * The .zip file upload information.
   *
   * @public
   */
  ZipUpload: ZipUpload | undefined;

  /**
   * The time at which the source upload was created. The value is in ISO-8601 format.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The time at which the upload expires. The value is in ISO-8601 format.
   *
   * @public
   */
  UploadExpiresAt: Date | undefined;

  /**
   * The size of the source upload, in bytes.
   *
   * @public
   */
  SizeInBytes: number | undefined;
}

/**
 * A branch of a repository.
 *
 * @public
 */
export interface GitBranchSummary {
  /**
   * The name of the branch.
   *
   * @public
   */
  Name: string | undefined;
}

/**
 * A Git provider account that is connected to your AWS account.
 *
 * @public
 */
export interface GitConnectionSummary {
  /**
   * The Git provider.
   *
   * @public
   */
  Provider: GitProvider | undefined;

  /**
   * The account that the Git connection is for. The value depends on the provider:
   *
   * - For GitHub, this is the user or organization name.
   * - For GitLab, this is the user name.
   *
   * @public
   */
  Owner: string | undefined;
}

/**
 * The OpenID Connect (OIDC) settings for an identity provider.
 *
 * @public
 */
export interface OidcConfig {
  /**
   * The issuer URL for the OpenID Connect (OIDC) provider.
   *
   * @public
   */
  IssuerUrl: string | undefined;

  /**
   * The client ID for the identity provider.
   *
   * @public
   */
  ClientId: string | undefined;

  /**
   * The client secret for the identity provider.
   *
   * @public
   */
  ClientSecret: string | undefined;

  /**
   * The type of token used to authorize requests.
   *
   * @public
   */
  TokenType?: AccessControlTokenType | undefined;

  /**
   * The validations applied to tokens.
   *
   * @public
   */
  TokenValidations?: string[] | undefined;

  /**
   * The authorization endpoint of the OpenID Connect (OIDC) provider.
   *
   * @public
   */
  AuthorizationEndpoint?: string | undefined;

  /**
   * The token endpoint of the OpenID Connect (OIDC) provider.
   *
   * @public
   */
  TokenEndpoint?: string | undefined;

  /**
   * The OAuth grant type used to obtain tokens.
   *
   * @public
   */
  GrantType?: AccessControlGrantType | undefined;

  /**
   * The strategy used to obtain refresh tokens.
   *
   * @public
   */
  RefreshTokenStrategy?: RefreshTokenStrategy | undefined;

  /**
   * Additional parameters to include in the authorization request.
   *
   * @public
   */
  AuthorizeRequestParams?: Record<string, string> | undefined;

  /**
   * Additional parameters to include in the token request.
   *
   * @public
   */
  TokenRequestParams?: Record<string, string> | undefined;
}

/**
 * The identity provider configuration to apply to a Gen 3 app.
 *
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
   * The OpenID Connect (OIDC) settings.
   *
   * @public
   */
  export interface OidcMember {
    Oidc: OidcConfig;
    IamIdentityCenter?: never;
    $unknown?: never;
  }

  /**
   * The IAM Identity Center settings.
   *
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
   * The maximum number of results to return in a single response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Summary information for an integration configuration.
 *
 * @public
 */
export interface IntegrationConfigurationSummary {
  /**
   * The name of the integration.
   *
   * @public
   */
  IntegrationName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the integration.
   *
   * @public
   */
  IntegrationArn: string | undefined;

  /**
   * The ID of the integration type.
   *
   * @public
   */
  IntegrationTypeId: string | undefined;

  /**
   * The resource configuration for the integration.
   *
   * @public
   */
  ResourceConfiguration?: ResourceConfiguration | undefined;

  /**
   * The time at which the integration configuration was created. The value is in ISO-8601 format.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The time at which the integration configuration was last updated. The value is in ISO-8601 format.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;

  /**
   * The environment variables.
   *
   * @public
   */
  EnvironmentVariables: IntegrationEnvironmentVariable[] | undefined;
}

/**
 * @public
 */
export interface ListIntegrationConfigurationsResponse {
  /**
   * The integration configurations.
   *
   * @public
   */
  IntegrationConfigurations: IntegrationConfigurationSummary[] | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateIntegrationConfigurationRequest {
  /**
   * The name of the integration.
   *
   * @public
   */
  IntegrationName: string | undefined;

  /**
   * The ID of the integration type.
   *
   * @public
   */
  IntegrationTypeId?: string | undefined;

  /**
   * The resource configuration for the integration.
   *
   * @public
   */
  ResourceConfiguration?: ResourceConfiguration | undefined;

  /**
   * The environment variables.
   *
   * @public
   */
  EnvironmentVariables?: IntegrationEnvironmentVariableInput[] | undefined;

  /**
   * The keys of the environment variables to remove.
   *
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
   * The Amazon Resource Name (ARN) of the integration.
   *
   * @public
   */
  IntegrationArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the environment.
   *
   * @public
   */
  EnvironmentArn?: string | undefined;

  /**
   * The maximum number of results to return in a single response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Summary information for an integration connection.
 *
 * @public
 */
export interface IntegrationConnectionSummary {
  /**
   * The ID of the integration connection.
   *
   * @public
   */
  ConnectionId: string | undefined;

  /**
   * The name of the integration.
   *
   * @public
   */
  IntegrationName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the integration.
   *
   * @public
   */
  IntegrationArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the environment.
   *
   * @public
   */
  EnvironmentArn: string | undefined;

  /**
   * The time at which the integration connection was created. The value is in ISO-8601 format.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The time at which the integration connection was last updated. The value is in ISO-8601 format.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListIntegrationConnectionsResponse {
  /**
   * The integration connections.
   *
   * @public
   */
  IntegrationConnections: IntegrationConnectionSummary[] | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * An environment variable declared by an integration type.
 *
 * @public
 */
export interface IntegrationEnvironmentVariableDescriptor {
  /**
   * The key of the environment variable.
   *
   * @public
   */
  Key: string | undefined;
}

/**
 * An available integration type.
 *
 * @public
 */
export interface IntegrationType {
  /**
   * The ID of the integration.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The name of the resource.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The environment variables.
   *
   * @public
   */
  EnvironmentVariables: IntegrationEnvironmentVariableDescriptor[] | undefined;
}

/**
 * @public
 */
export interface ListAccessControlsRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The maximum number of results to return in a single response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAccessControlsResponse {
  /**
   * The access control configurations.
   *
   * @public
   */
  AccessControls: AccessControlSummary[] | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListApiKeysRequest {
  /**
   * The Amazon Resource Name (ARN) of the branch to list the API keys for.
   *
   * @public
   */
  BranchArn: string | undefined;

  /**
   * The status to filter by. If you specify a status, the response includes only the keys that have that status. If you omit this, the
   * response includes keys in every status.
   *
   * @public
   */
  Status?: ApiKeyStatus | undefined;

  /**
   * The maximum number of results to return in a single response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListApiKeysResponse {
  /**
   * The API keys for the branch. Each item includes the key's metadata, not its value.
   *
   * @public
   */
  ApiKeys: ApiKeySummary[] | undefined;

  /**
   * The pagination token to use to retrieve the next page of results. This value is null when there are no more results to return.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDomainAssociationsForAccountRequest {
  /**
   * The maximum number of results to return in a single response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDomainAssociationsForAccountResponse {
  /**
   * The domain associations.
   *
   * @public
   */
  DomainAssociations: DomainAssociationAccountSummary[] | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListGitBranchesRequest {
  /**
   * The Git provider.
   *
   * @public
   */
  Provider: GitProvider | undefined;

  /**
   * The account that the Git connection is for. The value depends on the provider:
   *
   * - For GitHub, specify the user or organization name.
   * - For GitLab, specify the user name.
   *
   * To get this value, call ListGitConnections.
   *
   * @public
   */
  Owner: string | undefined;

  /**
   * The name of the repository, which is the last segment of RepositoryPath.
   *
   * @public
   */
  RepositoryName?: string | undefined;

  /**
   * The full path of the repository in the Git provider, for example my-org/my-app. GitLab paths can include subgroups, for example
   * my-group/subgroup/my-app. To get this value, call ListRepositories.
   *
   * @public
   */
  RepositoryPath: string | undefined;

  /**
   * The maximum number of results to return in a single response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListGitBranchesResponse {
  /**
   * The branches of the repository.
   *
   * @public
   */
  Branches: GitBranchSummary[] | undefined;

  /**
   * The token to use in the next request to get the next page of results. This value is absent when there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListGitConnectionsRequest {
  /**
   * The maximum number of results to return in a single response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListGitConnectionsResponse {
  /**
   * The connected Git provider accounts.
   *
   * @public
   */
  GitConnections: GitConnectionSummary[] | undefined;

  /**
   * The token to use in the next request to get the next page of results. This value is absent when there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListIntegrationTypesRequest {
  /**
   * The maximum number of integration types to return in one page.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A pagination token returned from a previous request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListIntegrationTypesResponse {
  /**
   * The available integration types.
   *
   * @public
   */
  IntegrationTypes: IntegrationType[] | undefined;

  /**
   * A pagination token to retrieve the next page of results. Absent on the last page.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListNetworkConnectorsRequest {
  /**
   * Filters the results to network connectors with the specified status.
   *
   * @public
   */
  StatusFilter?: NetworkConnectorStatus | undefined;

  /**
   * The maximum number of results to return in a single response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Summary information for a network connector.
 *
 * @public
 */
export interface NetworkConnectorSummary {
  /**
   * The name of the network connector.
   *
   * @public
   */
  NetworkConnectorName: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the network connector.
   *
   * @public
   */
  NetworkConnectorArn: string | undefined;

  /**
   * The status of the network connector.
   *
   * @public
   */
  Status: NetworkConnectorStatus | undefined;

  /**
   * The reason for the status.
   *
   * @public
   */
  StatusReason?: string | undefined;
}

/**
 * @public
 */
export interface ListNetworkConnectorsResponse {
  /**
   * The network connectors.
   *
   * @public
   */
  NetworkConnectors: NetworkConnectorSummary[] | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListPlanViolationsRequest {
  /**
   * The plan to check the account's resources against.
   *
   * @public
   */
  TargetPlan: PlanTier | undefined;

  /**
   * The maximum number of violations to return in one page.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * A pagination token returned from a previous request.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * A Region where the account's usage of a limit exceeds the target plan's limit.
 *
 * @public
 */
export interface RegionLimit {
  /**
   * The AWS Region.
   *
   * @public
   */
  Region: string | undefined;

  /**
   * The account's current usage in the Region.
   *
   * @public
   */
  Current: number | undefined;

  /**
   * The target plan's limit for the Region.
   *
   * @public
   */
  TargetLimit: number | undefined;
}

/**
 * A resource the target plan does not support.
 *
 * @public
 */
export interface ViolationResource {
  /**
   * The Amazon Resource Name (ARN) of the resource.
   *
   * @public
   */
  Arn: string | undefined;
}

/**
 * One reason an account's resources do not fit a target plan.
 *
 * @public
 */
export interface PlanViolation {
  /**
   * The code that identifies the type of violation.
   *
   * @public
   */
  Code: ViolationCode | undefined;

  /**
   * A human-readable description of the violation.
   *
   * @public
   */
  Message?: string | undefined;

  /**
   * The per-Region breakdown for a limit that the account exceeds under the target plan.
   *
   * @public
   */
  RegionLimits?: RegionLimit[] | undefined;

  /**
   * The per-app breakdown for a per-app limit that apps exceed under the target plan.
   *
   * @public
   */
  AppLimits?: AppLimit[] | undefined;

  /**
   * The resources the target plan does not support.
   *
   * @public
   */
  Resources?: ViolationResource[] | undefined;
}

/**
 * @public
 */
export interface ListPlanViolationsResponse {
  /**
   * The reasons the account's resources do not fit the target plan. Empty when the account fits the target plan
   *
   * @public
   */
  Violations: PlanViolation[] | undefined;

  /**
   * A pagination token to retrieve the next page of results. Absent on the last page.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListRepositoriesRequest {
  /**
   * The Git provider.
   *
   * @public
   */
  Provider: GitProvider | undefined;

  /**
   * The account that the Git connection is for. The value depends on the provider:
   *
   * - For GitHub, specify the user or organization name.
   * - For GitLab, specify the user name.
   *
   * To get this value, call ListGitConnections.
   *
   * @public
   */
  Owner: string | undefined;

  /**
   * The maximum number of results to return in a single response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * A repository that a Git connection can access.
 *
 * @public
 */
export interface RepositorySummary {
  /**
   * The Git provider.
   *
   * @public
   */
  Provider: GitProvider | undefined;

  /**
   * The account that the Git connection is for. The value depends on the provider:
   *
   * - For GitHub, this is the user or organization name.
   * - For GitLab, this is the user name.
   *
   * @public
   */
  Owner: string | undefined;

  /**
   * The name of the repository.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The repository's default branch, such as main.
   *
   * @public
   */
  DefaultBranch: string | undefined;

  /**
   * The full path of the repository in the Git provider, for example my-org/my-app. GitLab paths can include subgroups, for example
   * my-group/subgroup/my-app.
   *
   * @public
   */
  RepositoryPath: string | undefined;

  /**
   * The time when the repository last changed in the Git provider.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;

  /**
   * The HTTPS URL for cloning the repository with Git.
   *
   * @public
   */
  CloneUrl?: string | undefined;
}

/**
 * @public
 */
export interface ListRepositoriesResponse {
  /**
   * The repositories that the connection can access.
   *
   * @public
   */
  Repositories: RepositorySummary[] | undefined;

  /**
   * The token to use in the next request to get the next page of results. This value is absent when there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListSourceUploadsRequest {
  /**
   * The maximum number of results to return in a single response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Summary information for a source upload.
 *
 * @public
 */
export interface SourceUploadSummary {
  /**
   * The ID of the source upload.
   *
   * @public
   */
  SourceUploadId: string | undefined;

  /**
   * The time at which the source upload was created. The value is in ISO-8601 format.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The time at which the upload expires. The value is in ISO-8601 format.
   *
   * @public
   */
  UploadExpiresAt: Date | undefined;

  /**
   * The size of the source upload, in bytes.
   *
   * @public
   */
  SizeInBytes: number | undefined;
}

/**
 * @public
 */
export interface ListSourceUploadsResponse {
  /**
   * The source uploads.
   *
   * @public
   */
  SourceUploads: SourceUploadSummary[] | undefined;

  /**
   * The pagination token returned in a previous response, used to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * The Amazon Resource Name (ARN) of the resource to list the tags for.
   *
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * The tags for the resource.
   *
   * @public
   */
  Tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface UpdateNetworkConnectorRequest {
  /**
   * The name of the network connector.
   *
   * @public
   */
  NetworkConnectorName: string | undefined;

  /**
   * The IDs of the subnets.
   *
   * @public
   */
  SubnetIds?: string[] | undefined;

  /**
   * The IDs of the security groups.
   *
   * @public
   */
  SecurityGroupIds?: string[] | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM role for the network connector.
   *
   * @public
   */
  NetworkConnectorRoleArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateNetworkConnectorResponse {
  /**
   * The status of the network connector.
   *
   * @public
   */
  Status: NetworkConnectorStatus | undefined;
}

/**
 * @public
 */
export interface PutIdentityProviderConfigRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the identity provider.
   *
   * @public
   */
  IdentityProviderName: string | undefined;

  /**
   * The identity provider configuration.
   *
   * @public
   */
  IdentityProviderConfig: IdentityProviderConfigRequest | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface PutIdentityProviderConfigResponse {
  /**
   * The status of the identity provider configuration.
   *
   * @public
   */
  Status: IdentityProviderStatus | undefined;

  /**
   * The reason for the status.
   *
   * @public
   */
  StatusReason?: string | undefined;
}

/**
 * @public
 */
export interface ResetCacheInput {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The ID of the deployment.
   *
   * @public
   */
  DeploymentId: string | undefined;

  /**
   * The cache tags that identify the content to remove.
   *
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
   * The Amazon Resource Name (ARN) of the production branch of the Production environment. Other branches can't be restored.
   *
   * @public
   */
  BranchArn: string | undefined;

  /**
   * The point in time to restore the production branch to. The time must be within the window that GetRestoreWindow returns and can't be in
   * the future. Fractions of a second are ignored.
   *
   * @public
   */
  RestoreToTime: Date | undefined;
}

/**
 * @public
 */
export interface RestoreBranchResponse {
  /**
   * The Amazon Resource Name (ARN) of the new branch that contains the restored data.
   *
   * @public
   */
  BranchArn: string | undefined;
}

/**
 * @public
 */
export interface RevokeApiKeyRequest {
  /**
   * The Amazon Resource Name (ARN) of the branch that the API key belongs to.
   *
   * @public
   */
  BranchArn: string | undefined;

  /**
   * The ID of the API key to revoke.
   *
   * @public
   */
  ApiKeyId: string | undefined;
}

/**
 * @public
 */
export interface RevokeApiKeyResponse {
  /**
   * The ID of the API key that was revoked.
   *
   * @public
   */
  ApiKeyId: string | undefined;

  /**
   * The status of the API key after the request. The status is always INACTIVE.
   *
   * @public
   */
  Status: ApiKeyStatus | undefined;
}

/**
 * @public
 */
export interface RotateIdentityProviderSecretRequest {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The new client secret for the identity provider.
   *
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
   * The Git provider.
   *
   * @public
   */
  Provider: GitProvider | undefined;

  /**
   * The AWS Management Console page to return to after authorization completes.
   *
   * @public
   */
  RedirectUrl: string | undefined;
}

/**
 * @public
 */
export interface StartAuthorizationFlowResponse {
  /**
   * The Git provider page where you sign in and grant access.
   *
   * @public
   */
  GitProviderAuthorizationUrl: string | undefined;
}

/**
 * @public
 */
export interface StartCacheRevalidationInput {
  /**
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The ID of the deployment.
   *
   * @public
   */
  DeploymentId: string | undefined;

  /**
   * The cache tags that identify the content to revalidate.
   *
   * @public
   */
  CacheTags: string[] | undefined;

  /**
   * The period, in seconds, after which the revalidated content expires.
   *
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
   * The Amazon Resource Name (ARN) of the resource to tag.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The tags to add to the resource.
   *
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
   * The Amazon Resource Name (ARN) of the resource to remove tags from.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The keys of the tags to remove from the resource.
   *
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
   * The name of the app.
   *
   * @public
   */
  AppName: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  EnvironmentName: string | undefined;

  /**
   * The scope that the access control configuration applies to.
   *
   * @public
   */
  Scope?: AccessControlScope | undefined;

  /**
   * The rule that determines which users are granted access.
   *
   * @public
   */
  Rule?: AccessControlRule | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateAccessControlResponse {
  /**
   * The status of the access control configuration.
   *
   * @public
   */
  Status: AccessControlStatus | undefined;

  /**
   * The reason for the status.
   *
   * @public
   */
  StatusReason?: string | undefined;
}
