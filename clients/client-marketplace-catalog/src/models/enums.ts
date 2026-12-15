// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const AmiProductVisibilityString = {
  Draft: "Draft",
  Limited: "Limited",
  Public: "Public",
  Restricted: "Restricted",
} as const;
/**
 * @public
 */
export type AmiProductVisibilityString = (typeof AmiProductVisibilityString)[keyof typeof AmiProductVisibilityString];

/**
 * @public
 * @enum
 */
export const AmiProductSortBy = {
  EntityId: "EntityId",
  LastModifiedDate: "LastModifiedDate",
  ProductTitle: "ProductTitle",
  Visibility: "Visibility",
} as const;
/**
 * @public
 */
export type AmiProductSortBy = (typeof AmiProductSortBy)[keyof typeof AmiProductSortBy];

/**
 * @public
 * @enum
 */
export const SortOrder = {
  ASCENDING: "ASCENDING",
  DESCENDING: "DESCENDING",
} as const;
/**
 * @public
 */
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];

/**
 * @public
 * @enum
 */
export const AssessmentResult = {
  FAIL: "FAIL",
  PASS: "PASS",
} as const;
/**
 * @public
 */
export type AssessmentResult = (typeof AssessmentResult)[keyof typeof AssessmentResult];

/**
 * @public
 * @enum
 */
export const ListingQualityTier = {
  BASIC: "BASIC",
  EXCELLENT: "EXCELLENT",
  NEEDS_IMPROVEMENT: "NEEDS_IMPROVEMENT",
  STRONG: "STRONG",
} as const;
/**
 * @public
 */
export type ListingQualityTier = (typeof ListingQualityTier)[keyof typeof ListingQualityTier];

/**
 * @public
 * @enum
 */
export const ValidationExceptionReason = {
  CANNOT_PARSE: "CannotParse",
  FIELD_VALIDATION_FAILED: "FieldValidationFailed",
  OTHER: "Other",
  UNKNOWN_OPERATION: "UnknownOperation",
} as const;
/**
 * @public
 */
export type ValidationExceptionReason = (typeof ValidationExceptionReason)[keyof typeof ValidationExceptionReason];

/**
 * @public
 * @enum
 */
export const ControlAssessmentResult = {
  EXEMPTION_PASS: "EXEMPTION_PASS",
  FAIL: "FAIL",
  NOT_EXECUTED: "NOT_EXECUTED",
  PASS: "PASS",
} as const;
/**
 * @public
 */
export type ControlAssessmentResult = (typeof ControlAssessmentResult)[keyof typeof ControlAssessmentResult];

/**
 * @public
 * @enum
 */
export const RecommendedFeatureId = {
  FREE_TRIAL: "FREE_TRIAL",
  PROMOTIONAL_MEDIA: "PROMOTIONAL_MEDIA",
  QUICK_LAUNCH: "QUICK_LAUNCH",
  REQUEST_A_DEMO: "REQUEST_A_DEMO",
  REQUEST_PRIVATE_OFFER: "REQUEST_PRIVATE_OFFER",
} as const;
/**
 * @public
 */
export type RecommendedFeatureId = (typeof RecommendedFeatureId)[keyof typeof RecommendedFeatureId];

/**
 * @public
 * @enum
 */
export const RecommendationSeverity = {
  ADVISORY: "ADVISORY",
  BLOCKING: "BLOCKING",
} as const;
/**
 * @public
 */
export type RecommendationSeverity = (typeof RecommendationSeverity)[keyof typeof RecommendationSeverity];

/**
 * @public
 * @enum
 */
export const RecommendedFeatureStatus = {
  FAIL: "FAIL",
  PASS: "PASS",
} as const;
/**
 * @public
 */
export type RecommendedFeatureStatus = (typeof RecommendedFeatureStatus)[keyof typeof RecommendedFeatureStatus];

/**
 * @public
 * @enum
 */
export const ListingFindingStatus = {
  FAIL: "FAIL",
  PASS: "PASS",
} as const;
/**
 * @public
 */
export type ListingFindingStatus = (typeof ListingFindingStatus)[keyof typeof ListingFindingStatus];

/**
 * @public
 * @enum
 */
export const ContentRecommendationStatus = {
  GENERATED: "GENERATED",
  INSUFFICIENT_CONTEXT: "INSUFFICIENT_CONTEXT",
} as const;
/**
 * @public
 */
