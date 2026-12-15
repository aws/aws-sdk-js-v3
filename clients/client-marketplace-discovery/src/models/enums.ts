// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const FulfillmentOptionType = {
  AMAZON_MACHINE_IMAGE: "AMAZON_MACHINE_IMAGE",
  API: "API",
  AWS_VPC_SSE_CONNECT: "AWS_VPC_SSE_CONNECT",
  CLOUDFORMATION_TEMPLATE: "CLOUDFORMATION_TEMPLATE",
  CONTAINER: "CONTAINER",
  DATA_AS_A_SERVICE: "DATA_AS_A_SERVICE",
  DATA_EXCHANGE: "DATA_EXCHANGE",
  EC2_IMAGE_BUILDER_COMPONENT: "EC2_IMAGE_BUILDER_COMPONENT",
  ECR_PUBLIC: "ECR_PUBLIC",
  EKS_ADD_ON: "EKS_ADD_ON",
  HELM: "HELM",
  PROFESSIONAL_SERVICES: "PROFESSIONAL_SERVICES",
  RTB_MODULE: "RTB_MODULE",
  SAAS: "SAAS",
  SAGEMAKER_ALGORITHM: "SAGEMAKER_ALGORITHM",
  SAGEMAKER_MODEL: "SAGEMAKER_MODEL",
} as const;
/**
 * @public
 */
export type FulfillmentOptionType = (typeof FulfillmentOptionType)[keyof typeof FulfillmentOptionType];

/**
 * @public
 * @enum
 */
export const ApiPaymentProtocol = {
  X402: "X402",
} as const;
/**
 * @public
 */
export type ApiPaymentProtocol = (typeof ApiPaymentProtocol)[keyof typeof ApiPaymentProtocol];

/**
 * @public
 * @enum
 */
export const ApiAuthorizationType = {
  API_KEY: "API_KEY",
  OAUTH2: "OAUTH2",
  PAYMENT_TOKEN: "PAYMENT_TOKEN",
} as const;
/**
 * @public
 */
export type ApiAuthorizationType = (typeof ApiAuthorizationType)[keyof typeof ApiAuthorizationType];

/**
 * @public
 * @enum
 */
export const ApiEndpointType = {
  DYNAMIC: "DYNAMIC",
  STATIC: "STATIC",
} as const;
/**
 * @public
 */
export type ApiEndpointType = (typeof ApiEndpointType)[keyof typeof ApiEndpointType];

/**
 * @public
 * @enum
 */
export const ApiIntegrationProtocolType = {
  A2A: "A2A",
  MCP: "MCP",
} as const;
/**
 * @public
 */
export type ApiIntegrationProtocolType = (typeof ApiIntegrationProtocolType)[keyof typeof ApiIntegrationProtocolType];

/**
 * @public
 * @enum
 */
export const ApiEndpointSchemaType = {
  OPEN_API: "OPEN_API",
  SMITHY_AST: "SMITHY_AST",
} as const;
/**
 * @public
 */
export type ApiEndpointSchemaType = (typeof ApiEndpointSchemaType)[keyof typeof ApiEndpointSchemaType];

/**
 * @public
 * @enum
 */
export const ApiType = {
  AGENT: "AGENT",
  GUARDRAIL: "GUARDRAIL",
  KNOWLEDGE_BASE: "KNOWLEDGE_BASE",
  MCP_SERVER: "MCP_SERVER",
  OTHER: "OTHER",
} as const;
/**
 * @public
 */
export type ApiType = (typeof ApiType)[keyof typeof ApiType];

/**
 * @public
 * @enum
 */
export const ApiQuickLaunchStatus = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type ApiQuickLaunchStatus = (typeof ApiQuickLaunchStatus)[keyof typeof ApiQuickLaunchStatus];

/**
 * @public
 * @enum
 */
export const BatchGetErrorCode = {
  INTERNAL_SERVICE_ERROR: "INTERNAL_SERVICE_ERROR",
  RESOURCE_NOT_FOUND: "RESOURCE_NOT_FOUND",
} as const;
/**
 * @public
 */
export type BatchGetErrorCode = (typeof BatchGetErrorCode)[keyof typeof BatchGetErrorCode];

/**
 * @public
 * @enum
 */
