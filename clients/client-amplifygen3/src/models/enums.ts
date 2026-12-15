// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const ForkPullRequestAcceptanceOutcome = {
  ACCEPTED: "ACCEPTED",
  ALREADY_ACCEPTED: "ALREADY_ACCEPTED",
} as const;
/**
 * @public
 */
export type ForkPullRequestAcceptanceOutcome =
  (typeof ForkPullRequestAcceptanceOutcome)[keyof typeof ForkPullRequestAcceptanceOutcome];

/**
 * @public
 * @enum
 */
export const AccessControlGrantType = {
  CODE: "CODE",
  CODE_WITH_PKCE: "CODE_WITH_PKCE",
} as const;
/**
 * @public
 */
export type AccessControlGrantType = (typeof AccessControlGrantType)[keyof typeof AccessControlGrantType];

/**
 * @public
 * @enum
 */
export const AccessRuleOperator = {
  BEGINS_WITH: "BEGINS_WITH",
  CONTAINS: "CONTAINS",
  ENDS_WITH: "ENDS_WITH",
  EQUALS: "EQUALS",
} as const;
/**
 * @public
 */
export type AccessRuleOperator = (typeof AccessRuleOperator)[keyof typeof AccessRuleOperator];

/**
 * @public
 * @enum
 */
export const AccessControlScope = {
  ALL_DEPLOYMENTS: "ALL_DEPLOYMENTS",
  NON_ACTIVE_DEPLOYMENTS: "NON_ACTIVE_DEPLOYMENTS",
} as const;
/**
 * @public
 */
export type AccessControlScope = (typeof AccessControlScope)[keyof typeof AccessControlScope];

/**
 * @public
 * @enum
 */
export const AccessControlStatus = {
  DISABLED: "DISABLED",
  DISABLE_FAILED: "DISABLE_FAILED",
  DISABLING: "DISABLING",
  ENABLED: "ENABLED",
  ENABLE_FAILED: "ENABLE_FAILED",
  ENABLING: "ENABLING",
  UPDATE_FAILED: "UPDATE_FAILED",
  UPDATING: "UPDATING",
} as const;
/**
 * @public
 */
export type AccessControlStatus = (typeof AccessControlStatus)[keyof typeof AccessControlStatus];

/**
 * @public
 * @enum
 */
export const ProviderType = {
  IAM_IDENTITY_CENTER: "IAM_IDENTITY_CENTER",
  OIDC: "OIDC",
} as const;
/**
 * @public
 */
export type ProviderType = (typeof ProviderType)[keyof typeof ProviderType];

/**
 * @public
 * @enum
 */
export const AccessControlTokenType = {
  ACCESS: "ACCESS",
  ID: "ID",
} as const;
/**
 * @public
 */
export type AccessControlTokenType = (typeof AccessControlTokenType)[keyof typeof AccessControlTokenType];

/**
 * @public
 * @enum
 */
export const CloudWatchLogsDeliveryStatus = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type CloudWatchLogsDeliveryStatus =
  (typeof CloudWatchLogsDeliveryStatus)[keyof typeof CloudWatchLogsDeliveryStatus];

/**
 * @public
 * @enum
 */
export const S3DeliveryStatus = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type S3DeliveryStatus = (typeof S3DeliveryStatus)[keyof typeof S3DeliveryStatus];

/**
 * @public
 * @enum
 */
export const AliasType = {
  BRANCH: "BRANCH",
  ENVIRONMENT: "ENVIRONMENT",
  PULL_REQUEST: "PULL_REQUEST",
} as const;
/**
 * @public
 */
export type AliasType = (typeof AliasType)[keyof typeof AliasType];

/**
 * @public
 * @enum
 */
