// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const RegistryRecordOAuthGrantType = {
  AUTHORIZATION_CODE: "AUTHORIZATION_CODE",
  CLIENT_CREDENTIALS: "CLIENT_CREDENTIALS",
} as const;
/**
 * @public
 */
export type RegistryRecordOAuthGrantType =
  (typeof RegistryRecordOAuthGrantType)[keyof typeof RegistryRecordOAuthGrantType];

/**
 * @public
 * @enum
 */
export const RegistryRecordCredentialProviderType = {
  IAM: "IAM",
  OAUTH: "OAUTH",
} as const;
/**
 * @public
 */
export type RegistryRecordCredentialProviderType =
  (typeof RegistryRecordCredentialProviderType)[keyof typeof RegistryRecordCredentialProviderType];

/**
 * @public
 * @enum
 */
export const AgentCoreGatewayProtocolType = {
  MCP: "MCP",
} as const;
/**
 * @public
 */
export type AgentCoreGatewayProtocolType =
  (typeof AgentCoreGatewayProtocolType)[keyof typeof AgentCoreGatewayProtocolType];

/**
 * @public
 * @enum
 */
export const ClaimMatchOperatorType = {
  CONTAINS: "CONTAINS",
  CONTAINS_ANY: "CONTAINS_ANY",
  EQUALS: "EQUALS",
} as const;
/**
 * @public
 */
export type ClaimMatchOperatorType = (typeof ClaimMatchOperatorType)[keyof typeof ClaimMatchOperatorType];

/**
 * @public
 * @enum
 */
export const InboundTokenClaimValueType = {
  STRING: "STRING",
  STRING_ARRAY: "STRING_ARRAY",
} as const;
/**
 * @public
 */
export type InboundTokenClaimValueType = (typeof InboundTokenClaimValueType)[keyof typeof InboundTokenClaimValueType];

/**
 * @public
 * @enum
 */
export const EndpointIpAddressType = {
  IPV4: "IPV4",
  IPV6: "IPV6",
} as const;
/**
 * @public
 */
export type EndpointIpAddressType = (typeof EndpointIpAddressType)[keyof typeof EndpointIpAddressType];

/**
 * @public
 * @enum
 */
export const AgentCoreRuntimeServerProtocol = {
  A2A: "A2A",
  AGUI: "AGUI",
  HTTP: "HTTP",
  MCP: "MCP",
} as const;
/**
 * @public
 */
export type AgentCoreRuntimeServerProtocol =
  (typeof AgentCoreRuntimeServerProtocol)[keyof typeof AgentCoreRuntimeServerProtocol];

/**
 * @public
 * @enum
 */
export const AssociationStatus = {
  APPROVED: "APPROVED",
  PENDING_APPROVAL: "PENDING_APPROVAL",
  REJECTED: "REJECTED",
  SUSPENDED: "SUSPENDED",
} as const;
/**
 * @public
 */
export type AssociationStatus = (typeof AssociationStatus)[keyof typeof AssociationStatus];

/**
 * @public
 * @enum
 */
export const ValidationExceptionReason = {
  CANNOT_PARSE: "CannotParse",
  FIELD_VALIDATION_FAILED: "FieldValidationFailed",
  IDEMPOTENT_PARAMETER_MISMATCH_EXCEPTION: "IdempotentParameterMismatchException",
  RESOURCE_CONFLICT: "ResourceConflict",
  ROOT_EVENT_IN_OTHER_SESSION: "EventInOtherSession",
  UNSUPPORTED_IN_REGION: "UnsupportedInRegion",
} as const;
/**
 * @public
 */
export type ValidationExceptionReason = (typeof ValidationExceptionReason)[keyof typeof ValidationExceptionReason];

/**
 * @public
 * @enum
 */
export const AssociationApprovalStatus = {
  APPROVED: "APPROVED",
  REJECTED: "REJECTED",
} as const;
/**
 * @public
 */
export type AssociationApprovalStatus = (typeof AssociationApprovalStatus)[keyof typeof AssociationApprovalStatus];