export const PurchaseOptionBadgeType = {
  AMENDMENT: "AMENDMENT",
  AUTO_RENEW: "AUTO_RENEW",
  FUTURE_DATED: "FUTURE_DATED",
  PRIVATE_PRICING: "PRIVATE_PRICING",
  REPLACEMENT_OFFER: "REPLACEMENT_OFFER",
} as const;
/**
 * @public
 */
export type PurchaseOptionBadgeType = (typeof PurchaseOptionBadgeType)[keyof typeof PurchaseOptionBadgeType];

/**
 * @public
 * @enum
 */
export const PricingModelType = {
  BYOL: "BYOL",
  CONTRACT: "CONTRACT",
  FREE: "FREE",
  USAGE: "USAGE",
} as const;
/**
 * @public
 */
export type PricingModelType = (typeof PricingModelType)[keyof typeof PricingModelType];

/**
 * @public
 * @enum
 */
export const ResourceContentType = {
  EMAIL: "EMAIL",
  LINK: "LINK",
  OTHER: "OTHER",
  PHONE_NUMBER: "PHONE_NUMBER",
} as const;
/**
 * @public
 */
export type ResourceContentType = (typeof ResourceContentType)[keyof typeof ResourceContentType];

/**
 * @public
 * @enum
 */
export const SellerComplianceDocumentType = {
  IN_FORM_41: "IN_FORM_41",
  IN_NO_PERMANENT_ESTABLISHMENT_DECLARATION: "IN_NO_PERMANENT_ESTABLISHMENT_DECLARATION",
  IN_TAX_RESIDENCY_CERTIFICATE: "IN_TAX_RESIDENCY_CERTIFICATE",
} as const;
/**
 * @public
 */
export type SellerComplianceDocumentType =
  (typeof SellerComplianceDocumentType)[keyof typeof SellerComplianceDocumentType];

/**
 * @public
 * @enum
 */
export const ValidationExceptionReason = {
  INVALID_PAGINATION_TOKEN: "INVALID_PAGINATION_TOKEN",
  MALFORMED_REQUEST_PARAMETERS: "MALFORMED_REQUEST_PARAMETERS",
  PAGINATION_LIMIT_EXCEEDED: "PAGINATION_LIMIT_EXCEEDED",
} as const;
/**
 * @public
 */
export type ValidationExceptionReason = (typeof ValidationExceptionReason)[keyof typeof ValidationExceptionReason];

/**
 * @public
 * @enum
 */
export const DeployedOnAwsStatus = {
  DEPLOYED: "DEPLOYED",
  NOT_APPLICABLE: "NOT_APPLICABLE",
  NOT_DEPLOYED: "NOT_DEPLOYED",
} as const;
/**
 * @public
 */
export type DeployedOnAwsStatus = (typeof DeployedOnAwsStatus)[keyof typeof DeployedOnAwsStatus];

/**
 * @public
 * @enum
 */
export const PurchaseIndicatorType = {
  AVAILABLE_FOR_USE_WITHOUT_SUBSCRIPTION: "AVAILABLE_FOR_USE_WITHOUT_SUBSCRIPTION",
  NOT_AVAILABLE_FOR_SUBSCRIPTION: "NOT_AVAILABLE_FOR_SUBSCRIPTION",
} as const;
/**
 * @public
 */
export type PurchaseIndicatorType = (typeof PurchaseIndicatorType)[keyof typeof PurchaseIndicatorType];

/**
 * @public
 * @enum
 */
export const ResourceType = {
  MANUFACTURER_INSTRUCTIONS: "MANUFACTURER_INSTRUCTIONS",
  MANUFACTURER_SUPPORT: "MANUFACTURER_SUPPORT",
} as const;
/**
 * @public
 */
export type ResourceType = (typeof ResourceType)[keyof typeof ResourceType];

/**
 * @public
 * @enum
 */
export const SellerEngagementContentType = {
  LINK: "LINK",
} as const;
/**
 * @public
 */
export type SellerEngagementContentType =
  (typeof SellerEngagementContentType)[keyof typeof SellerEngagementContentType];

/**
 * @public
 * @enum
 */
export const SellerEngagementType = {
  BUY_NOW: "BUY_NOW",
  EXPRESS_PRIVATE_OFFER: "EXPRESS_PRIVATE_OFFER",
  REQUEST_FOR_DEMO: "REQUEST_FOR_DEMO",
  REQUEST_FOR_PRIVATE_OFFER: "REQUEST_FOR_PRIVATE_OFFER",
  TRY_FOR_FREE: "TRY_FOR_FREE",
} as const;
/**
 * @public
 */