export const RolloutPreset = {
  ALL_AT_ONCE: "ALL_AT_ONCE",
  CANARY_10_PERCENT_15_MINUTES: "CANARY_10_PERCENT_15_MINUTES",
  CANARY_10_PERCENT_30_MINUTES: "CANARY_10_PERCENT_30_MINUTES",
  CANARY_10_PERCENT_5_MINUTES: "CANARY_10_PERCENT_5_MINUTES",
  LINEAR_10_PERCENT_EVERY_10_MINUTES: "LINEAR_10_PERCENT_EVERY_10_MINUTES",
  LINEAR_10_PERCENT_EVERY_1_MINUTE: "LINEAR_10_PERCENT_EVERY_1_MINUTE",
  LINEAR_10_PERCENT_EVERY_3_MINUTES: "LINEAR_10_PERCENT_EVERY_3_MINUTES",
} as const;
/**
 * @public
 */
export type RolloutPreset = (typeof RolloutPreset)[keyof typeof RolloutPreset];

/**
 * @public
 * @enum
 */
export const GradualRolloutStatus = {
  CANCELLED: "CANCELLED",
  COMPLETED: "COMPLETED",
  IN_PROGRESS: "IN_PROGRESS",
} as const;
/**
 * @public
 */
export type GradualRolloutStatus = (typeof GradualRolloutStatus)[keyof typeof GradualRolloutStatus];

/**
 * @public
 * @enum
 */
export const ApiKeyStatus = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
} as const;
/**
 * @public
 */
export type ApiKeyStatus = (typeof ApiKeyStatus)[keyof typeof ApiKeyStatus];

/**
 * @public
 * @enum
 */
export const EnvironmentRolePermissionMode = {
  FULL: "FULL",
  SCOPED: "SCOPED",
} as const;
/**
 * @public
 */
export type EnvironmentRolePermissionMode =
  (typeof EnvironmentRolePermissionMode)[keyof typeof EnvironmentRolePermissionMode];

/**
 * @public
 * @enum
 */
export const AppEnvironmentType = {
  PREVIEW: "PREVIEW",
  PRODUCTION: "PRODUCTION",
} as const;
/**
 * @public
 */
export type AppEnvironmentType = (typeof AppEnvironmentType)[keyof typeof AppEnvironmentType];

/**
 * @public
 * @enum
 */
export const DnsManagementType = {
  MANUAL: "MANUAL",
  NS_DELEGATION: "NS_DELEGATION",
  ROUTE_53: "ROUTE_53",
} as const;
/**
 * @public
 */
export type DnsManagementType = (typeof DnsManagementType)[keyof typeof DnsManagementType];

/**
 * @public
 * @enum
 */
export const RedirectStatusCode = {
  HTTP_301: "HTTP_301",
  HTTP_302: "HTTP_302",
  HTTP_307: "HTTP_307",
  HTTP_308: "HTTP_308",
} as const;
/**
 * @public
 */
export type RedirectStatusCode = (typeof RedirectStatusCode)[keyof typeof RedirectStatusCode];

/**
 * @public
 * @enum
 */
export const DnsRecordPurpose = {
  CERTIFICATE_VALIDATION: "CERTIFICATE_VALIDATION",
  DNS_VALIDATION: "DNS_VALIDATION",
  NAMESERVER_DELEGATION: "NAMESERVER_DELEGATION",
  OWNERSHIP_VERIFICATION: "OWNERSHIP_VERIFICATION",
} as const;
/**
 * @public
 */
export type DnsRecordPurpose = (typeof DnsRecordPurpose)[keyof typeof DnsRecordPurpose];

/**
 * @public
 * @enum
 */
export const DnsRecordType = {
  A: "A",
  AAAA: "AAAA",
  CNAME: "CNAME",
  NS: "NS",
  TXT: "TXT",
} as const;
/**
 * @public
 */
export type DnsRecordType = (typeof DnsRecordType)[keyof typeof DnsRecordType];

/**
 * @public
 * @enum
 */