/**
 * @public
 * @enum
 */
export const IdentifierType = {
  DOMAIN: "DOMAIN",
} as const;
/**
 * @public
 */
export type IdentifierType = (typeof IdentifierType)[keyof typeof IdentifierType];

/**
 * @public
 * @enum
 */
export const VerificationStatus = {
  ACTION_REQUIRED: "ACTION_REQUIRED",
  ACTIVE: "ACTIVE",
  /**
   * <p>A delete is in progress.</p>
   */
  DELETING: "DELETING",
  FAILED: "FAILED",
  SUSPENDED: "SUSPENDED",
} as const;
/**
 * @public
 */
export type VerificationStatus = (typeof VerificationStatus)[keyof typeof VerificationStatus];

/**
 * @public
 * @enum
 */
export const AgentSkillsRepositoryProvider = {
  GITHUB: "GITHUB",
} as const;
/**
 * @public
 */
export type AgentSkillsRepositoryProvider =
  (typeof AgentSkillsRepositoryProvider)[keyof typeof AgentSkillsRepositoryProvider];

/**
 * @public
 * @enum
 */
export const BotCategory = {
  ADVERTISING: "advertising",
  AI_ASSISTANT: "ai_assistant",
  AI_CONTENT_OPTIMIZATION: "ai_content_optimization",
  AI_SEARCH: "ai_search",
  AI_TRAINING: "ai_training",
  ARCHIVER: "archiver",
  CONTENT_FETCHER: "content_fetcher",
  EMAIL_CLIENT: "email_client",
  HTTP_LIBRARY: "http_library",
  LINK_CHECKER: "link_checker",
  MISCELLANEOUS: "miscellaneous",
  MONITORING: "monitoring",
  PAGE_PREVIEW: "page_preview",
  SCRAPING_FRAMEWORK: "scraping_framework",
  SEARCH_ENGINE: "search_engine",
  SECURITY: "security",
  SEO: "seo",
  SOCIAL_MEDIA: "social_media",
} as const;
/**
 * @public
 */
export type BotCategory = (typeof BotCategory)[keyof typeof BotCategory];

/**
 * @public
 * @enum
 */
export const ProvenanceRelation = {
  DETECTED_FROM: "DETECTED_FROM",
} as const;
/**
 * @public
 */
export type ProvenanceRelation = (typeof ProvenanceRelation)[keyof typeof ProvenanceRelation];

/**
 * @public
 * @enum
 */
export const SourceType = {
  AWS_BEDROCK_AGENTCORE_GATEWAY: "AWS::BedrockAgentCore::Gateway",
  AWS_BEDROCK_AGENTCORE_RUNTIME: "AWS::BedrockAgentCore::Runtime",
  AWS_DEVOPSAGENT_AGENTSPACE: "AWS::DevOpsAgent::AgentSpace",
  AWS_EKS_DEPLOYMENT: "AWS::EKS::Deployment",
  AWS_QUICK_AGENT: "AWS::QuickSight::Agent",
} as const;
/**
 * @public
 */
export type SourceType = (typeof SourceType)[keyof typeof SourceType];

/**
 * @public
 * @enum
 */
export const RecordType = {
  AGENT: "AGENT",
  CUSTOM: "CUSTOM",
  GATEWAY: "GATEWAY",
  MCP: "MCP",
  SKILL: "SKILL",
  WEB_BOT: "WEB_BOT",
} as const;
/**
 * @public
 */
export type RecordType = (typeof RecordType)[keyof typeof RecordType];

/**
 * @public
 * @enum
 */
export const RegistryRecordStatus = {
  APPROVED: "APPROVED",
  CREATE_FAILED: "CREATE_FAILED",
  CREATE_PENDING_AUTH: "CREATE_PENDING_AUTH",
  CREATING: "CREATING",
  DEPRECATED: "DEPRECATED",
  DRAFT: "DRAFT",
  PENDING_APPROVAL: "PENDING_APPROVAL",
  REJECTED: "REJECTED",
  UPDATE_FAILED: "UPDATE_FAILED",
  UPDATE_PENDING_AUTH: "UPDATE_PENDING_AUTH",
  UPDATING: "UPDATING",
} as const;
/**
 * @public
 */