export type SellerEngagementType = (typeof SellerEngagementType)[keyof typeof SellerEngagementType];

/**
 * @public
 * @enum
 */
export const ListingBadgeType = {
  AWS_FREE_TIER: "AWS_FREE_TIER",
  DEPLOYED_ON_AWS: "DEPLOYED_ON_AWS",
  FREE_TRIAL: "FREE_TRIAL",
  MULTI_PRODUCT: "MULTI_PRODUCT",
  QUICK_LAUNCH: "QUICK_LAUNCH",
} as const;
/**
 * @public
 */
export type ListingBadgeType = (typeof ListingBadgeType)[keyof typeof ListingBadgeType];

/**
 * @public
 * @enum
 */
export const PricingUnitType = {
  BANDWIDTH: "BANDWIDTH",
  DATA: "DATA",
  HOSTS: "HOSTS",
  REQUESTS: "REQUESTS",
  TIERS: "TIERS",
  UNITS: "UNITS",
  USERS: "USERS",
} as const;
/**
 * @public
 */
export type PricingUnitType = (typeof PricingUnitType)[keyof typeof PricingUnitType];

/**
 * @public
 * @enum
 */
export const ReviewSourceId = {
  AWS_MARKETPLACE: "AWS_MARKETPLACE",
  G2: "G2",
  PEERSPOT: "PEERSPOT",
} as const;
/**
 * @public
 */
export type ReviewSourceId = (typeof ReviewSourceId)[keyof typeof ReviewSourceId];

/**
 * @public
 * @enum
 */
export const TermType = {
  BYOL_PRICING_TERM: "ByolPricingTerm",
  COMMITMENT_TERM: "CommitmentTerm",
  CONFIGURABLE_UPFRONT_PRICING_TERM: "ConfigurableUpfrontPricingTerm",
  DISCOUNT_PRICING_TERM: "DiscountPricingTerm",
  FIXED_UPFRONT_PRICING_TERM: "FixedUpfrontPricingTerm",
  FREE_TRIAL_PRICING_TERM: "FreeTrialPricingTerm",
  LEGAL_TERM: "LegalTerm",
  NET_PAYMENT_TERM: "NetPaymentTerm",
  PAYMENT_SCHEDULE_TERM: "PaymentScheduleTerm",
  RECURRING_PAYMENT_TERM: "RecurringPaymentTerm",
  RENEWAL_TERM: "RenewalTerm",
  SUPPORT_TERM: "SupportTerm",
  USAGE_BASED_PRICING_TERM: "UsageBasedPricingTerm",
  VALIDITY_TERM: "ValidityTerm",
  VARIABLE_PAYMENT_TERM: "VariablePaymentTerm",
} as const;
/**
 * @public
 */
export type TermType = (typeof TermType)[keyof typeof TermType];

/**
 * @public
 * @enum
 */
export const RateCardConstraintType = {
  ALLOWED: "Allowed",
  DISALLOWED: "Disallowed",
} as const;
/**
 * @public
 */
export type RateCardConstraintType = (typeof RateCardConstraintType)[keyof typeof RateCardConstraintType];

/**
 * @public
 * @enum
 */
export const DimensionLabelType = {
  REGION: "Region",
  SAGEMAKER_OPTION: "SagemakerOption",
} as const;
/**
 * @public
 */
export type DimensionLabelType = (typeof DimensionLabelType)[keyof typeof DimensionLabelType];

/**
 * @public
 * @enum
 */
export const SelectorType = {
  DURATION: "Duration",
} as const;
/**
 * @public
 */
export type SelectorType = (typeof SelectorType)[keyof typeof SelectorType];

/**
 * @public
 * @enum
 */
export const LegalDocumentType = {
  CUSTOM_DSA: "CustomDsa",
  CUSTOM_EULA: "CustomEula",
  ENTERPRISE_EULA: "EnterpriseEula",
  STANDARD_DSA: "StandardDsa",
  STANDARD_EULA: "StandardEula",
} as const;
/**
 * @public
 */
export type LegalDocumentType = (typeof LegalDocumentType)[keyof typeof LegalDocumentType];

/**
 * @public
 * @enum
 */
export const BillingPeriodType = {
  MONTHLY: "Monthly",
} as const;
/**
 * @public
 */