export const DomainAssociationStatus = {
  ACTIVE: "ACTIVE",
  CREATE_FAILED: "CREATE_FAILED",
  CREATING: "CREATING",
  DELETE_FAILED: "DELETE_FAILED",
  DELETING: "DELETING",
  PENDING_CERTIFICATE_VALIDATION: "PENDING_CERTIFICATE_VALIDATION",
  PENDING_DNS_VALIDATION: "PENDING_DNS_VALIDATION",
  PENDING_NS_DELEGATION: "PENDING_NS_DELEGATION",
  PENDING_OWNERSHIP_VALIDATION: "PENDING_OWNERSHIP_VALIDATION",
  PROVISIONING: "PROVISIONING",
  UPDATE_FAILED: "UPDATE_FAILED",
  UPDATING: "UPDATING",
} as const;
/**
 * @public
 */
export type DomainAssociationStatus = (typeof DomainAssociationStatus)[keyof typeof DomainAssociationStatus];

/**
 * @public
 * @enum
 */
export const DomainStatusReasonCode = {
  ALIAS_NOT_FOUND: "ALIAS_NOT_FOUND",
  CAA_RECORD_BLOCKED: "CAA_RECORD_BLOCKED",
  CERTIFICATE_ISSUANCE_FAILED: "CERTIFICATE_ISSUANCE_FAILED",
  CERTIFICATE_VALIDATION_TIMEOUT: "CERTIFICATE_VALIDATION_TIMEOUT",
  CLOUDFRONT_CLEANUP_FAILED: "CLOUDFRONT_CLEANUP_FAILED",
  CLOUDFRONT_CONFIGURATION_FAILED: "CLOUDFRONT_CONFIGURATION_FAILED",
  CLOUDFRONT_LIMIT_EXCEEDED: "CLOUDFRONT_LIMIT_EXCEEDED",
  CLOUDFRONT_UPDATE_FAILED: "CLOUDFRONT_UPDATE_FAILED",
  DNS_VALIDATION_TIMEOUT: "DNS_VALIDATION_TIMEOUT",
  INTERNAL_ERROR: "INTERNAL_ERROR",
  NS_DELEGATION_TIMEOUT: "NS_DELEGATION_TIMEOUT",
  OWNERSHIP_VALIDATION_TIMEOUT: "OWNERSHIP_VALIDATION_TIMEOUT",
} as const;
/**
 * @public
 */
export type DomainStatusReasonCode = (typeof DomainStatusReasonCode)[keyof typeof DomainStatusReasonCode];

/**
 * @public
 * @enum
 */
export const CertificateStatus = {
  FAILED: "FAILED",
  ISSUED: "ISSUED",
  PENDING_VERIFICATION: "PENDING_VERIFICATION",
} as const;
/**
 * @public
 */
export type CertificateStatus = (typeof CertificateStatus)[keyof typeof CertificateStatus];

/**
 * @public
 * @enum
 */
export const OwnershipVerificationStatus = {
  FAILED: "FAILED",
  PENDING_VERIFICATION: "PENDING_VERIFICATION",
  VERIFIED: "VERIFIED",
} as const;
/**
 * @public
 */
export type OwnershipVerificationStatus =
  (typeof OwnershipVerificationStatus)[keyof typeof OwnershipVerificationStatus];

/**
 * @public
 * @enum
 */
export const DomainConnectStatus = {
  SUPPORTED: "SUPPORTED",
  UNSUPPORTED: "UNSUPPORTED",
} as const;
/**
 * @public
 */
export type DomainConnectStatus = (typeof DomainConnectStatus)[keyof typeof DomainConnectStatus];

/**
 * @public
 * @enum
 */
export const BranchStatus = {
  CREATING: "CREATING",
  DELETING: "DELETING",
  FAILED_TO_CREATE: "FAILED_TO_CREATE",
  PAUSED: "PAUSED",
  PAUSING: "PAUSING",
  READY: "READY",
  RESUMING: "RESUMING",
} as const;
/**
 * @public
 */
export type BranchStatus = (typeof BranchStatus)[keyof typeof BranchStatus];