export type RegistryRecordStatus = (typeof RegistryRecordStatus)[keyof typeof RegistryRecordStatus];

/**
 * @public
 * @enum
 */
export const CustomMetadataSchemaComplianceStatus = {
  COMPLIANT: "COMPLIANT",
  NON_COMPLIANT: "NON_COMPLIANT",
} as const;
/**
 * @public
 */
export type CustomMetadataSchemaComplianceStatus =
  (typeof CustomMetadataSchemaComplianceStatus)[keyof typeof CustomMetadataSchemaComplianceStatus];

/**
 * @public
 * @enum
 */
export const QuarantineStatus = {
  QUARANTINED: "QUARANTINED",
  QUARANTINING: "QUARANTINING",
  UNQUARANTINING: "UNQUARANTINING",
} as const;
/**
 * @public
 */
export type QuarantineStatus = (typeof QuarantineStatus)[keyof typeof QuarantineStatus];

/**
 * @public
 * @enum
 */
export const RegistryRecordFilterName = {
  NAME: "name",
  RECORD_TYPE: "recordType",
  STATUS: "status",
} as const;
/**
 * @public
 */
export type RegistryRecordFilterName = (typeof RegistryRecordFilterName)[keyof typeof RegistryRecordFilterName];

/**
 * @public
 * @enum
 */
export const AutoApprovalRule = {
  APPROVE_ALL: "APPROVE_ALL",
} as const;
/**
 * @public
 */
export type AutoApprovalRule = (typeof AutoApprovalRule)[keyof typeof AutoApprovalRule];

/**
 * @public
 * @enum
 */
export const AutoDetectionScope = {
  ACCOUNT: "ACCOUNT",
  ORGANIZATION: "ORGANIZATION",
} as const;
/**
 * @public
 */
export type AutoDetectionScope = (typeof AutoDetectionScope)[keyof typeof AutoDetectionScope];

/**
 * @public
 * @enum
 */
export const RegistryAuthorizerType = {
  AWS_IAM: "AWS_IAM",
  CUSTOM_JWT: "CUSTOM_JWT",
} as const;
/**
 * @public
 */
export type RegistryAuthorizerType = (typeof RegistryAuthorizerType)[keyof typeof RegistryAuthorizerType];

/**
 * @public
 * @enum
 */
export const RegistryStatus = {
  CREATE_FAILED: "CREATE_FAILED",
  CREATING: "CREATING",
  DELETE_FAILED: "DELETE_FAILED",
  DELETING: "DELETING",
  READY: "READY",
  UPDATE_FAILED: "UPDATE_FAILED",
  UPDATING: "UPDATING",
} as const;
/**
 * @public
 */
export type RegistryStatus = (typeof RegistryStatus)[keyof typeof RegistryStatus];

/**
 * @public
 * @enum
 */
export const AutoDetectionStatus = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
} as const;
/**
 * @public
 */
export type AutoDetectionStatus = (typeof AutoDetectionStatus)[keyof typeof AutoDetectionStatus];

/**
 * @public
 * @enum
 */
export const RecordVisibilityConfigurationChange = {
  DELETE: "DELETE",
  PUT: "PUT",
} as const;
/**
 * @public
 */
export type RecordVisibilityConfigurationChange =
  (typeof RecordVisibilityConfigurationChange)[keyof typeof RecordVisibilityConfigurationChange];

/**
 * @public
 * @enum
 */
export const RegistryFilterName = {
  DISCOVERY_CONFIGURATION_AUTHORIZER_TYPE: "discoveryConfiguration.authorizerType",
  STATUS: "status",
} as const;
/**
 * @public
 */
export type RegistryFilterName = (typeof RegistryFilterName)[keyof typeof RegistryFilterName];