export type BillingPeriodType = (typeof BillingPeriodType)[keyof typeof BillingPeriodType];

/**
 * @public
 * @enum
 */
export const VariablePaymentRequestApprovalStrategy = {
  AUTO_APPROVE_ON_CREATION: "AUTO_APPROVE_ON_CREATION",
  AUTO_APPROVE_ON_EXPIRATION: "AUTO_APPROVE_ON_EXPIRATION",
  WAIT_FOR_APPROVAL: "WAIT_FOR_APPROVAL",
} as const;
/**
 * @public
 */
export type VariablePaymentRequestApprovalStrategy =
  (typeof VariablePaymentRequestApprovalStrategy)[keyof typeof VariablePaymentRequestApprovalStrategy];

/**
 * @public
 * @enum
 */
export const PriceProtection = {
  DISABLED: "Disabled",
  ENABLED: "Enabled",
} as const;
/**
 * @public
 */
export type PriceProtection = (typeof PriceProtection)[keyof typeof PriceProtection];

/**
 * @public
 * @enum
 */
export const SaasQuickLaunchStatus = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type SaasQuickLaunchStatus = (typeof SaasQuickLaunchStatus)[keyof typeof SaasQuickLaunchStatus];

/**
 * @public
 * @enum
 */
export const ListingAttributeType = {
  CASE_STUDY: "CASE_STUDY",
  SPECIALIZATION_DETAIL: "SPECIALIZATION_DETAIL",
  TRUST_CENTER_CERTIFICATION: "TRUST_CENTER_CERTIFICATION",
  TRUST_CENTER_CONTROL: "TRUST_CENTER_CONTROL",
  TRUST_CENTER_DOCUMENT: "TRUST_CENTER_DOCUMENT",
  TRUST_CENTER_FAQ: "TRUST_CENTER_FAQ",
  TRUST_CENTER_SOURCE: "TRUST_CENTER_SOURCE",
  TRUST_CENTER_UPDATE: "TRUST_CENTER_UPDATE",
} as const;
/**
 * @public
 */
export type ListingAttributeType = (typeof ListingAttributeType)[keyof typeof ListingAttributeType];

/**
 * @public
 * @enum
 */
export const CaseStudyResourceType = {
  CASE_STUDY_WEBSITE: "CASE_STUDY_WEBSITE",
} as const;
/**
 * @public
 */
export type CaseStudyResourceType = (typeof CaseStudyResourceType)[keyof typeof CaseStudyResourceType];

/**
 * @public
 * @enum
 */
export const SpecializationType = {
  INDUSTRY: "INDUSTRY",
  SERVICES: "SERVICES",
  USE_CASE: "USE_CASE",
} as const;
/**
 * @public
 */
export type SpecializationType = (typeof SpecializationType)[keyof typeof SpecializationType];

/**
 * @public
 * @enum
 */
export const TrustCenterControlDomain = {
  AI_GOVERNANCE: "AI_GOVERNANCE",
  RESILIENCE: "RESILIENCE",
  SECURITY: "SECURITY",
} as const;
/**
 * @public
 */
export type TrustCenterControlDomain = (typeof TrustCenterControlDomain)[keyof typeof TrustCenterControlDomain];

/**
 * @public
 * @enum
 */
export const TrustCenterDocumentAccessType = {
  DOWNLOAD: "DOWNLOAD",
  REQUEST_ACCESS: "REQUEST_ACCESS",
  VIEW: "VIEW",
} as const;
/**
 * @public
 */
export type TrustCenterDocumentAccessType =
  (typeof TrustCenterDocumentAccessType)[keyof typeof TrustCenterDocumentAccessType];

/**
 * @public
 * @enum
 */
export const TrustCenterProvider = {
  DRATA: "DRATA",
  OTHER: "OTHER",
  VANTA: "VANTA",
} as const;
/**
 * @public
 */
export type TrustCenterProvider = (typeof TrustCenterProvider)[keyof typeof TrustCenterProvider];

/**
 * @public
 * @enum
 */
export const PurchaseOptionFilterType = {
  AVAILABILITY_STATUS: "AVAILABILITY_STATUS",
  PRODUCT_ID: "PRODUCT_ID",
  PURCHASE_OPTION_TYPE: "PURCHASE_OPTION_TYPE",
  SELLER_OF_RECORD_PROFILE_ID: "SELLER_OF_RECORD_PROFILE_ID",
  VISIBILITY_SCOPE: "VISIBILITY_SCOPE",
} as const;
/**
 * @public
 */