/**
 * @public
 * @enum
 */
export const DeploymentTriggerEvent = {
  FORK_PULL_REQUEST: "FORK_PULL_REQUEST",
  PULL_REQUEST: "PULL_REQUEST",
  PUSH: "PUSH",
} as const;
/**
 * @public
 */
export type DeploymentTriggerEvent = (typeof DeploymentTriggerEvent)[keyof typeof DeploymentTriggerEvent];

/**
 * @public
 * @enum
 */
export const EnvironmentAliasRoutingMode = {
  AUTO_ROUTE_TO_LATEST: "AUTO_ROUTE_TO_LATEST",
  MANUAL: "MANUAL",
} as const;
/**
 * @public
 */
export type EnvironmentAliasRoutingMode =
  (typeof EnvironmentAliasRoutingMode)[keyof typeof EnvironmentAliasRoutingMode];

/**
 * @public
 * @enum
 */
export const SkewProtectionStatus = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type SkewProtectionStatus = (typeof SkewProtectionStatus)[keyof typeof SkewProtectionStatus];

/**
 * @public
 * @enum
 */
export const PublishableKeyAction = {
  CREATE_NEW: "CREATE_NEW",
  REUSE: "REUSE",
} as const;
/**
 * @public
 */
export type PublishableKeyAction = (typeof PublishableKeyAction)[keyof typeof PublishableKeyAction];

/**
 * @public
 * @enum
 */
export const SourceType = {
  PREBUILT_ARTIFACT: "PREBUILT_ARTIFACT",
  SOURCE_CODE: "SOURCE_CODE",
} as const;
/**
 * @public
 */
export type SourceType = (typeof SourceType)[keyof typeof SourceType];

/**
 * @public
 * @enum
 */
export const DeploymentStatus = {
  CANCELLED: "CANCELLED",
  EXPIRED: "EXPIRED",
  FAILED: "FAILED",
  IN_PROGRESS: "IN_PROGRESS",
  QUEUED: "QUEUED",
  SUCCEEDED: "SUCCEEDED",
} as const;
/**
 * @public
 */
export type DeploymentStatus = (typeof DeploymentStatus)[keyof typeof DeploymentStatus];

/**
 * @public
 * @enum
 */
export const DeploymentStatusReasonCode = {
  AT_ACCOUNT_CONCURRENCY_LIMIT: "AT_ACCOUNT_CONCURRENCY_LIMIT",
  BINDING_RESOLUTION_FAILED: "BINDING_RESOLUTION_FAILED",
  BRANCH_LIMIT_EXCEEDED: "BRANCH_LIMIT_EXCEEDED",
  BUILD_FAILED: "BUILD_FAILED",
  BUILD_TIMEOUT: "BUILD_TIMEOUT",
  COLLAPSED: "COLLAPSED",
  CONFIG_RETRIEVAL_FAILED: "CONFIG_RETRIEVAL_FAILED",
  GIT_CLONE_FAILED: "GIT_CLONE_FAILED",
  INTERNAL_SERVICE_ERROR: "INTERNAL_SERVICE_ERROR",
  MIGRATION_FAILED: "MIGRATION_FAILED",
  OTHER_DEPLOYMENT_IN_PROGRESS: "OTHER_DEPLOYMENT_IN_PROGRESS",
  OUTPUT_DIRECTORY_NOT_FOUND: "OUTPUT_DIRECTORY_NOT_FOUND",
  PUBLISHABLE_KEY_LIMIT_EXCEEDED: "PUBLISHABLE_KEY_LIMIT_EXCEEDED",
  RESOURCE_DELETED: "RESOURCE_DELETED",
  ROLE_NOT_ASSUMABLE: "ROLE_NOT_ASSUMABLE",
  SOURCE_DOWNLOAD_FAILED: "SOURCE_DOWNLOAD_FAILED",
} as const;
/**
 * @public
 */