export type ContentRecommendationStatus =
  (typeof ContentRecommendationStatus)[keyof typeof ContentRecommendationStatus];

/**
 * @public
 * @enum
 */
export const VerificationSource = {
  AWS_VERIFIED: "AWS_VERIFIED",
  SELF_ATTESTED: "SELF_ATTESTED",
} as const;
/**
 * @public
 */
export type VerificationSource = (typeof VerificationSource)[keyof typeof VerificationSource];

/**
 * @public
 * @enum
 */
export const FailureCode = {
  ClientError: "CLIENT_ERROR",
  ServerFault: "SERVER_FAULT",
} as const;
/**
 * @public
 */
export type FailureCode = (typeof FailureCode)[keyof typeof FailureCode];

/**
 * @public
 * @enum
 */
export const Intent = {
  APPLY: "APPLY",
  VALIDATE: "VALIDATE",
} as const;
/**
 * @public
 */
export type Intent = (typeof Intent)[keyof typeof Intent];

/**
 * @public
 * @enum
 */
export const ChangeStatus = {
  APPLYING: "APPLYING",
  CANCELLED: "CANCELLED",
  FAILED: "FAILED",
  PREPARING: "PREPARING",
  SUCCEEDED: "SUCCEEDED",
} as const;
/**
 * @public
 */
export type ChangeStatus = (typeof ChangeStatus)[keyof typeof ChangeStatus];

/**
 * @public
 * @enum
 */
export const ContainerProductVisibilityString = {
  Draft: "Draft",
  Limited: "Limited",
  Public: "Public",
  Restricted: "Restricted",
} as const;
/**
 * @public
 */
export type ContainerProductVisibilityString =
  (typeof ContainerProductVisibilityString)[keyof typeof ContainerProductVisibilityString];

/**
 * @public
 * @enum
 */
export const DataProductVisibilityString = {
  Draft: "Draft",
  Limited: "Limited",
  Public: "Public",
  Restricted: "Restricted",
  Unavailable: "Unavailable",
} as const;
/**
 * @public
 */
export type DataProductVisibilityString =
  (typeof DataProductVisibilityString)[keyof typeof DataProductVisibilityString];

/**
 * @public
 * @enum
 */
export const ExpressPrivateOfferConfigurationStateString = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
} as const;
/**
 * @public
 */
export type ExpressPrivateOfferConfigurationStateString =
  (typeof ExpressPrivateOfferConfigurationStateString)[keyof typeof ExpressPrivateOfferConfigurationStateString];

/**
 * @public
 * @enum
 */
export const MachineLearningProductVisibilityString = {
  Draft: "Draft",
  Limited: "Limited",
  Public: "Public",
  Restricted: "Restricted",
} as const;
/**
 * @public
 */
export type MachineLearningProductVisibilityString =
  (typeof MachineLearningProductVisibilityString)[keyof typeof MachineLearningProductVisibilityString];

/**
 * @public
 * @enum
 */
export const OfferCreatedBySourceString = {
  AwsMarketplace: "AwsMarketplace",
  Seller: "Seller",
} as const;
/**
 * @public
 */
export type OfferCreatedBySourceString = (typeof OfferCreatedBySourceString)[keyof typeof OfferCreatedBySourceString];

/**
 * @public
 * @enum
 */
export const OfferStateString = {
  Draft: "Draft",
  Released: "Released",
} as const;
/**
 * @public
 */
export type OfferStateString = (typeof OfferStateString)[keyof typeof OfferStateString];

/**
 * @public
 * @enum
 */
export const OfferTargetAgreementIntentString = {
  Amend: "Amend",
  Renew: "Renew",
} as const;
/**
 * @public
 */
export type OfferTargetAgreementIntentString =
  (typeof OfferTargetAgreementIntentString)[keyof typeof OfferTargetAgreementIntentString];

/**
 * @public
 * @enum
 */
export const OfferTargetingString = {
  BuyerAccounts: "BuyerAccounts",
  CountryCodes: "CountryCodes",
  None: "None",
  ParticipatingPrograms: "ParticipatingPrograms",
} as const;
/**
 * @public
 */
export type OfferTargetingString = (typeof OfferTargetingString)[keyof typeof OfferTargetingString];

/**
 * @public
 * @enum
 */
export const OfferSetStateString = {
  Draft: "Draft",
  Released: "Released",
} as const;
/**
 * @public
 */