export type PurchaseOptionFilterType = (typeof PurchaseOptionFilterType)[keyof typeof PurchaseOptionFilterType];

/**
 * @public
 * @enum
 */
export const PurchaseOptionType = {
  OFFER: "OFFER",
  OFFERSET: "OFFERSET",
  PRINCIPAL_OFFER: "PRINCIPAL_OFFER",
} as const;
/**
 * @public
 */
export type PurchaseOptionType = (typeof PurchaseOptionType)[keyof typeof PurchaseOptionType];

/**
 * @public
 * @enum
 */
export const SearchFacetType = {
  AVERAGE_CUSTOMER_RATING: "AVERAGE_CUSTOMER_RATING",
  CATEGORY: "CATEGORY",
  CERTIFICATES: "CERTIFICATES",
  DEPLOYED_ON_AWS: "DEPLOYED_ON_AWS",
  FULFILLMENT_OPTION_TYPE: "FULFILLMENT_OPTION_TYPE",
  NUMBER_OF_PRODUCTS: "NUMBER_OF_PRODUCTS",
  PAYMENT_PROTOCOL: "PAYMENT_PROTOCOL",
  PRICING_MODEL: "PRICING_MODEL",
  PRICING_UNIT: "PRICING_UNIT",
  PUBLISHER: "PUBLISHER",
  SELLER_ENGAGEMENT: "SELLER_ENGAGEMENT",
  SPECIALIZATION: "SPECIALIZATION",
  SPECIALIZATION_CATEGORY: "SPECIALIZATION_CATEGORY",
  TRUST_CENTER: "TRUST_CENTER",
} as const;
/**
 * @public
 */
export type SearchFacetType = (typeof SearchFacetType)[keyof typeof SearchFacetType];

/**
 * @public
 * @enum
 */
export const SearchFilterType = {
  CATEGORY: "CATEGORY",
  CERTIFICATES: "CERTIFICATES",
  DEPLOYED_ON_AWS: "DEPLOYED_ON_AWS",
  FULFILLMENT_OPTION_TYPE: "FULFILLMENT_OPTION_TYPE",
  MAX_AVERAGE_CUSTOMER_RATING: "MAX_AVERAGE_CUSTOMER_RATING",
  MIN_AVERAGE_CUSTOMER_RATING: "MIN_AVERAGE_CUSTOMER_RATING",
  NUMBER_OF_PRODUCTS: "NUMBER_OF_PRODUCTS",
  PAYMENT_PROTOCOL: "PAYMENT_PROTOCOL",
  PRICING_MODEL: "PRICING_MODEL",
  PRICING_UNIT: "PRICING_UNIT",
  PRODUCT_ID: "PRODUCT_ID",
  PUBLISHER: "PUBLISHER",
  SELLER_ENGAGEMENT: "SELLER_ENGAGEMENT",
  SPECIALIZATION: "SPECIALIZATION",
  SPECIALIZATION_CATEGORY: "SPECIALIZATION_CATEGORY",
  TRUST_CENTER: "TRUST_CENTER",
} as const;
/**
 * @public
 */
export type SearchFilterType = (typeof SearchFilterType)[keyof typeof SearchFilterType];

/**
 * @public
 * @enum
 */
export const SearchListingsSortBy = {
  AVERAGE_CUSTOMER_RATING: "AVERAGE_CUSTOMER_RATING",
  RELEVANCE: "RELEVANCE",
} as const;
/**
 * @public
 */
export type SearchListingsSortBy = (typeof SearchListingsSortBy)[keyof typeof SearchListingsSortBy];

/**
 * @public
 * @enum
 */
export const SearchListingsSortOrder = {
  ASCENDING: "ASCENDING",
  DESCENDING: "DESCENDING",
} as const;
/**
 * @public
 */
export type SearchListingsSortOrder = (typeof SearchListingsSortOrder)[keyof typeof SearchListingsSortOrder];

/**
 * @public
 * @enum
 */
export const PaymentProtocolType = {
  X402: "X402",
} as const;
/**
 * @public
 */
export type PaymentProtocolType = (typeof PaymentProtocolType)[keyof typeof PaymentProtocolType];