export type DeploymentStatusReasonCode = (typeof DeploymentStatusReasonCode)[keyof typeof DeploymentStatusReasonCode];

/**
 * @public
 * @enum
 */
export const EnvironmentVariableScope = {
  ALL: "ALL",
  BACKEND: "BACKEND",
  BUILD: "BUILD",
  RUNTIME: "RUNTIME",
} as const;
/**
 * @public
 */
export type EnvironmentVariableScope = (typeof EnvironmentVariableScope)[keyof typeof EnvironmentVariableScope];

/**
 * @public
 * @enum
 */
export const EnvironmentVariableType = {
  PLAINTEXT: "PLAINTEXT",
  SENSITIVE: "SENSITIVE",
} as const;
/**
 * @public
 */
export type EnvironmentVariableType = (typeof EnvironmentVariableType)[keyof typeof EnvironmentVariableType];

/**
 * @public
 * @enum
 */
export const DeploymentStepStatus = {
  FAILED: "FAILED",
  IN_PROGRESS: "IN_PROGRESS",
  NOT_STARTED: "NOT_STARTED",
  SUCCEEDED: "SUCCEEDED",
} as const;
/**
 * @public
 */
export type DeploymentStepStatus = (typeof DeploymentStepStatus)[keyof typeof DeploymentStepStatus];

/**
 * @public
 * @enum
 */
export const EnvironmentType = {
  CUSTOM: "CUSTOM",
  PREVIEW: "PREVIEW",
  PRODUCTION: "PRODUCTION",
} as const;
/**
 * @public
 */
export type EnvironmentType = (typeof EnvironmentType)[keyof typeof EnvironmentType];

/**
 * @public
 * @enum
 */
export const DatabaseCloudWatchLogsDeliveryStatus = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type DatabaseCloudWatchLogsDeliveryStatus =
  (typeof DatabaseCloudWatchLogsDeliveryStatus)[keyof typeof DatabaseCloudWatchLogsDeliveryStatus];

/**
 * @public
 * @enum
 */
export const DatabaseS3DeliveryStatus = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type DatabaseS3DeliveryStatus = (typeof DatabaseS3DeliveryStatus)[keyof typeof DatabaseS3DeliveryStatus];

/**
 * @public
 * @enum
 */
export const WafLogScope = {
  ALL_REQUESTS: "ALL_REQUESTS",
  BLOCKED_ONLY: "BLOCKED_ONLY",
} as const;
/**
 * @public
 */
export type WafLogScope = (typeof WafLogScope)[keyof typeof WafLogScope];

/**
 * @public
 * @enum
 */
export const WafCloudWatchLogsDeliveryStatus = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type WafCloudWatchLogsDeliveryStatus =
  (typeof WafCloudWatchLogsDeliveryStatus)[keyof typeof WafCloudWatchLogsDeliveryStatus];

/**
 * @public
 * @enum
 */
export const WafS3DeliveryStatus = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type WafS3DeliveryStatus = (typeof WafS3DeliveryStatus)[keyof typeof WafS3DeliveryStatus];

/**
 * @public
 * @enum
 */
export const BackendStatus = {
  CREATING: "CREATING",
  DELETING: "DELETING",
  PAUSED: "PAUSED",
  PAUSING: "PAUSING",
  READY: "READY",
  RESUMING: "RESUMING",
} as const;
/**
 * @public
 */
export type BackendStatus = (typeof BackendStatus)[keyof typeof BackendStatus];

/**
 * @public
 * @enum
 */
export const WafStatusReasonCode = {
  ASSOCIATION_LIMIT_EXCEEDED: "ASSOCIATION_LIMIT_EXCEEDED",
  FIREWALL_UPDATE_FAILED: "FIREWALL_UPDATE_FAILED",
  FIREWALL_UPDATE_TIMEOUT: "FIREWALL_UPDATE_TIMEOUT",
  INTERNAL_ERROR: "INTERNAL_ERROR",
  WEBACL_NOT_FOUND: "WEBACL_NOT_FOUND",
} as const;
/**
 * @public
 */