export type OfferSetStateString = (typeof OfferSetStateString)[keyof typeof OfferSetStateString];

/**
 * @public
 * @enum
 */
export const PrincipalOfferAcceptanceStrategyString = {
  AutoAcceptance: "AutoAcceptance",
} as const;
/**
 * @public
 */
export type PrincipalOfferAcceptanceStrategyString =
  (typeof PrincipalOfferAcceptanceStrategyString)[keyof typeof PrincipalOfferAcceptanceStrategyString];

/**
 * @public
 * @enum
 */
export const PrincipalOfferStateString = {
  Draft: "Draft",
  Released: "Released",
} as const;
/**
 * @public
 */
export type PrincipalOfferStateString = (typeof PrincipalOfferStateString)[keyof typeof PrincipalOfferStateString];

/**
 * @public
 * @enum
 */
export const PrincipalOfferTargetAgreementIntentString = {
  Amend: "Amend",
} as const;
/**
 * @public
 */
export type PrincipalOfferTargetAgreementIntentString =
  (typeof PrincipalOfferTargetAgreementIntentString)[keyof typeof PrincipalOfferTargetAgreementIntentString];

/**
 * @public
 * @enum
 */
export const ResaleAuthorizationResellerRoleString = {
  ChannelPartner: "ChannelPartner",
  Distributor: "Distributor",
} as const;
/**
 * @public
 */
export type ResaleAuthorizationResellerRoleString =
  (typeof ResaleAuthorizationResellerRoleString)[keyof typeof ResaleAuthorizationResellerRoleString];

/**
 * @public
 * @enum
 */
export const ResaleAuthorizationStatusString = {
  Active: "Active",
  Draft: "Draft",
  Restricted: "Restricted",
} as const;
/**
 * @public
 */
export type ResaleAuthorizationStatusString =
  (typeof ResaleAuthorizationStatusString)[keyof typeof ResaleAuthorizationStatusString];

/**
 * @public
 * @enum
 */
export const SaaSProductVisibilityString = {
  Draft: "Draft",
  Limited: "Limited",
  Public: "Public",
  Restricted: "Restricted",
} as const;
/**
 * @public
 */
export type SaaSProductVisibilityString =
  (typeof SaaSProductVisibilityString)[keyof typeof SaaSProductVisibilityString];

/**
 * @public
 * @enum
 */
export const SubsidiaryAuthorizationStatusString = {
  Active: "Active",
  Draft: "Draft",
  Restricted: "Restricted",
} as const;
/**
 * @public
 */
export type SubsidiaryAuthorizationStatusString =
  (typeof SubsidiaryAuthorizationStatusString)[keyof typeof SubsidiaryAuthorizationStatusString];

/**
 * @public
 * @enum
 */
export const ContainerProductSortBy = {
  CompatibleAWSServices: "CompatibleAWSServices",
  EntityId: "EntityId",
  LastModifiedDate: "LastModifiedDate",
  ProductTitle: "ProductTitle",
  Visibility: "Visibility",
} as const;
/**
 * @public
 */
export type ContainerProductSortBy = (typeof ContainerProductSortBy)[keyof typeof ContainerProductSortBy];

/**
 * @public
 * @enum
 */
export const DataProductSortBy = {
  EntityId: "EntityId",
  LastModifiedDate: "LastModifiedDate",
  ProductTitle: "ProductTitle",
  Visibility: "Visibility",
} as const;
/**
 * @public
 */
export type DataProductSortBy = (typeof DataProductSortBy)[keyof typeof DataProductSortBy];

/**
 * @public
 * @enum
 */
export const ExpressPrivateOfferConfigurationSortBy = {
  EntityId: "EntityId",
  LastModifiedDate: "LastModifiedDate",
  ProductId: "ProductId",
  State: "State",
} as const;
/**
 * @public
 */
export type ExpressPrivateOfferConfigurationSortBy =
  (typeof ExpressPrivateOfferConfigurationSortBy)[keyof typeof ExpressPrivateOfferConfigurationSortBy];

/**
 * @public
 * @enum
 */
export const MachineLearningProductSortBy = {
  EntityId: "EntityId",
  LastModifiedDate: "LastModifiedDate",
  ProductTitle: "ProductTitle",
  Visibility: "Visibility",
} as const;
/**
 * @public
 */
export type MachineLearningProductSortBy =
  (typeof MachineLearningProductSortBy)[keyof typeof MachineLearningProductSortBy];