export type WafStatusReasonCode = (typeof WafStatusReasonCode)[keyof typeof WafStatusReasonCode];

/**
 * @public
 * @enum
 */
export const WafStatus = {
  ASSOCIATED: "ASSOCIATED",
  ASSOCIATING: "ASSOCIATING",
  ASSOCIATION_FAILED: "ASSOCIATION_FAILED",
  DISASSOCIATING: "DISASSOCIATING",
  DISASSOCIATION_FAILED: "DISASSOCIATION_FAILED",
} as const;
/**
 * @public
 */
export type WafStatus = (typeof WafStatus)[keyof typeof WafStatus];

/**
 * @public
 * @enum
 */
export const ConnectionType = {
  BUILD: "BUILD",
  COMPUTE: "COMPUTE",
} as const;
/**
 * @public
 */
export type ConnectionType = (typeof ConnectionType)[keyof typeof ConnectionType];

/**
 * @public
 * @enum
 */
export const NetworkConnectorStatus = {
  ACTIVE: "ACTIVE",
  CREATE_FAILED: "CREATE_FAILED",
  CREATING: "CREATING",
  DELETE_FAILED: "DELETE_FAILED",
  DELETING: "DELETING",
  UPDATE_FAILED: "UPDATE_FAILED",
  UPDATING: "UPDATING",
} as const;
/**
 * @public
 */
export type NetworkConnectorStatus = (typeof NetworkConnectorStatus)[keyof typeof NetworkConnectorStatus];

/**
 * @public
 * @enum
 */
export const GitProvider = {
  GITHUB: "GITHUB",
  GITLAB: "GITLAB",
} as const;
/**
 * @public
 */
export type GitProvider = (typeof GitProvider)[keyof typeof GitProvider];

/**
 * @public
 * @enum
 */
export const RefreshTokenStrategy = {
  NO_SCOPE: "NO_SCOPE",
  OFFLINE_ACCESS_SCOPE: "OFFLINE_ACCESS_SCOPE",
} as const;
/**
 * @public
 */
export type RefreshTokenStrategy = (typeof RefreshTokenStrategy)[keyof typeof RefreshTokenStrategy];

/**
 * @public
 * @enum
 */
export const IdentityProviderStatus = {
  ACTIVE: "ACTIVE",
  ROLLED_BACK: "ROLLED_BACK",
  UPDATING: "UPDATING",
} as const;
/**
 * @public
 */
export type IdentityProviderStatus = (typeof IdentityProviderStatus)[keyof typeof IdentityProviderStatus];

/**
 * @public
 * @enum
 */
export const PlanTier = {
  BASIC: "BASIC",
  PRO: "PRO",
} as const;
/**
 * @public
 */
export type PlanTier = (typeof PlanTier)[keyof typeof PlanTier];

/**
 * @public
 * @enum
 */
export const ViolationCode = {
  APP_LIMIT: "APP_LIMIT",
  BACKEND_LIMIT: "BACKEND_LIMIT",
  BRANCH_LIMIT: "BRANCH_LIMIT",
  BRANCH_STORAGE_LIMIT: "BRANCH_STORAGE_LIMIT",
  DATABASE_BACKUP_RETENTION_LIMIT: "DATABASE_BACKUP_RETENTION_LIMIT",
  DATABASE_MAX_CAPACITY_LIMIT: "DATABASE_MAX_CAPACITY_LIMIT",
  ENVIRONMENT_LIMIT: "ENVIRONMENT_LIMIT",
  GRADUAL_DEPLOY: "GRADUAL_DEPLOY",
  OIDC: "OIDC",
  VPC_BINDING: "VPC_BINDING",
} as const;
/**
 * @public
 */
export type ViolationCode = (typeof ViolationCode)[keyof typeof ViolationCode];