/**
 * @public
 * @enum
 */
export const OfferSetSortBy = {
  EntityId: "EntityId",
  LastModifiedDate: "LastModifiedDate",
  Name: "Name",
  ReleaseDate: "ReleaseDate",
  SolutionId: "SolutionId",
  State: "State",
} as const;
/**
 * @public
 */
export type OfferSetSortBy = (typeof OfferSetSortBy)[keyof typeof OfferSetSortBy];

/**
 * @public
 * @enum
 */
export const OfferSortBy = {
  AvailabilityEndDate: "AvailabilityEndDate",
  BuyerAccounts: "BuyerAccounts",
  CreatedBySource: "CreatedBySource",
  EntityId: "EntityId",
  LastModifiedDate: "LastModifiedDate",
  Name: "Name",
  OfferSetId: "OfferSetId",
  ProductId: "ProductId",
  ReleaseDate: "ReleaseDate",
  ResaleAuthorizationId: "ResaleAuthorizationId",
  State: "State",
  SubsidiaryAuthorizationId: "SubsidiaryAuthorizationId",
  TargetAgreementId: "TargetAgreementId",
  TargetAgreementIntent: "TargetAgreementIntent",
  Targeting: "Targeting",
} as const;
/**
 * @public
 */
export type OfferSortBy = (typeof OfferSortBy)[keyof typeof OfferSortBy];

/**
 * @public
 * @enum
 */
export const PrincipalOfferSortBy = {
  AcceptanceStrategy: "AcceptanceStrategy",
  AvailabilityEndDate: "AvailabilityEndDate",
  BuyerAccounts: "BuyerAccounts",
  EntityId: "EntityId",
  LastModifiedDate: "LastModifiedDate",
  Name: "Name",
  ReleaseDate: "ReleaseDate",
  State: "State",
  TargetAgreementId: "TargetAgreementId",
  TargetAgreementIntent: "TargetAgreementIntent",
} as const;
/**
 * @public
 */
export type PrincipalOfferSortBy = (typeof PrincipalOfferSortBy)[keyof typeof PrincipalOfferSortBy];

/**
 * @public
 * @enum
 */
export const ResaleAuthorizationSortBy = {
  AvailabilityEndDate: "AvailabilityEndDate",
  CreatedDate: "CreatedDate",
  EntityId: "EntityId",
  IssuerAccountId: "IssuerAccountId",
  LastModifiedDate: "LastModifiedDate",
  ManufacturerAccountId: "ManufacturerAccountId",
  ManufacturerLegalName: "ManufacturerLegalName",
  Name: "Name",
  OfferExtendedStatus: "OfferExtendedStatus",
  ProductId: "ProductId",
  ProductName: "ProductName",
  ResellerAccountID: "ResellerAccountID",
  ResellerLegalName: "ResellerLegalName",
  ResellerRole: "ResellerRole",
  SourceAuthorization: "SourceAuthorization",
  Status: "Status",
} as const;
/**
 * @public
 */
export type ResaleAuthorizationSortBy = (typeof ResaleAuthorizationSortBy)[keyof typeof ResaleAuthorizationSortBy];

/**
 * @public
 * @enum
 */
export const SaaSProductSortBy = {
  DeliveryOptionTypes: "DeliveryOptionTypes",
  EntityId: "EntityId",
  LastModifiedDate: "LastModifiedDate",
  ProductTitle: "ProductTitle",
  Visibility: "Visibility",
} as const;
/**
 * @public
 */
export type SaaSProductSortBy = (typeof SaaSProductSortBy)[keyof typeof SaaSProductSortBy];

/**
 * @public
 * @enum
 */
export const SubsidiaryAuthorizationSortBy = {
  CreatedDate: "CreatedDate",
  EntityId: "EntityId",
  LastModifiedDate: "LastModifiedDate",
  ResourceId: "ResourceId",
  Status: "Status",
  SubsidiaryAccountId: "SubsidiaryAccountId",
} as const;
/**
 * @public
 */
export type SubsidiaryAuthorizationSortBy =
  (typeof SubsidiaryAuthorizationSortBy)[keyof typeof SubsidiaryAuthorizationSortBy];

/**
 * @public
 * @enum
 */
export const OwnershipType = {
  SELF: "SELF",
  SHARED: "SHARED",
} as const;
/**
 * @public
 */
export type OwnershipType = (typeof OwnershipType)[keyof typeof OwnershipType];
