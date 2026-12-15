// smithy-typescript generated code
import type { DocumentType as __DocumentType } from "@smithy/types";

import type {
  AmiProductSortBy,
  AmiProductVisibilityString,
  AssessmentResult,
  ChangeStatus,
  ContainerProductSortBy,
  ContainerProductVisibilityString,
  ContentRecommendationStatus,
  ControlAssessmentResult,
  DataProductSortBy,
  DataProductVisibilityString,
  ExpressPrivateOfferConfigurationSortBy,
  ExpressPrivateOfferConfigurationStateString,
  FailureCode,
  Intent,
  ListingFindingStatus,
  ListingQualityTier,
  MachineLearningProductSortBy,
  MachineLearningProductVisibilityString,
  OfferCreatedBySourceString,
  OfferSetSortBy,
  OfferSetStateString,
  OfferSortBy,
  OfferStateString,
  OfferTargetAgreementIntentString,
  OfferTargetingString,
  OwnershipType,
  PrincipalOfferAcceptanceStrategyString,
  PrincipalOfferSortBy,
  PrincipalOfferStateString,
  PrincipalOfferTargetAgreementIntentString,
  RecommendationSeverity,
  RecommendedFeatureId,
  RecommendedFeatureStatus,
  ResaleAuthorizationResellerRoleString,
  ResaleAuthorizationSortBy,
  ResaleAuthorizationStatusString,
  SaaSProductSortBy,
  SaaSProductVisibilityString,
  SortOrder,
  SubsidiaryAuthorizationSortBy,
  SubsidiaryAuthorizationStatusString,
  ValidationExceptionReason,
  VerificationSource,
} from "./enums";

/**
 * <p>An additional resource for a listing, with its type, display text, and URL.</p>
 * @public
 */
export interface AdditionalResource {
  /**
   * <p>The type of the resource. Currently, the only value that the service returns is
   *             <code>Link</code>.</p>
   * @public
   */
  Type: string | undefined;

  /**
   * <p>The text to display for the resource.</p>
   * @public
   */
  Text: string | undefined;

  /**
   * <p>The URL of the resource.</p>
   * @public
   */
  Url: string | undefined;
}

/**
 * <p>A proposed set of additional resources for a listing.</p>
 * @public
 */
export interface AdditionalResourcesAlternative {
  /**
   * <p>The proposed additional resources.</p>
   * @public
   */
  Value: AdditionalResource[] | undefined;

  /**
   * <p>Why this alternative is recommended.</p>
   * @public
   */
  Rationale: string | undefined;
}

/**
 * <p>Object that allows filtering on entity id of an AMI product.</p>
 * @public
 */
export interface AmiProductEntityIdFilter {
  /**
   * <p>A string array of unique entity id values to be filtered on.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>Object that contains date range of the last modified date to be filtered on. You can optionally provide a <code>BeforeValue</code> and/or <code>AfterValue</code>. Both are inclusive.</p>
 * @public
 */
export interface AmiProductLastModifiedDateFilterDateRange {
  /**
   * <p>Date after which the AMI product was last modified.</p>
   * @public
   */
  AfterValue?: string | undefined;

  /**
   * <p>Date before which the AMI product was last modified.</p>
   * @public
   */
  BeforeValue?: string | undefined;
}

/**
 * <p>Object that allows filtering based on the last modified date of AMI products.</p>
 * @public
 */
export interface AmiProductLastModifiedDateFilter {
  /**
   * <p>Dates between which the AMI product was last modified.</p>
   * @public
   */
  DateRange?: AmiProductLastModifiedDateFilterDateRange | undefined;
}

/**
 * <p>Object that allows filtering on product title.</p>
 * @public
 */
export interface AmiProductTitleFilter {
  /**
   * <p>A string array of unique product title values to be filtered on.</p>
   * @public
   */
  ValueList?: string[] | undefined;

  /**
   * <p>A string that will be the <code>wildCard</code> input for product tile filter. It matches the provided value as a substring in the actual value.</p>
   * @public
   */
  WildCardValue?: string | undefined;
}

/**
 * <p>Object that allows filtering on the visibility of the product in the AWS Marketplace.</p>
 * @public
 */
export interface AmiProductVisibilityFilter {
  /**
   * <p>A string array of unique visibility values to be filtered on.</p>
   * @public
   */
  ValueList?: AmiProductVisibilityString[] | undefined;
}

/**
 * <p>Object containing all the filter fields for AMI products. Client can add only one wildcard filter and a maximum of 8
 *             filters in a single <code>ListEntities</code> request.</p>
 * @public
 */
export interface AmiProductFilters {
  /**
   * <p>Unique identifier for the AMI product.</p>
   * @public
   */
  EntityId?: AmiProductEntityIdFilter | undefined;

  /**
   * <p>The last date on which the AMI product was modified.</p>
   * @public
   */
  LastModifiedDate?: AmiProductLastModifiedDateFilter | undefined;

  /**
   * <p>The title of the AMI product.</p>
   * @public
   */
  ProductTitle?: AmiProductTitleFilter | undefined;

  /**
   * <p>The visibility of the AMI product.</p>
   * @public
   */
  Visibility?: AmiProductVisibilityFilter | undefined;
}

/**
 * <p>Objects that allows sorting on AMI products based on certain fields and sorting order.</p>
 * @public
 */
export interface AmiProductSort {
  /**
   * <p>Field to sort the AMI products by.</p>
   * @public
   */
  SortBy?: AmiProductSortBy | undefined;

  /**
   * <p>The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>DESCENDING</code>.</p>
   * @public
   */
  SortOrder?: SortOrder | undefined;
}

/**
 * <p>Object that contains summarized information about an AMI product.</p>
 * @public
 */
export interface AmiProductSummary {
  /**
   * <p>The title of the AMI product.</p>
   * @public
   */
  ProductTitle?: string | undefined;

  /**
   * <p>The lifecycle of the AMI product.</p>
   * @public
   */
  Visibility?: AmiProductVisibilityString | undefined;
}

/**
 * <p>Filters that apply to assessments performed against the AMI Security framework.</p>
 * @public
 */
export interface AMISecurityFilters {
  /**
   * <p>The unique ID of the delivery option whose AMI Security assessments you want to
   *             list.</p>
   * @public
   */
  DeliveryOptionId?: string | undefined;
}

/**
 * <p>The details of the resource assessed under the AMI Security framework.</p>
 * @public
 */
export interface AMISecuritySummary {
  /**
   * <p>The unique ID of the delivery option that was evaluated.</p>
   * @public
   */
  DeliveryOptionId?: string | undefined;
}

/**
 * <p>Identifies the entity or change set that was assessed.</p>
 * @public
 */
export interface AssessmentTargetSummary {
  /**
   * <p>The unique ID of the entity that was assessed.</p>
   * @public
   */
  EntityId?: string | undefined;

  /**
   * <p>The unique ID of the change set that was assessed.</p>
   * @public
   */
  ChangeSetId?: string | undefined;
}

/**
 * <p>The details of the resource assessed under the Container Security framework.</p>
 * @public
 */
export interface ContainerSecuritySummary {
  /**
   * <p>The unique ID of the delivery option that was evaluated.</p>
   * @public
   */
  DeliveryOptionId?: string | undefined;
}

/**
 * <p>The details of the resource assessed under the Listing Quality framework.</p>
 * @public
 */
export interface ListingQualitySummary {
  /**
   * <p>The quality tier of the listing. Valid values are <code>NEEDS_IMPROVEMENT</code>,
   *             <code>BASIC</code>, <code>STRONG</code>, and <code>EXCELLENT</code>.</p>
   * @public
   */
  Tier: ListingQualityTier | undefined;

  /**
   * <p>The revision of the entity that the tier was evaluated against. To check whether the
   *             tier is out of date, compare this value with the current revision of the entity.</p>
   * @public
   */
  EntityRevision?: string | undefined;
}

/**
 * <p>The details of the resource assessed under the Listing Recommendations framework.</p>
 * @public
 */
export interface ListingRecommendationsSummary {
  /**
   * <p>The quality tier of the listing. Valid values are <code>NEEDS_IMPROVEMENT</code>,
   *             <code>BASIC</code>, <code>STRONG</code>, and <code>EXCELLENT</code>.</p>
   * @public
   */
  Tier: ListingQualityTier | undefined;

  /**
   * <p>The revision of the entity that the recommendations were generated against. To check whether
   *             the recommendations are out of date, compare this value with the current revision of the
   *             entity.</p>
   * @public
   */
  EntityRevision?: string | undefined;
}

/**
 * <p>The framework-specific details of the assessed resource. Exactly one member is set,
 *             corresponding to the framework that was assessed.</p>
 * @public
 */
export type FrameworkSummary =
  | FrameworkSummary.AMISecuritySummaryMember
  | FrameworkSummary.ContainerSecuritySummaryMember
  | FrameworkSummary.ListingQualitySummaryMember
  | FrameworkSummary.ListingRecommendationsSummaryMember
  | FrameworkSummary.$UnknownMember;

/**
 * @public
 */
export namespace FrameworkSummary {
  /**
   * <p>The details of the resource assessed under the AMI Security framework.</p>
   * @public
   */
  export interface AMISecuritySummaryMember {
    AMISecuritySummary: AMISecuritySummary;
    ContainerSecuritySummary?: never;
    ListingQualitySummary?: never;
    ListingRecommendationsSummary?: never;
    $unknown?: never;
  }

  /**
   * <p>The details of the resource assessed under the Container Security framework.</p>
   * @public
   */
  export interface ContainerSecuritySummaryMember {
    AMISecuritySummary?: never;
    ContainerSecuritySummary: ContainerSecuritySummary;
    ListingQualitySummary?: never;
    ListingRecommendationsSummary?: never;
    $unknown?: never;
  }

  /**
   * <p>The details of the resource assessed under the Listing Quality framework.</p>
   * @public
   */
  export interface ListingQualitySummaryMember {
    AMISecuritySummary?: never;
    ContainerSecuritySummary?: never;
    ListingQualitySummary: ListingQualitySummary;
    ListingRecommendationsSummary?: never;
    $unknown?: never;
  }

  /**
   * <p>The details of the resource assessed under the Listing Recommendations framework.</p>
   * @public
   */
  export interface ListingRecommendationsSummaryMember {
    AMISecuritySummary?: never;
    ContainerSecuritySummary?: never;
    ListingQualitySummary?: never;
    ListingRecommendationsSummary: ListingRecommendationsSummary;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    AMISecuritySummary?: never;
    ContainerSecuritySummary?: never;
    ListingQualitySummary?: never;
    ListingRecommendationsSummary?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    AMISecuritySummary: (value: AMISecuritySummary) => T;
    ContainerSecuritySummary: (value: ContainerSecuritySummary) => T;
    ListingQualitySummary: (value: ListingQualitySummary) => T;
    ListingRecommendationsSummary: (value: ListingRecommendationsSummary) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Summarized information about an assessment.</p>
 * @public
 */
export interface AssessmentSummary {
  /**
   * <p>The ARN associated with the assessment.</p>
   * @public
   */
  AssessmentArn?: string | undefined;

  /**
   * <p>The unique ID of the assessment.</p>
   * @public
   */
  AssessmentId?: string | undefined;

  /**
   * <p>The identifier of the framework that was evaluated by this assessment, in the format
   *             <code>frameworkId@version</code> (for example,
   *             <code>AMISecurity@1.0</code>).</p>
   * @public
   */
  FrameworkId?: string | undefined;

  /**
   * <p>Identifies the entity or change set that was assessed.</p>
   * @public
   */
  AssessmentTargetSummary?: AssessmentTargetSummary | undefined;

  /**
   * <p>The framework-specific details of the assessed resource. The set member corresponds
   *             to the framework identified by <code>FrameworkId</code>.</p>
   * @public
   */
  FrameworkSummary?: FrameworkSummary | undefined;

  /**
   * <p>The overall result of the assessment.</p>
   * @public
   */
  AssessmentResult?: AssessmentResult | undefined;

  /**
   * <p>The date and time the assessment was created, in ISO 8601 format
   *             (<code>2018-02-27T13:45:22Z</code>).</p>
   * @public
   */
  CreatedAt?: string | undefined;

  /**
   * <p>The date and time the assessment expires, in ISO 8601 format
   *             (<code>2018-02-27T13:45:22Z</code>).</p>
   * @public
   */
  ExpiresAt?: string | undefined;
}

/**
 * <p>Filters assessment list results by the resource that was assessed. Provide an entity
 *             identifier, a change set identifier, or both.</p>
 * @public
 */
export interface AssessmentTargetFilter {
  /**
   * <p>The unique ID of the entity whose assessments you want to list.</p>
   * @public
   */
  EntityId?: string | undefined;

  /**
   * <p>The unique ID of the change set that triggered the assessments you want to
   *             list.</p>
   * @public
   */
  ChangeSetId?: string | undefined;

  /**
   * <p>A list of up to 50 entity IDs whose assessments you want to list. The response includes
   *             only the latest published assessment of each entity. You must also specify
   *             <code>FrameworkId</code> in the request, and you can't combine <code>EntityIds</code>
   *             with <code>EntityId</code> or <code>ChangeSetId</code>.</p>
   * @public
   */
  EntityIds?: string[] | undefined;
}

/**
 * <p>An object that contains entity ID and the catalog in which the entity is present.</p>
 * @public
 */
export interface EntityRequest {
  /**
   * <p>The name of the catalog the entity is present in. The only value at this time is
   *                 <code>AWSMarketplace</code>.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The ID of the entity.</p>
   * @public
   */
  EntityId: string | undefined;
}

/**
 * @public
 */
export interface BatchDescribeEntitiesRequest {
  /**
   * <p>List of entity IDs and the catalogs the entities are present in.</p>
   * @public
   */
  EntityRequestList: EntityRequest[] | undefined;
}

/**
 * <p>An object that contains metadata and details about the entity.</p>
 * @public
 */
export interface EntityDetail {
  /**
   * <p>The entity type of the entity, in the format of
   *             <code>EntityType@Version</code>.</p>
   * @public
   */
  EntityType?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the entity.</p>
   * @public
   */
  EntityArn?: string | undefined;

  /**
   * <p>The ID of the entity, in the format of <code>EntityId@RevisionId</code>.</p>
   * @public
   */
  EntityIdentifier?: string | undefined;

  /**
   * <p>The last time the entity was modified.</p>
   * @public
   */
  LastModifiedDate?: string | undefined;

  /**
   * <p>An object that contains all the details of the entity.</p>
   * @public
   */
  DetailsDocument?: __DocumentType | undefined;
}

/**
 * <p>An object that contains an error code and error message.</p>
 * @public
 */
export interface BatchDescribeErrorDetail {
  /**
   * <p>The error code returned.</p>
   * @public
   */
  ErrorCode?: string | undefined;

  /**
   * <p>The error message returned.</p>
   * @public
   */
  ErrorMessage?: string | undefined;
}

/**
 * @public
 */
export interface BatchDescribeEntitiesResponse {
  /**
   * <p>Details about each entity.</p>
   * @public
   */
  EntityDetails?: Record<string, EntityDetail> | undefined;

  /**
   * <p>A map of errors returned, with <code>EntityId</code> as the key and
   *                 <code>errorDetail</code> as the value.</p>
   * @public
   */
  Errors?: Record<string, BatchDescribeErrorDetail> | undefined;
}

/**
 * <p>Detailed information about a single request field that failed
 *             validation, including the field's location, the reason it failed, and a
 *             human-readable message.</p>
 * @public
 */
export interface ValidationExceptionField {
  /**
   * <p>The reason the field failed validation.</p>
   * @public
   */
  Reason?: ValidationExceptionReason | undefined;

  /**
   * <p>The entity type the failing field applies to, if the field is on a
   *             specific entity. For example, <code>AmiProduct@1.0</code>.</p>
   * @public
   */
  EntityType?: string | undefined;

  /**
   * <p>The entity identifier the failing field applies to, if the field is on a
   *             specific entity.</p>
   * @public
   */
  EntityId?: string | undefined;

  /**
   * <p>The change type the failing field applies to, if the field is part of a
   *             change request. For example, <code>AddDeliveryOptions</code>.</p>
   * @public
   */
  ChangeType?: string | undefined;

  /**
   * <p>The name of the request field that failed validation, expressed as a
   *             JSON path (for example, <code>Details.DeliveryOptions[0].Type</code>).</p>
   * @public
   */
  Field?: string | undefined;

  /**
   * <p>A human-readable message describing why the field failed
   *             validation.</p>
   * @public
   */
  Message?: string | undefined;
}

/**
 * @public
 */
export interface CancelChangeSetRequest {
  /**
   * <p>Required. The catalog related to the request. Fixed value:
   *             <code>AWSMarketplace</code>.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>Required. The unique identifier of the <code>StartChangeSet</code> request that you
   *             want to cancel.</p>
   * @public
   */
  ChangeSetId: string | undefined;
}

/**
 * @public
 */
export interface CancelChangeSetResponse {
  /**
   * <p>The unique identifier for the change set referenced in this request.</p>
   * @public
   */
  ChangeSetId?: string | undefined;

  /**
   * <p>The ARN associated with the change set referenced in this request.</p>
   * @public
   */
  ChangeSetArn?: string | undefined;
}

/**
 * @public
 */
export interface DeleteResourcePolicyRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the entity resource that is associated with the
   *             resource policy.</p>
   * @public
   */
  ResourceArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteResourcePolicyResponse {}

/**
 * @public
 */
export interface DescribeAssessmentRequest {
  /**
   * <p>The catalog related to the request. Fixed value: <code>AWSMarketplace</code>
   *          </p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of the assessment to describe. You can provide either
   *             the assessment ID (for example, <code>assessment-12345</code>) or the full
   *             assessment ARN (for example,
   *             <code>arn:aws:aws-marketplace:us-east-1::AWSMarketplace/Assessment/assessment-12345</code>).</p>
   * @public
   */
  AssessmentIdentifier: string | undefined;

  /**
   * <p>Specifies the upper limit of <code>ControlAssessment</code> elements returned on a
   *             single page. If a value isn't provided, the default value is 50. Valid values range
   *             from 1 to 100.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The value of the next token, if it exists. <code>null</code> if there are no more
   *             results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>A recommended AWS Marketplace feature for a listing.</p>
 * @public
 */
export interface FeatureRecommendation {
  /**
   * <p>The feature that is recommended. Valid values are
   *             <code>REQUEST_PRIVATE_OFFER</code>, <code>REQUEST_A_DEMO</code>,
   *             <code>PROMOTIONAL_MEDIA</code>, <code>FREE_TRIAL</code>, and
   *             <code>QUICK_LAUNCH</code>.</p>
   * @public
   */
  FeatureId: RecommendedFeatureId | undefined;

  /**
   * <p>What you should do. It might contain a link to the console.</p>
   * @public
   */
  Action: string | undefined;

  /**
   * <p>Why the feature is recommended.</p>
   * @public
   */
  Rationale: string | undefined;

  /**
   * <p>How much the recommendation blocks the listing. Valid values are
   *             <code>BLOCKING</code> and <code>ADVISORY</code>.</p>
   * @public
   */
  Severity: RecommendationSeverity | undefined;

  /**
   * <p>Whether the listing has the feature. Valid values are:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>PASS</code> - The listing already has the feature.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>FAIL</code> - The feature is one to turn on.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Status: RecommendedFeatureStatus | undefined;
}

/**
 * <p>The feature recommendations for a listing, for a product or a solution.</p>
 * @public
 */
export interface FeatureRecommendations {
  /**
   * <p>The recommended features, in ranked order. The list has at most one entry for each
   *             feature and up to 5 entries.</p>
   * @public
   */
  Recommendations: FeatureRecommendation[] | undefined;
}

/**
 * <p>A recommended case study.</p>
 * @public
 */
export interface ListingCaseStudy {
  /**
   * <p>The ID of the case study entity. Identify a case study by this ID and not by
   *             <code>Title</code>, which you can edit.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The title of the case study.</p>
   * @public
   */
  Title: string | undefined;

  /**
   * <p>Why this case study was selected.</p>
   * @public
   */
  Rationale: string | undefined;
}

/**
 * <p>A proposed set of case studies for a solution.</p>
 * @public
 */
export interface CaseStudiesAlternative {
  /**
   * <p>The proposed case studies.</p>
   * @public
   */
  Value: ListingCaseStudy[] | undefined;

  /**
   * <p>Why this set of case studies fits the solution.</p>
   * @public
   */
  Rationale: string | undefined;
}

/**
 * <p>A proposed text value for a listing field.</p>
 * @public
 */
export interface TextAlternative {
  /**
   * <p>The proposed text. The limit of the field itself, such as 255 characters for a
   *             title, applies.</p>
   * @public
   */
  Value: string | undefined;

  /**
   * <p>Why this alternative is recommended.</p>
   * @public
   */
  Rationale: string | undefined;
}

/**
 * <p>A proposed list of text values for a listing field.</p>
 * @public
 */
export interface TextListAlternative {
  /**
   * <p>The proposed list of text values. The list has 1–15 items.</p>
   * @public
   */
  Value: string[] | undefined;

  /**
   * <p>Why this alternative is recommended.</p>
   * @public
   */
  Rationale: string | undefined;
}

/**
 * <p>A use case from the AWS Marketplace use case taxonomy.</p>
 * @public
 */
export interface ListingUseCase {
  /**
   * <p>The unique identifier of the use case.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The rank of the use case. A rank of 1 is the strongest match. Valid values range
   *             from 1 to 5.</p>
   * @public
   */
  Rank: number | undefined;

  /**
   * <p>The name of the use case.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The group of the use case in the taxonomy.</p>
   * @public
   */
  Group: string | undefined;

  /**
   * <p>The subgroup of the use case in the taxonomy.</p>
   * @public
   */
  Subgroup: string | undefined;

  /**
   * <p>How the solution serves the use case.</p>
   * @public
   */
  UseCaseDetails?: string | undefined;

  /**
   * <p>Why this use case is recommended.</p>
   * @public
   */
  Rationale: string | undefined;
}

/**
 * <p>A proposed set of use cases for a solution.</p>
 * @public
 */
export interface UseCasesAlternative {
  /**
   * <p>The proposed use cases, in ranked order.</p>
   * @public
   */
  Value: ListingUseCase[] | undefined;

  /**
   * <p>Why this alternative is recommended.</p>
   * @public
   */
  Rationale: string | undefined;
}

/**
 * <p>The proposed values for a listing field. Exactly one member is set, depending on
 *             the field. The list in that member is empty if the status of the recommendation is
 *             <code>INSUFFICIENT_CONTEXT</code>.</p>
 * @public
 */
export type ContentAlternatives =
  | ContentAlternatives.AdditionalResourcesMember
  | ContentAlternatives.CaseStudiesMember
  | ContentAlternatives.TextMember
  | ContentAlternatives.TextListMember
  | ContentAlternatives.UseCasesMember
  | ContentAlternatives.$UnknownMember;

/**
 * @public
 */
export namespace ContentAlternatives {
  /**
   * <p>The proposed values for a text field, such as <code>ProductTitle</code> or
   *             <code>LongDescription</code>. You can have up to 3 alternatives.</p>
   * @public
   */
  export interface TextMember {
    Text: TextAlternative[];
    TextList?: never;
    AdditionalResources?: never;
    UseCases?: never;
    CaseStudies?: never;
    $unknown?: never;
  }

  /**
   * <p>The proposed values for <code>Highlights</code>, <code>SearchKeywords</code>, or
   *             <code>Categories</code>. You can have up to 3 alternatives.</p>
   * @public
   */
  export interface TextListMember {
    Text?: never;
    TextList: TextListAlternative[];
    AdditionalResources?: never;
    UseCases?: never;
    CaseStudies?: never;
    $unknown?: never;
  }

  /**
   * <p>The proposed values for <code>AdditionalResources</code>. You can have up to 3
   *             alternatives.</p>
   * @public
   */
  export interface AdditionalResourcesMember {
    Text?: never;
    TextList?: never;
    AdditionalResources: AdditionalResourcesAlternative[];
    UseCases?: never;
    CaseStudies?: never;
    $unknown?: never;
  }

  /**
   * <p>The proposed values for <code>UseCases</code>. You can have up to 3 alternatives.</p>
   * @public
   */
  export interface UseCasesMember {
    Text?: never;
    TextList?: never;
    AdditionalResources?: never;
    UseCases: UseCasesAlternative[];
    CaseStudies?: never;
    $unknown?: never;
  }

  /**
   * <p>The proposed values for <code>CaseStudies</code>. You can have up to 3
   *             alternatives.</p>
   * @public
   */
  export interface CaseStudiesMember {
    Text?: never;
    TextList?: never;
    AdditionalResources?: never;
    UseCases?: never;
    CaseStudies: CaseStudiesAlternative[];
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    Text?: never;
    TextList?: never;
    AdditionalResources?: never;
    UseCases?: never;
    CaseStudies?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    Text: (value: TextAlternative[]) => T;
    TextList: (value: TextListAlternative[]) => T;
    AdditionalResources: (value: AdditionalResourcesAlternative[]) => T;
    UseCases: (value: UseCasesAlternative[]) => T;
    CaseStudies: (value: CaseStudiesAlternative[]) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>One row of the checklist of criteria for a listing field. A row is either a
 *             criterion that the field already meets or advice for a criterion that it doesn't.</p>
 * @public
 */
export interface ListingFinding {
  /**
   * <p>What you should do to meet the criterion.</p>
   * @public
   */
  Action: string | undefined;

  /**
   * <p>What the criterion asks for. The text is the same for every listing. The reasoning
   *             for a specific listing is in the rationale of the alternatives.</p>
   * @public
   */
  Description: string | undefined;

  /**
   * <p>How much the criterion blocks the listing. It is set on every row. For a row with
   *             a status of <code>PASS</code>, it is the weight of a criterion that is already met.
   *             Valid values are <code>BLOCKING</code> and <code>ADVISORY</code>.</p>
   * @public
   */
  Severity: RecommendationSeverity | undefined;

  /**
   * <p>The result for the criterion. Valid values are:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>PASS</code> - The criterion is met and no action is needed.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>FAIL</code> - The criterion isn't met or wasn't scored.</p>
   *             </li>
   *          </ul>
   *          <p>This value is different from the status of the content recommendation.</p>
   * @public
   */
  Status: ListingFindingStatus | undefined;
}

/**
 * <p>A question that you can answer to get a better recommendation, and the
 *             reason that it's asked.</p>
 * @public
 */
export interface FollowUpQuestion {
  /**
   * <p>The question to answer.</p>
   * @public
   */
  Question: string | undefined;

  /**
   * <p>Why the question is asked.</p>
   * @public
   */
  Justification: string | undefined;
}

/**
 * <p>A recommendation for a listing field.</p>
 * @public
 */
export interface ContentRecommendation {
  /**
   * <p>The status of the recommendation. Valid values are:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>GENERATED</code> - The service proposed values for the field.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>INSUFFICIENT_CONTEXT</code> - The service couldn't propose a value. The follow-up questions say what is missing.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Status: ContentRecommendationStatus | undefined;

  /**
   * <p>The proposed values for the field, in ranked order.</p>
   * @public
   */
  Alternatives: ContentAlternatives | undefined;

  /**
   * <p>Questions that you can answer to get a better recommendation. The list is empty if
   *             there are none.</p>
   * @public
   */
  FollowUpQuestions: FollowUpQuestion[] | undefined;

  /**
   * <p>The checklist of criteria for the field, in ranked order. It includes the criteria
   *             that the field passes and the criteria that it fails. The list is empty if there are
   *             none.</p>
   * @public
   */
  Findings: ListingFinding[] | undefined;
}

/**
 * <p>A source that the recommendations are based on.</p>
 * @public
 */
export interface RecommendationCitation {
  /**
   * <p>The HTTPS URL of the source.</p>
   * @public
   */
  Url: string | undefined;
}

/**
 * <p>The content recommendations for a product listing, with one member for each
 *             listing field. A member is absent if nothing is recommended for that field.</p>
 * @public
 */
export interface ProductContentRecommendations {
  /**
   * <p>The recommendation for the product title.</p>
   * @public
   */
  ProductTitle?: ContentRecommendation | undefined;

  /**
   * <p>The recommendation for the short description.</p>
   * @public
   */
  ShortDescription?: ContentRecommendation | undefined;

  /**
   * <p>The recommendation for the long description.</p>
   * @public
   */
  LongDescription?: ContentRecommendation | undefined;

  /**
   * <p>The recommendation for the support description.</p>
   * @public
   */
  SupportDescription?: ContentRecommendation | undefined;

  /**
   * <p>The recommendation for the highlights.</p>
   * @public
   */
  Highlights?: ContentRecommendation | undefined;

  /**
   * <p>The recommendation for the search keywords.</p>
   * @public
   */
  SearchKeywords?: ContentRecommendation | undefined;

  /**
   * <p>The recommendation for the categories.</p>
   * @public
   */
  Categories?: ContentRecommendation | undefined;

  /**
   * <p>The recommendation for the additional resources. Each alternative has up to 3
   *             resources.</p>
   * @public
   */
  AdditionalResources?: ContentRecommendation | undefined;

  /**
   * <p>The sources that the recommendations are based on. You can have up to 5 sources.
   *             The list is empty if there are none.</p>
   * @public
   */
  Citations: RecommendationCitation[] | undefined;
}

/**
 * <p>The content recommendations for a solution listing, with one member for each
 *             listing field. A member is absent if nothing is recommended for that field.</p>
 * @public
 */
export interface SolutionContentRecommendations {
  /**
   * <p>The recommendation for the external title of the solution.</p>
   * @public
   */
  Title?: ContentRecommendation | undefined;

  /**
   * <p>The recommendation for the value proposition of the solution.</p>
   * @public
   */
  ShortDescription?: ContentRecommendation | undefined;

  /**
   * <p>The recommendation for the long description of the solution.</p>
   * @public
   */
  LongDescription?: ContentRecommendation | undefined;

  /**
   * <p>The recommendation for the integration details of the solution.</p>
   * @public
   */
  IntegrationDetails?: ContentRecommendation | undefined;

  /**
   * <p>The recommendation for the additional resources. Each alternative has up to 8
   *             resources.</p>
   * @public
   */
  AdditionalResources?: ContentRecommendation | undefined;

  /**
   * <p>The recommendation for the use cases of the solution.</p>
   * @public
   */
  UseCases?: ContentRecommendation | undefined;

  /**
   * <p>The recommendation for the case studies of the solution. Each alternative has up
   *             to 20 case studies.</p>
   * @public
   */
  CaseStudies?: ContentRecommendation | undefined;

  /**
   * <p>The sources that the recommendations are based on. You can have up to 5 sources.
   *             The list is empty if there are none.</p>
   * @public
   */
  Citations: RecommendationCitation[] | undefined;
}

/**
 * <p>The recommendations that a listing recommendations control produced. Exactly one
 *             member is set, corresponding to the control: content recommendations for a product,
 *             content recommendations for a solution, or feature recommendations.</p>
 * @public
 */
export type ListingRecommendations =
  | ListingRecommendations.FeatureRecommendationsMember
  | ListingRecommendations.ProductContentRecommendationsMember
  | ListingRecommendations.SolutionContentRecommendationsMember
  | ListingRecommendations.$UnknownMember;

/**
 * @public
 */
export namespace ListingRecommendations {
  /**
   * <p>The content recommendations for a product listing.</p>
   * @public
   */
  export interface ProductContentRecommendationsMember {
    ProductContentRecommendations: ProductContentRecommendations;
    SolutionContentRecommendations?: never;
    FeatureRecommendations?: never;
    $unknown?: never;
  }

  /**
   * <p>The content recommendations for a solution listing.</p>
   * @public
   */
  export interface SolutionContentRecommendationsMember {
    ProductContentRecommendations?: never;
    SolutionContentRecommendations: SolutionContentRecommendations;
    FeatureRecommendations?: never;
    $unknown?: never;
  }

  /**
   * <p>The recommendations for AWS Marketplace features to use with the listing, for a
   *             product or a solution.</p>
   * @public
   */
  export interface FeatureRecommendationsMember {
    ProductContentRecommendations?: never;
    SolutionContentRecommendations?: never;
    FeatureRecommendations: FeatureRecommendations;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    ProductContentRecommendations?: never;
    SolutionContentRecommendations?: never;
    FeatureRecommendations?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    ProductContentRecommendations: (value: ProductContentRecommendations) => T;
    SolutionContentRecommendations: (value: SolutionContentRecommendations) => T;
    FeatureRecommendations: (value: FeatureRecommendations) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>A summary of what a control produced. Exactly one member is set, corresponding to
 *             the kind of control.</p>
 * @public
 */
export type ControlSummary =
  | ControlSummary.ListingRecommendationsMember
  | ControlSummary.$UnknownMember;

/**
 * @public
 */
export namespace ControlSummary {
  /**
   * <p>The recommendations that a listing recommendations control produced for the
   *             listing.</p>
   * @public
   */
  export interface ListingRecommendationsMember {
    ListingRecommendations: ListingRecommendations;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    ListingRecommendations?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    ListingRecommendations: (value: ListingRecommendations) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>A name-value pair that identifies the resource or attribute that a
 *             <code>ControlError</code> applies to.</p>
 * @public
 */
export interface ErrorScope {
  /**
   * <p>The name of the resource field the error applies to (for example,
   *             <code>AMI_ID</code>, <code>FILE_PATH</code>, or <code>PACKAGE_NAME</code>).</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The value of the resource field the error applies to.</p>
   * @public
   */
  Value?: string | undefined;
}

/**
 * <p>An error reported during the evaluation of a single control.</p>
 * @public
 */
export interface ControlError {
  /**
   * <p>The error code that identifies the type of error.</p>
   * @public
   */
  Code?: string | undefined;

  /**
   * <p>The message for the error.</p>
   * @public
   */
  Message?: string | undefined;

  /**
   * <p>The list of name-value pairs that identify the resource or attribute that the error
   *             applies to.</p>
   * @public
   */
  Scope?: ErrorScope[] | undefined;
}

/**
 * <p>The result of evaluating a single control as part of an assessment.</p>
 * @public
 */
export interface ControlAssessment {
  /**
   * <p>The unique ID of the control that was evaluated.</p>
   * @public
   */
  ControlId?: string | undefined;

  /**
   * <p>The result of the control evaluation.</p>
   * @public
   */
  ControlAssessmentResult?: ControlAssessmentResult | undefined;

  /**
   * <p>Where the result of the control came from. This value doesn't say whether the control
   *             passed. A control that you attested to can still have a result of <code>PASS</code>. Valid values
   *             are:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>AWS_VERIFIED</code> - AWS evaluated the control.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>SELF_ATTESTED</code> - You attested to the result of the control.</p>
   *             </li>
   *          </ul>
   * @public
   */
  VerificationSource?: VerificationSource | undefined;

  /**
   * <p>An array of <code>ControlError</code> objects associated with the control
   *             evaluation.</p>
   * @public
   */
  Errors?: ControlError[] | undefined;

  /**
   * <p>A summary of what the control produced, such as recommendations for the listing.</p>
   * @public
   */
  ControlSummary?: ControlSummary | undefined;
}

/**
 * @public
 */
export interface DescribeAssessmentResponse {
  /**
   * <p>The ARN associated with the assessment.</p>
   * @public
   */
  AssessmentArn?: string | undefined;

  /**
   * <p>The unique ID of the assessment.</p>
   * @public
   */
  AssessmentId?: string | undefined;

  /**
   * <p>The identifier of the framework that was evaluated by this assessment, in the format
   *             <code>frameworkId@version</code> (for example,
   *             <code>AMISecurity@1.0</code>).</p>
   * @public
   */
  FrameworkId?: string | undefined;

  /**
   * <p>Identifies the entity or change set that was assessed.</p>
   * @public
   */
  AssessmentTargetSummary?: AssessmentTargetSummary | undefined;

  /**
   * <p>The framework-specific details of the assessed resource. The set member corresponds
   *             to the framework identified by <code>FrameworkId</code>.</p>
   * @public
   */
  FrameworkSummary?: FrameworkSummary | undefined;

  /**
   * <p>The overall result of the assessment.</p>
   * @public
   */
  AssessmentResult?: AssessmentResult | undefined;

  /**
   * <p>The date and time the assessment was created, in ISO 8601 format
   *             (<code>2018-02-27T13:45:22Z</code>).</p>
   * @public
   */
  CreatedAt?: string | undefined;

  /**
   * <p>The date and time the assessment expires, in ISO 8601 format
   *             (<code>2018-02-27T13:45:22Z</code>).</p>
   * @public
   */
  ExpiresAt?: string | undefined;

  /**
   * <p>An array of <code>ControlAssessment</code> objects, each containing the result of an
   *             individual control evaluated as part of the assessment.</p>
   * @public
   */
  ControlAssessments?: ControlAssessment[] | undefined;

  /**
   * <p>The value of the next token, if it exists. <code>null</code> if there are no more
   *             results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeChangeSetRequest {
  /**
   * <p>Required. The catalog related to the request. Fixed value:
   *             <code>AWSMarketplace</code>
   *          </p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>Required. The unique identifier for the <code>StartChangeSet</code> request that you
   *             want to describe the details for.</p>
   * @public
   */
  ChangeSetId: string | undefined;
}

/**
 * <p>An entity contains data that describes your product, its supported features, and how
 *             it can be used or launched by your customer. </p>
 * @public
 */
export interface Entity {
  /**
   * <p>The type of entity.</p>
   * @public
   */
  Type: string | undefined;

  /**
   * <p>The identifier for the entity.</p>
   * @public
   */
  Identifier?: string | undefined;
}

/**
 * <p>Details about the error.</p>
 * @public
 */
export interface ErrorDetail {
  /**
   * <p>The error code that identifies the type of error.</p>
   * @public
   */
  ErrorCode?: string | undefined;

  /**
   * <p>The message for the error.</p>
   * @public
   */
  ErrorMessage?: string | undefined;
}

/**
 * <p>This object is a container for common summary information about the change. The
 *             summary doesn't contain the whole change structure.</p>
 * @public
 */
export interface ChangeSummary {
  /**
   * <p>The type of the change.</p>
   * @public
   */
  ChangeType?: string | undefined;

  /**
   * <p>The entity to be changed.</p>
   * @public
   */
  Entity?: Entity | undefined;

  /**
   * <p>This object contains details specific to the change type of the requested
   *             change.</p>
   * @public
   */
  Details?: string | undefined;

  /**
   * <p>The JSON value of the details specific to the change type of the requested change.</p>
   *          <p>To download the "DetailsDocument" shapes, see the <a href="https://github.com/awslabs/aws-marketplace-catalog-api-shapes-for-python">Python</a>
   *             and <a href="https://github.com/awslabs/aws-marketplace-catalog-api-shapes-for-java/tree/main">Java</a> shapes on GitHub.</p>
   * @public
   */
  DetailsDocument?: __DocumentType | undefined;

  /**
   * <p>An array of <code>ErrorDetail</code> objects associated with the change.</p>
   * @public
   */
  ErrorDetailList?: ErrorDetail[] | undefined;

  /**
   * <p>Optional name for the change.</p>
   * @public
   */
  ChangeName?: string | undefined;
}

/**
 * @public
 */
export interface DescribeChangeSetResponse {
  /**
   * <p>Required. The unique identifier for the change set referenced in this request.</p>
   * @public
   */
  ChangeSetId?: string | undefined;

  /**
   * <p>The ARN associated with the unique identifier for the change set referenced in this
   *             request.</p>
   * @public
   */
  ChangeSetArn?: string | undefined;

  /**
   * <p>The optional name provided in the <code>StartChangeSet</code> request. If you do not
   *             provide a name, one is set by default.</p>
   * @public
   */
  ChangeSetName?: string | undefined;

  /**
   * <p>The optional intent provided in the <code>StartChangeSet</code> request. If you do not
   *             provide an intent, <code>APPLY</code> is set by default.</p>
   * @public
   */
  Intent?: Intent | undefined;

  /**
   * <p>The date and time, in ISO 8601 format (2018-02-27T13:45:22Z), the request started.
   *         </p>
   * @public
   */
  StartTime?: string | undefined;

  /**
   * <p>The date and time, in ISO 8601 format (2018-02-27T13:45:22Z), the request transitioned
   *             to a terminal state. The change cannot transition to a different state. Null if the
   *             request is not in a terminal state. </p>
   * @public
   */
  EndTime?: string | undefined;

  /**
   * <p>The status of the change request.</p>
   * @public
   */
  Status?: ChangeStatus | undefined;

  /**
   * <p>Returned if the change set is in <code>FAILED</code> status. Can be either
   *                 <code>CLIENT_ERROR</code>, which means that there are issues with the request (see
   *             the <code>ErrorDetailList</code>), or <code>SERVER_FAULT</code>, which means that there
   *             is a problem in the system, and you should retry your request.</p>
   * @public
   */
  FailureCode?: FailureCode | undefined;

  /**
   * <p>Returned if there is a failure on the change set, but that failure is not related to
   *             any of the changes in the request.</p>
   * @public
   */
  FailureDescription?: string | undefined;

  /**
   * <p>An array of <code>ChangeSummary</code> objects.</p>
   * @public
   */
  ChangeSet?: ChangeSummary[] | undefined;
}

/**
 * @public
 */
export interface DescribeEntityRequest {
  /**
   * <p>Required. The catalog related to the request. Fixed value:
   *             <code>AWSMarketplace</code>
   *          </p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>Required. The unique ID of the entity to describe.</p>
   * @public
   */
  EntityId: string | undefined;
}

/**
 * @public
 */
export interface DescribeEntityResponse {
  /**
   * <p>The named type of the entity, in the format of <code>EntityType@Version</code>.</p>
   * @public
   */
  EntityType?: string | undefined;

  /**
   * <p>The identifier of the entity, in the format of
   *             <code>EntityId@RevisionId</code>.</p>
   * @public
   */
  EntityIdentifier?: string | undefined;

  /**
   * <p>The ARN associated to the unique identifier for the entity referenced in this
   *             request.</p>
   * @public
   */
  EntityArn?: string | undefined;

  /**
   * <p>The last modified date of the entity, in ISO 8601 format
   *             (2018-02-27T13:45:22Z).</p>
   * @public
   */
  LastModifiedDate?: string | undefined;

  /**
   * <p>This stringified JSON object includes the details of the entity.</p>
   * @public
   */
  Details?: string | undefined;

  /**
   * <p>The JSON value of the details specific to the entity.</p>
   *          <p>To download "DetailsDocument" shapes, see the <a href="https://github.com/awslabs/aws-marketplace-catalog-api-shapes-for-python">Python</a>
   *             and <a href="https://github.com/awslabs/aws-marketplace-catalog-api-shapes-for-java/tree/main">Java</a> shapes on GitHub.</p>
   * @public
   */
  DetailsDocument?: __DocumentType | undefined;
}

/**
 * @public
 */
export interface GetResourcePolicyRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the entity resource that is associated with the
   *             resource policy.</p>
   * @public
   */
  ResourceArn: string | undefined;
}

/**
 * @public
 */
export interface GetResourcePolicyResponse {
  /**
   * <p>The policy document to set; formatted in JSON.</p>
   * @public
   */
  Policy?: string | undefined;
}

/**
 * <p>Filters that apply to assessments performed against the Container Security
 *             framework.</p>
 * @public
 */
export interface ContainerSecurityFilters {
  /**
   * <p>The unique ID of the delivery option whose Container Security assessments you want
   *             to list.</p>
   * @public
   */
  DeliveryOptionId?: string | undefined;
}

/**
 * <p>Framework-specific filters used to scope <code>ListAssessments</code> results. Set
 *             exactly one member, corresponding to the framework you want to filter by.</p>
 * @public
 */
export type FrameworkFilters =
  | FrameworkFilters.AMISecurityFiltersMember
  | FrameworkFilters.ContainerSecurityFiltersMember
  | FrameworkFilters.$UnknownMember;

/**
 * @public
 */
export namespace FrameworkFilters {
  /**
   * <p>Filters that apply to assessments performed against the AMI Security framework.</p>
   * @public
   */
  export interface AMISecurityFiltersMember {
    AMISecurityFilters: AMISecurityFilters;
    ContainerSecurityFilters?: never;
    $unknown?: never;
  }

  /**
   * <p>Filters that apply to assessments performed against the Container Security
   *             framework.</p>
   * @public
   */
  export interface ContainerSecurityFiltersMember {
    AMISecurityFilters?: never;
    ContainerSecurityFilters: ContainerSecurityFilters;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    AMISecurityFilters?: never;
    ContainerSecurityFilters?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    AMISecurityFilters: (value: AMISecurityFilters) => T;
    ContainerSecurityFilters: (value: ContainerSecurityFilters) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface ListAssessmentsRequest {
  /**
   * <p>The catalog related to the request. Fixed value: <code>AWSMarketplace</code>
   *          </p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of a framework. When specified, only assessments performed
   *             against this framework are returned. For example, <code>AMISecurity</code>. Required
   *             when you use <code>EntityIds</code> in <code>AssessmentTargetFilter</code>.</p>
   * @public
   */
  FrameworkId?: string | undefined;

  /**
   * <p>Filters the list of assessments to those performed against a specific entity or
   *             change set.</p>
   * @public
   */
  AssessmentTargetFilter?: AssessmentTargetFilter | undefined;

  /**
   * <p>Framework-specific filters. Set exactly one member to filter results to assessments
   *             performed against that framework.</p>
   * @public
   */
  FrameworkFilters?: FrameworkFilters | undefined;

  /**
   * <p>Specifies the upper limit of the elements on a single page. If a value isn't provided,
   *             the default value is 20. Valid values range from 1 to 100.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The value of the next token, if it exists. <code>null</code> if there are no more
   *             results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAssessmentsResponse {
  /**
   * <p>An array of <code>AssessmentSummary</code> objects.</p>
   * @public
   */
  AssessmentSummaryList?: AssessmentSummary[] | undefined;

  /**
   * <p>The value of the next token, if it exists. <code>null</code> if there are no more
   *             results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>A filter object, used to optionally filter results from calls to the
 *                 <code>ListEntities</code> and <code>ListChangeSets</code> actions.</p>
 * @public
 */
export interface Filter {
  /**
   * <p>For <code>ListEntities</code>, the supported value for this is an
   *                 <code>EntityId</code>.</p>
   *          <p>For <code>ListChangeSets</code>, the supported values are as follows:</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>
   *             <code>ListEntities</code> - This is a list of unique <code>EntityId</code>s.</p>
   *          <p>
   *             <code>ListChangeSets</code> - The supported filter names and associated
   *                 <code>ValueList</code>s is as follows:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>ChangeSetName</code> - The supported <code>ValueList</code> is a list of
   *                     non-unique <code>ChangeSetName</code>s. These are defined when you call the
   *                         <code>StartChangeSet</code> action.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Status</code> - The supported <code>ValueList</code> is a list of
   *                     statuses for all change set requests.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>EntityId</code> - The supported <code>ValueList</code> is a list of
   *                     unique <code>EntityId</code>s.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>BeforeStartTime</code> - The supported <code>ValueList</code> is a list
   *                     of all change sets that started before the filter value.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>AfterStartTime</code> - The supported <code>ValueList</code> is a list
   *                     of all change sets that started after the filter value.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>BeforeEndTime</code> - The supported <code>ValueList</code> is a list of
   *                     all change sets that ended before the filter value.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>AfterEndTime</code> - The supported <code>ValueList</code> is a list of
   *                     all change sets that ended after the filter value.</p>
   *             </li>
   *          </ul>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>An object that contains two attributes, <code>SortBy</code> and
 *             <code>SortOrder</code>.</p>
 * @public
 */
export interface Sort {
  /**
   * <p>For <code>ListEntities</code>, supported attributes include
   *                 <code>LastModifiedDate</code> (default) and <code>EntityId</code>. In addition to
   *                 <code>LastModifiedDate</code> and <code>EntityId</code>, each
   *                 <code>EntityType</code> might support additional fields.</p>
   *          <p>For <code>ListChangeSets</code>, supported attributes include <code>StartTime</code>
   *             and <code>EndTime</code>.</p>
   * @public
   */
  SortBy?: string | undefined;

  /**
   * <p>The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The
   *             default value is <code>DESCENDING</code>.</p>
   * @public
   */
  SortOrder?: SortOrder | undefined;
}

/**
 * @public
 */
export interface ListChangeSetsRequest {
  /**
   * <p>The catalog related to the request. Fixed value: <code>AWSMarketplace</code>
   *          </p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>An array of filter objects.</p>
   * @public
   */
  FilterList?: Filter[] | undefined;

  /**
   * <p>An object that contains two attributes, <code>SortBy</code> and
   *             <code>SortOrder</code>.</p>
   * @public
   */
  Sort?: Sort | undefined;

  /**
   * <p>The maximum number of results returned by a single call. This value must be provided
   *             in the next call to retrieve the next set of results. By default, this value is
   *             20.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The token value retrieved from a previous call to access the next page of
   *             results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>A summary of a change set returned in a list of change sets when the
 *                 <code>ListChangeSets</code> action is called.</p>
 * @public
 */
export interface ChangeSetSummaryListItem {
  /**
   * <p>The unique identifier for a change set.</p>
   * @public
   */
  ChangeSetId?: string | undefined;

  /**
   * <p>The ARN associated with the unique identifier for the change set referenced in this
   *             request.</p>
   * @public
   */
  ChangeSetArn?: string | undefined;

  /**
   * <p>The non-unique name for the change set.</p>
   * @public
   */
  ChangeSetName?: string | undefined;

  /**
   * <p>The time, in ISO 8601 format (2018-02-27T13:45:22Z), when the change set was
   *             started.</p>
   * @public
   */
  StartTime?: string | undefined;

  /**
   * <p>The time, in ISO 8601 format (2018-02-27T13:45:22Z), when the change set was
   *             finished.</p>
   * @public
   */
  EndTime?: string | undefined;

  /**
   * <p>The current status of the change set.</p>
   * @public
   */
  Status?: ChangeStatus | undefined;

  /**
   * <p>This object is a list of entity IDs (string) that are a part of a change set. The
   *             entity ID list is a maximum of 20 entities. It must contain at least one entity.</p>
   * @public
   */
  EntityIdList?: string[] | undefined;

  /**
   * <p>Returned if the change set is in <code>FAILED</code> status. Can be either
   *                 <code>CLIENT_ERROR</code>, which means that there are issues with the request (see
   *             the <code>ErrorDetailList</code> of <code>DescribeChangeSet</code>), or
   *                 <code>SERVER_FAULT</code>, which means that there is a problem in the system, and
   *             you should retry your request.</p>
   * @public
   */
  FailureCode?: FailureCode | undefined;
}

/**
 * @public
 */
export interface ListChangeSetsResponse {
  /**
   * <p> Array of <code>ChangeSetSummaryListItem</code> objects.</p>
   * @public
   */
  ChangeSetSummaryList?: ChangeSetSummaryListItem[] | undefined;

  /**
   * <p>The value of the next token, if it exists. Null if there are no more results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Object that allows filtering on entity id of a container product.</p>
 * @public
 */
export interface ContainerProductEntityIdFilter {
  /**
   * <p>A string array of unique entity id values to be filtered on.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>Object that contains date range of the last modified date to be filtered on. You can optionally provide a <code>BeforeValue</code> and/or <code>AfterValue</code>. Both are inclusive.</p>
 * @public
 */
export interface ContainerProductLastModifiedDateFilterDateRange {
  /**
   * <p>Date after which the container product was last modified.</p>
   * @public
   */
  AfterValue?: string | undefined;

  /**
   * <p>Date before which the container product was last modified.</p>
   * @public
   */
  BeforeValue?: string | undefined;
}

/**
 * <p>Object that allows filtering based on the last modified date of container products.</p>
 * @public
 */
export interface ContainerProductLastModifiedDateFilter {
  /**
   * <p>Dates between which the container product was last modified.</p>
   * @public
   */
  DateRange?: ContainerProductLastModifiedDateFilterDateRange | undefined;
}

/**
 * <p>Object that allows filtering on product title.</p>
 * @public
 */
export interface ContainerProductTitleFilter {
  /**
   * <p>A string array of unique product title values to be filtered on.</p>
   * @public
   */
  ValueList?: string[] | undefined;

  /**
   * <p>A string that will be the <code>wildCard</code> input for product tile filter. It matches the provided value as a substring in the actual value.</p>
   * @public
   */
  WildCardValue?: string | undefined;
}

/**
 * <p>Object that allows filtering on the visibility of the product in the AWS Marketplace.</p>
 * @public
 */
export interface ContainerProductVisibilityFilter {
  /**
   * <p>A string array of unique visibility values to be filtered on.</p>
   * @public
   */
  ValueList?: ContainerProductVisibilityString[] | undefined;
}

/**
 * <p>Object containing all the filter fields for container products. Client can add only one wildcard filter and a maximum of 8 filters in a single <code>ListEntities</code> request.</p>
 * @public
 */
export interface ContainerProductFilters {
  /**
   * <p>Unique identifier for the container product.</p>
   * @public
   */
  EntityId?: ContainerProductEntityIdFilter | undefined;

  /**
   * <p>The last date on which the container product was modified.</p>
   * @public
   */
  LastModifiedDate?: ContainerProductLastModifiedDateFilter | undefined;

  /**
   * <p>The title of the container product.</p>
   * @public
   */
  ProductTitle?: ContainerProductTitleFilter | undefined;

  /**
   * <p>The visibility of the container product.</p>
   * @public
   */
  Visibility?: ContainerProductVisibilityFilter | undefined;
}

/**
 * <p>Object that allows filtering on entity id of a data product.</p>
 * @public
 */
export interface DataProductEntityIdFilter {
  /**
   * <p>A string array of unique entity id values to be filtered on.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>Object that contains date range of the last modified date to be filtered on. You can optionally provide a <code>BeforeValue</code> and/or <code>AfterValue</code>. Both are inclusive.</p>
 * @public
 */
export interface DataProductLastModifiedDateFilterDateRange {
  /**
   * <p>Date after which the data product was last modified.</p>
   * @public
   */
  AfterValue?: string | undefined;

  /**
   * <p>Date before which the data product was last modified.</p>
   * @public
   */
  BeforeValue?: string | undefined;
}

/**
 * <p>Object that allows filtering based on the last modified date of data products.</p>
 * @public
 */
export interface DataProductLastModifiedDateFilter {
  /**
   * <p>Dates between which the data product was last modified.</p>
   * @public
   */
  DateRange?: DataProductLastModifiedDateFilterDateRange | undefined;
}

/**
 * <p>Object that allows filtering on product title.</p>
 * @public
 */
export interface DataProductTitleFilter {
  /**
   * <p>A string array of unique product title values to be filtered on.</p>
   * @public
   */
  ValueList?: string[] | undefined;

  /**
   * <p>A string that will be the <code>wildCard</code> input for product tile filter. It matches the provided value as a substring in the actual value.</p>
   * @public
   */
  WildCardValue?: string | undefined;
}

/**
 * <p>Object that allows filtering on the visibility of the product in the AWS Marketplace.</p>
 * @public
 */
export interface DataProductVisibilityFilter {
  /**
   * <p>A string array of unique visibility values to be filtered on.</p>
   * @public
   */
  ValueList?: DataProductVisibilityString[] | undefined;
}

/**
 * <p>Object containing all the filter fields for data products. Client can add only one wildcard filter and a maximum of 8 filters in a single <code>ListEntities</code> request.</p>
 * @public
 */
export interface DataProductFilters {
  /**
   * <p>Unique identifier for the data product.</p>
   * @public
   */
  EntityId?: DataProductEntityIdFilter | undefined;

  /**
   * <p>The title of the data product.</p>
   * @public
   */
  ProductTitle?: DataProductTitleFilter | undefined;

  /**
   * <p>The visibility of the data product.</p>
   * @public
   */
  Visibility?: DataProductVisibilityFilter | undefined;

  /**
   * <p>The last date on which the data product was modified.</p>
   * @public
   */
  LastModifiedDate?: DataProductLastModifiedDateFilter | undefined;
}

/**
 * <p>The filter for the <code>EntityId</code> of an express private offer configuration.</p>
 * @public
 */
export interface ExpressPrivateOfferConfigurationEntityIdFilter {
  /**
   * <p>A list of <code>EntityId</code> values to filter on.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>The filter for the <code>ProductId</code> of an express private offer configuration.</p>
 * @public
 */
export interface ExpressPrivateOfferConfigurationProductIdFilter {
  /**
   * <p>A list of <code>ProductId</code> values to filter on.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>The filter for the <code>State</code> of an express private offer configuration.</p>
 * @public
 */
export interface ExpressPrivateOfferConfigurationStateFilter {
  /**
   * <p>A list of <code>State</code> values to filter on. Valid values are <code>ACTIVE</code> and <code>INACTIVE</code>.</p>
   * @public
   */
  ValueList?: ExpressPrivateOfferConfigurationStateString[] | undefined;
}

/**
 * <p>The filter fields for the express private offer configuration entity.</p>
 * @public
 */
export interface ExpressPrivateOfferConfigurationFilters {
  /**
   * <p>You can filter on the <code>EntityId</code> of an express private offer configuration.</p>
   * @public
   */
  EntityId?: ExpressPrivateOfferConfigurationEntityIdFilter | undefined;

  /**
   * <p>You can filter on the <code>ProductId</code> of an express private offer configuration.</p>
   * @public
   */
  ProductId?: ExpressPrivateOfferConfigurationProductIdFilter | undefined;

  /**
   * <p>The state of the express private offer configuration to filter on. Valid values are the following:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>ACTIVE</code> – The configuration is active and you can use it to generate offers.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>INACTIVE</code> – The configuration is deprecated or deleted.</p>
   *             </li>
   *          </ul>
   * @public
   */
  State?: ExpressPrivateOfferConfigurationStateFilter | undefined;
}

/**
 * <p>The filter for machine learning product entity IDs.</p>
 * @public
 */
export interface MachineLearningProductEntityIdFilter {
  /**
   * <p>A list of entity IDs to filter by. The operation returns machine learning products with entity IDs that match the values in this list.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>A date range for filtering machine learning products by their last modified date.</p>
 * @public
 */
export interface MachineLearningProductLastModifiedDateFilterDateRange {
  /**
   * <p>The start date (inclusive) of the date range. The operation returns machine learning products with last modified dates on or after this date.</p>
   * @public
   */
  AfterValue?: string | undefined;

  /**
   * <p>The end date (inclusive) of the date range. The operation returns machine learning products with last modified dates on or before this date.</p>
   * @public
   */
  BeforeValue?: string | undefined;
}

/**
 * <p>The filter for machine learning product last modified date.</p>
 * @public
 */
export interface MachineLearningProductLastModifiedDateFilter {
  /**
   * <p>A date range to filter by. The operation returns machine learning products with last modified dates that fall within this range.</p>
   * @public
   */
  DateRange?: MachineLearningProductLastModifiedDateFilterDateRange | undefined;
}

/**
 * <p>The filter for machine learning product titles.</p>
 * @public
 */
export interface MachineLearningProductTitleFilter {
  /**
   * <p>A list of product titles to filter by. The operation returns machine learning products with titles that exactly match the values in this list.</p>
   * @public
   */
  ValueList?: string[] | undefined;

  /**
   * <p>A wildcard value to filter product titles. The operation returns machine learning products with titles that match this wildcard pattern.</p>
   * @public
   */
  WildCardValue?: string | undefined;
}

/**
 * <p>The filter for machine learning product visibility status.</p>
 * @public
 */
export interface MachineLearningProductVisibilityFilter {
  /**
   * <p>A list of visibility values to filter by. The operation returns machine learning products with visibility status that match the values in this list.</p>
   * @public
   */
  ValueList?: MachineLearningProductVisibilityString[] | undefined;
}

/**
 * <p>The filters that you can use with the ListEntities operation to filter machine learning products.
 *             You can filter by <code>EntityId</code>, <code>astModifiedDate</code>, <code>ProductTitle</code>, and <code>Visibility</code>.</p>
 * @public
 */
export interface MachineLearningProductFilters {
  /**
   * <p>Filter machine learning products by their entity IDs.</p>
   * @public
   */
  EntityId?: MachineLearningProductEntityIdFilter | undefined;

  /**
   * <p>Filter machine learning products by their last modified date.</p>
   * @public
   */
  LastModifiedDate?: MachineLearningProductLastModifiedDateFilter | undefined;

  /**
   * <p>Filter machine learning products by their product titles.</p>
   * @public
   */
  ProductTitle?: MachineLearningProductTitleFilter | undefined;

  /**
   * <p>Filter machine learning products by their visibility status.</p>
   * @public
   */
  Visibility?: MachineLearningProductVisibilityFilter | undefined;
}

/**
 * <p>Allows filtering on the <code>AvailabilityEndDate</code> of an offer with date range as input.</p>
 * @public
 */
export interface OfferAvailabilityEndDateFilterDateRange {
  /**
   * <p>Allows filtering on the <code>AvailabilityEndDate</code> of an offer after a date.</p>
   * @public
   */
  AfterValue?: string | undefined;

  /**
   * <p>Allows filtering on the <code>AvailabilityEndDate</code> of an offer before a date.</p>
   * @public
   */
  BeforeValue?: string | undefined;
}

/**
 * <p>Allows filtering on the <code>AvailabilityEndDate</code> of an offer.</p>
 * @public
 */
export interface OfferAvailabilityEndDateFilter {
  /**
   * <p>Allows filtering on the <code>AvailabilityEndDate</code> of an offer with date range as input.</p>
   * @public
   */
  DateRange?: OfferAvailabilityEndDateFilterDateRange | undefined;
}

/**
 * <p>Allows filtering on the <code>BuyerAccounts</code> of an offer.</p>
 * @public
 */
export interface OfferBuyerAccountsFilter {
  /**
   * <p>Allows filtering on the <code>BuyerAccounts</code> of an offer with wild card input.</p>
   * @public
   */
  WildCardValue?: string | undefined;
}

/**
 * <p>Allows filtering on the <code>CreatedBySource</code> of an offer.</p>
 * @public
 */
export interface OfferCreatedBySourceFilter {
  /**
   * <p>Allows filtering on the <code>CreatedBySource</code> of an offer with list input.</p>
   * @public
   */
  ValueList?: OfferCreatedBySourceString[] | undefined;
}

/**
 * <p>Allows filtering on the entity id of an offer.</p>
 * @public
 */
export interface OfferEntityIdFilter {
  /**
   * <p>Allows filtering on entity id of an offer with list input.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>Allows filtering on the <code>LastModifiedDate</code> of an offer with date range as input.</p>
 * @public
 */
export interface OfferLastModifiedDateFilterDateRange {
  /**
   * <p>Allows filtering on the <code>LastModifiedDate</code> of an offer after a date.</p>
   * @public
   */
  AfterValue?: string | undefined;

  /**
   * <p>Allows filtering on the <code>LastModifiedDate</code> of an offer before a date.</p>
   * @public
   */
  BeforeValue?: string | undefined;
}

/**
 * <p>Allows filtering on the <code>LastModifiedDate</code> of an offer.</p>
 * @public
 */
export interface OfferLastModifiedDateFilter {
  /**
   * <p>Allows filtering on the <code>LastModifiedDate</code> of an offer with date range as input.</p>
   * @public
   */
  DateRange?: OfferLastModifiedDateFilterDateRange | undefined;
}

/**
 * <p>Allows filtering on the <code>Name</code> of an offer.</p>
 * @public
 */
export interface OfferNameFilter {
  /**
   * <p>Allows filtering on the <code>Name</code> of an offer with list input.</p>
   * @public
   */
  ValueList?: string[] | undefined;

  /**
   * <p>Allows filtering on the <code>Name</code> of an offer with wild card input.</p>
   * @public
   */
  WildCardValue?: string | undefined;
}

/**
 * <p>Allows filtering on the <code>OfferSetId</code> of an offer.</p>
 * @public
 */
export interface OfferSetIdFilter {
  /**
   * <p>Allows filtering on the <code>OfferSetId</code> of an offer.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>Allows filtering on the <code>ProductId</code> of an offer.</p>
 * @public
 */
export interface OfferProductIdFilter {
  /**
   * <p>Allows filtering on the <code>ProductId</code> of an offer with list input.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>Allows filtering on the <code>ReleaseDate</code> of an offer with date range as input.</p>
 * @public
 */
export interface OfferReleaseDateFilterDateRange {
  /**
   * <p>Allows filtering on the <code>ReleaseDate</code> of offers after a date.</p>
   * @public
   */
  AfterValue?: string | undefined;

  /**
   * <p>Allows filtering on the <code>ReleaseDate</code> of offers before a date.</p>
   * @public
   */
  BeforeValue?: string | undefined;
}

/**
 * <p>Allows filtering on the <code>ReleaseDate</code> of an offer.</p>
 * @public
 */
export interface OfferReleaseDateFilter {
  /**
   * <p>Allows filtering on the <code>ReleaseDate</code> of an offer with date range as input.</p>
   * @public
   */
  DateRange?: OfferReleaseDateFilterDateRange | undefined;
}

/**
 * <p>Allows filtering on the <code>ResaleAuthorizationId</code> of an offer.</p>
 *          <note>
 *             <p>Not all offers have a <code>ResaleAuthorizationId</code>. The response will only
 *                 include offers for which you have permissions.</p>
 *          </note>
 * @public
 */
export interface OfferResaleAuthorizationIdFilter {
  /**
   * <p>Allows filtering on the <code>ResaleAuthorizationId</code> of an offer with list input.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>Allows filtering on the <code>State</code> of an offer.</p>
 * @public
 */
export interface OfferStateFilter {
  /**
   * <p>Allows filtering on the <code>State</code> of an offer with list input.</p>
   * @public
   */
  ValueList?: OfferStateString[] | undefined;
}

/**
 * <p>A filter that matches offers by the ID of the subsidiary authorization they were
 *             created from.</p>
 *          <note>
 *             <p>Not all offers have a <code>SubsidiaryAuthorizationId</code>.</p>
 *          </note>
 * @public
 */
export interface OfferSubsidiaryAuthorizationIdFilter {
  /**
   * <p>A list of subsidiary authorization IDs to filter offers by. You can include up to 10
   *             subsidiary authorization IDs in this list.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>Allows filtering on the <code>TargetAgreementId</code> of an offer.</p>
 * @public
 */
export interface OfferTargetAgreementIdFilter {
  /**
   * <p>Allows filtering on the <code>TargetAgreementId</code> of an offer with list input.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>Allows filtering on the <code>TargetAgreementIntent</code> of an offer.</p>
 * @public
 */
export interface OfferTargetAgreementIntentFilter {
  /**
   * <p>Allows filtering on the <code>TargetAgreementIntent</code> of an offer with list input.</p>
   * @public
   */
  ValueList?: OfferTargetAgreementIntentString[] | undefined;
}

/**
 * <p>Allows filtering on the <code>Targeting</code> of an offer.</p>
 * @public
 */
export interface OfferTargetingFilter {
  /**
   * <p>Allows filtering on the <code>Targeting</code> of an offer with list input.</p>
   * @public
   */
  ValueList?: OfferTargetingString[] | undefined;
}

/**
 * <p>Object containing all the filter fields for offers entity. Client can add only one wildcard filter and a maximum of 8 filters in a single <code>ListEntities</code> request.</p>
 * @public
 */
export interface OfferFilters {
  /**
   * <p>Allows filtering on <code>EntityId</code> of an offer.</p>
   * @public
   */
  EntityId?: OfferEntityIdFilter | undefined;

  /**
   * <p>Allows filtering on the <code>Name</code> of an offer.</p>
   * @public
   */
  Name?: OfferNameFilter | undefined;

  /**
   * <p>Allows filtering on the <code>ProductId</code> of an offer.</p>
   * @public
   */
  ProductId?: OfferProductIdFilter | undefined;

  /**
   * <p>Allows filtering on the <code>ResaleAuthorizationId</code> of an offer.</p>
   *          <note>
   *             <p>Not all offers have a <code>ResaleAuthorizationId</code>. The response will only
   *                 include offers for which you have permissions.</p>
   *          </note>
   * @public
   */
  ResaleAuthorizationId?: OfferResaleAuthorizationIdFilter | undefined;

  /**
   * <p>A filter that matches offers by the ID of the subsidiary authorization that they were created
   *             from.</p>
   *          <note>
   *             <p>Not all offers have a <code>SubsidiaryAuthorizationId</code>.</p>
   *          </note>
   * @public
   */
  SubsidiaryAuthorizationId?: OfferSubsidiaryAuthorizationIdFilter | undefined;

  /**
   * <p>Allows filtering on the <code>ReleaseDate</code> of an offer.</p>
   * @public
   */
  ReleaseDate?: OfferReleaseDateFilter | undefined;

  /**
   * <p>Allows filtering on the <code>AvailabilityEndDate</code> of an offer.</p>
   * @public
   */
  AvailabilityEndDate?: OfferAvailabilityEndDateFilter | undefined;

  /**
   * <p>Allows filtering on the <code>BuyerAccounts</code> of an offer.</p>
   * @public
   */
  BuyerAccounts?: OfferBuyerAccountsFilter | undefined;

  /**
   * <p>Allows filtering on the <code>State</code> of an offer.</p>
   * @public
   */
  State?: OfferStateFilter | undefined;

  /**
   * <p>Allows filtering on the <code>Targeting</code> of an offer.</p>
   * @public
   */
  Targeting?: OfferTargetingFilter | undefined;

  /**
   * <p>Allows filtering on the <code>LastModifiedDate</code> of an offer.</p>
   * @public
   */
  LastModifiedDate?: OfferLastModifiedDateFilter | undefined;

  /**
   * <p>Allows filtering on the <code>OfferSetId</code> of an offer.</p>
   * @public
   */
  OfferSetId?: OfferSetIdFilter | undefined;

  /**
   * <p>Allows filtering on the <code>TargetAgreementId</code> of an offer.</p>
   * @public
   */
  TargetAgreementId?: OfferTargetAgreementIdFilter | undefined;

  /**
   * <p>Allows filtering on the <code>TargetAgreementIntent</code> of an offer.</p>
   * @public
   */
  TargetAgreementIntent?: OfferTargetAgreementIntentFilter | undefined;

  /**
   * <p>Allows filtering on the <code>CreatedBySource</code> of an offer.</p>
   * @public
   */
  CreatedBySource?: OfferCreatedBySourceFilter | undefined;
}

/**
 * <p>Allows filtering on the <code>AssociatedOfferIds</code> of an offer set.</p>
 * @public
 */
export interface OfferSetAssociatedOfferIdsFilter {
  /**
   * <p>Allows filtering on the <code>AssociatedOfferIds</code> of an offer set with list input.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>Allows filtering on the entity id of an offer set.</p>
 * @public
 */
export interface OfferSetEntityIdFilter {
  /**
   * <p>Allows filtering on entity id of an offer set with list input.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>Allows filtering on the <code>LastModifiedDate</code> of an offer set with date range as input.</p>
 * @public
 */
export interface OfferSetLastModifiedDateFilterDateRange {
  /**
   * <p>Allows filtering on the <code>LastModifiedDate</code> of an offer set after a date.</p>
   * @public
   */
  AfterValue?: string | undefined;

  /**
   * <p>Allows filtering on the <code>LastModifiedDate</code> of an offer set before a date.</p>
   * @public
   */
  BeforeValue?: string | undefined;
}

/**
 * <p>Allows filtering on the <code>LastModifiedDate</code> of an offer set.</p>
 * @public
 */
export interface OfferSetLastModifiedDateFilter {
  /**
   * <p>Allows filtering on the <code>LastModifiedDate</code> of an offer set with date range as input.</p>
   * @public
   */
  DateRange?: OfferSetLastModifiedDateFilterDateRange | undefined;
}

/**
 * <p>Allows filtering on the <code>Name</code> of an offer set.</p>
 * @public
 */
export interface OfferSetNameFilter {
  /**
   * <p>Allows filtering on the <code>Name</code> of an offer set with list input.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>Allows filtering on the <code>ReleaseDate</code> of an offer set with date range as input.</p>
 * @public
 */
export interface OfferSetReleaseDateFilterDateRange {
  /**
   * <p>Allows filtering on the <code>ReleaseDate</code> of offer set after a date.</p>
   * @public
   */
  AfterValue?: string | undefined;

  /**
   * <p>Allows filtering on the <code>ReleaseDate</code> of offer set before a date.</p>
   * @public
   */
  BeforeValue?: string | undefined;
}

/**
 * <p>Allows filtering on the <code>ReleaseDate</code> of an offer set.</p>
 * @public
 */
export interface OfferSetReleaseDateFilter {
  /**
   * <p>Allows filtering on the <code>ReleaseDate</code> of an offer set with date range as input.</p>
   * @public
   */
  DateRange?: OfferSetReleaseDateFilterDateRange | undefined;
}

/**
 * <p>Allows filtering on the <code>SolutionId</code> of an offer set.</p>
 * @public
 */
export interface OfferSetSolutionIdFilter {
  /**
   * <p>Allows filtering on the <code>SolutionId</code> of an offer set with list input.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>Allows filtering on the <code>State</code> of an offer set.</p>
 * @public
 */
export interface OfferSetStateFilter {
  /**
   * <p>Allows filtering on the <code>State</code> of an offer set with list input.</p>
   * @public
   */
  ValueList?: OfferSetStateString[] | undefined;
}

/**
 * <p>Object containing all the filter fields for offer sets entity. Client can add a maximum of 8 filters in a single <code>ListEntities</code> request.</p>
 * @public
 */
export interface OfferSetFilters {
  /**
   * <p>Allows filtering on <code>EntityId</code> of an offer set.</p>
   * @public
   */
  EntityId?: OfferSetEntityIdFilter | undefined;

  /**
   * <p>Allows filtering on the <code>Name</code> of an offer set.</p>
   * @public
   */
  Name?: OfferSetNameFilter | undefined;

  /**
   * <p>Allows filtering on the <code>State</code> of an offer set.</p>
   * @public
   */
  State?: OfferSetStateFilter | undefined;

  /**
   * <p>Allows filtering on the <code>ReleaseDate</code> of an offer set.</p>
   * @public
   */
  ReleaseDate?: OfferSetReleaseDateFilter | undefined;

  /**
   * <p>Allows filtering on the <code>AssociatedOfferIds</code> of an offer set.</p>
   * @public
   */
  AssociatedOfferIds?: OfferSetAssociatedOfferIdsFilter | undefined;

  /**
   * <p>Allows filtering on the <code>SolutionId</code> of an offer set.</p>
   * @public
   */
  SolutionId?: OfferSetSolutionIdFilter | undefined;

  /**
   * <p>Allows filtering on the <code>LastModifiedDate</code> of an offer set.</p>
   * @public
   */
  LastModifiedDate?: OfferSetLastModifiedDateFilter | undefined;
}

/**
 * <p>Allows filtering on the <code>AcceptanceStrategy</code> of a principal offer.</p>
 * @public
 */
export interface PrincipalOfferAcceptanceStrategyFilter {
  /**
   * <p>Allows filtering on the <code>AcceptanceStrategy</code> of a principal offer with list input.</p>
   * @public
   */
  ValueList?: PrincipalOfferAcceptanceStrategyString[] | undefined;
}

/**
 * <p>Allows filtering on the <code>AvailabilityEndDate</code> of a principal offer with date range as input.</p>
 * @public
 */
export interface PrincipalOfferAvailabilityEndDateFilterDateRange {
  /**
   * <p>Allows filtering on the <code>AvailabilityEndDate</code> of a principal offer after a date.</p>
   * @public
   */
  AfterValue?: string | undefined;

  /**
   * <p>Allows filtering on the <code>AvailabilityEndDate</code> of a principal offer before a date.</p>
   * @public
   */
  BeforeValue?: string | undefined;
}

/**
 * <p>Allows filtering on the <code>AvailabilityEndDate</code> of a principal offer.</p>
 * @public
 */
export interface PrincipalOfferAvailabilityEndDateFilter {
  /**
   * <p>Allows filtering on the <code>AvailabilityEndDate</code> of a principal offer with date range as input.</p>
   * @public
   */
  DateRange?: PrincipalOfferAvailabilityEndDateFilterDateRange | undefined;
}

/**
 * <p>Allows filtering on the <code>BuyerAccounts</code> of a principal offer.</p>
 * @public
 */
export interface PrincipalOfferBuyerAccountsFilter {
  /**
   * <p>Allows filtering on the <code>BuyerAccounts</code> of a principal offer with wild card input.</p>
   * @public
   */
  WildCardValue?: string | undefined;
}

/**
 * <p>Allows filtering on the entity id of a principal offer.</p>
 * @public
 */
export interface PrincipalOfferEntityIdFilter {
  /**
   * <p>Allows filtering on entity id of a principal offer with list input.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>Allows filtering on the <code>LastModifiedDate</code> of a principal offer with date range as input.</p>
 * @public
 */
export interface PrincipalOfferLastModifiedDateFilterDateRange {
  /**
   * <p>Allows filtering on the <code>LastModifiedDate</code> of a principal offer after a date.</p>
   * @public
   */
  AfterValue?: string | undefined;

  /**
   * <p>Allows filtering on the <code>LastModifiedDate</code> of a principal offer before a date.</p>
   * @public
   */
  BeforeValue?: string | undefined;
}

/**
 * <p>Allows filtering on the <code>LastModifiedDate</code> of a principal offer.</p>
 * @public
 */
export interface PrincipalOfferLastModifiedDateFilter {
  /**
   * <p>Allows filtering on the <code>LastModifiedDate</code> of a principal offer with date range as input.</p>
   * @public
   */
  DateRange?: PrincipalOfferLastModifiedDateFilterDateRange | undefined;
}

/**
 * <p>Allows filtering on the <code>Name</code> of a principal offer.</p>
 * @public
 */
export interface PrincipalOfferNameFilter {
  /**
   * <p>Allows filtering on the <code>Name</code> of a principal offer with list input.</p>
   * @public
   */
  ValueList?: string[] | undefined;

  /**
   * <p>Allows filtering on the <code>Name</code> of a principal offer with wild card input.</p>
   * @public
   */
  WildCardValue?: string | undefined;
}

/**
 * <p>Allows filtering on the <code>ReleaseDate</code> of a principal offer with date range as input.</p>
 * @public
 */
export interface PrincipalOfferReleaseDateFilterDateRange {
  /**
   * <p>Allows filtering on the <code>ReleaseDate</code> of principal offers after a date.</p>
   * @public
   */
  AfterValue?: string | undefined;

  /**
   * <p>Allows filtering on the <code>ReleaseDate</code> of principal offers before a date.</p>
   * @public
   */
  BeforeValue?: string | undefined;
}

/**
 * <p>Allows filtering on the <code>ReleaseDate</code> of a principal offer.</p>
 * @public
 */
export interface PrincipalOfferReleaseDateFilter {
  /**
   * <p>Allows filtering on the <code>ReleaseDate</code> of a principal offer with date range as input.</p>
   * @public
   */
  DateRange?: PrincipalOfferReleaseDateFilterDateRange | undefined;
}

/**
 * <p>Allows filtering on the <code>State</code> of a principal offer.</p>
 * @public
 */
export interface PrincipalOfferStateFilter {
  /**
   * <p>Allows filtering on the <code>State</code> of a principal offer with list input.</p>
   * @public
   */
  ValueList?: PrincipalOfferStateString[] | undefined;
}

/**
 * <p>Allows filtering on the <code>TargetAgreementId</code> of a principal offer.</p>
 * @public
 */
export interface PrincipalOfferTargetAgreementIdFilter {
  /**
   * <p>Allows filtering on the <code>TargetAgreementId</code> of a principal offer with list input.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>Allows filtering on the <code>TargetAgreementIntent</code> of a principal offer.</p>
 * @public
 */
export interface PrincipalOfferTargetAgreementIntentFilter {
  /**
   * <p>Allows filtering on the <code>TargetAgreementIntent</code> of a principal offer with list input.</p>
   * @public
   */
  ValueList?: PrincipalOfferTargetAgreementIntentString[] | undefined;
}

/**
 * <p>Object containing all the filter fields for principal offers entity. Client can add only one wildcard filter and a maximum of 8 filters in a single <code>ListEntities</code> request.</p>
 * @public
 */
export interface PrincipalOfferFilters {
  /**
   * <p>Allows filtering on <code>EntityId</code> of a principal offer.</p>
   * @public
   */
  EntityId?: PrincipalOfferEntityIdFilter | undefined;

  /**
   * <p>Allows filtering on the <code>Name</code> of a principal offer.</p>
   * @public
   */
  Name?: PrincipalOfferNameFilter | undefined;

  /**
   * <p>Allows filtering on the <code>ReleaseDate</code> of a principal offer.</p>
   * @public
   */
  ReleaseDate?: PrincipalOfferReleaseDateFilter | undefined;

  /**
   * <p>Allows filtering on the <code>AvailabilityEndDate</code> of a principal offer.</p>
   * @public
   */
  AvailabilityEndDate?: PrincipalOfferAvailabilityEndDateFilter | undefined;

  /**
   * <p>Allows filtering on the <code>BuyerAccounts</code> of a principal offer.</p>
   * @public
   */
  BuyerAccounts?: PrincipalOfferBuyerAccountsFilter | undefined;

  /**
   * <p>Allows filtering on the <code>State</code> of a principal offer.</p>
   * @public
   */
  State?: PrincipalOfferStateFilter | undefined;

  /**
   * <p>Allows filtering on the <code>LastModifiedDate</code> of a principal offer.</p>
   * @public
   */
  LastModifiedDate?: PrincipalOfferLastModifiedDateFilter | undefined;

  /**
   * <p>Allows filtering on the <code>TargetAgreementId</code> of a principal offer.</p>
   * @public
   */
  TargetAgreementId?: PrincipalOfferTargetAgreementIdFilter | undefined;

  /**
   * <p>Allows filtering on the <code>TargetAgreementIntent</code> of a principal offer.</p>
   * @public
   */
  TargetAgreementIntent?: PrincipalOfferTargetAgreementIntentFilter | undefined;

  /**
   * <p>Allows filtering on the <code>AcceptanceStrategy</code> of a principal offer.</p>
   * @public
   */
  AcceptanceStrategy?: PrincipalOfferAcceptanceStrategyFilter | undefined;
}

/**
 * <p>Allows filtering on <code>AvailabilityEndDate</code> of a ResaleAuthorization with date range as input.</p>
 * @public
 */
export interface ResaleAuthorizationAvailabilityEndDateFilterDateRange {
  /**
   * <p>Allows filtering on <code>AvailabilityEndDate</code> of a ResaleAuthorization after a date.</p>
   * @public
   */
  AfterValue?: string | undefined;

  /**
   * <p>Allows filtering on <code>AvailabilityEndDate</code> of a ResaleAuthorization before a date.</p>
   * @public
   */
  BeforeValue?: string | undefined;
}

/**
 * <p>Allows filtering on <code>AvailabilityEndDate</code> of a ResaleAuthorization.</p>
 * @public
 */
export interface ResaleAuthorizationAvailabilityEndDateFilter {
  /**
   * <p>Allows filtering on <code>AvailabilityEndDate</code> of a ResaleAuthorization with date range as input</p>
   * @public
   */
  DateRange?: ResaleAuthorizationAvailabilityEndDateFilterDateRange | undefined;

  /**
   * <p>Allows filtering on <code>AvailabilityEndDate</code> of a ResaleAuthorization with date value as input.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>Allows filtering on <code>CreatedDate</code> of a ResaleAuthorization with date range as input.</p>
 * @public
 */
export interface ResaleAuthorizationCreatedDateFilterDateRange {
  /**
   * <p>Allows filtering on <code>CreatedDate</code> of a ResaleAuthorization after a date.</p>
   * @public
   */
  AfterValue?: string | undefined;

  /**
   * <p>Allows filtering on <code>CreatedDate</code> of a ResaleAuthorization before a date.</p>
   * @public
   */
  BeforeValue?: string | undefined;
}

/**
 * <p>Allows filtering on <code>CreatedDate</code> of a ResaleAuthorization.</p>
 * @public
 */
export interface ResaleAuthorizationCreatedDateFilter {
  /**
   * <p>Allows filtering on <code>CreatedDate</code> of a ResaleAuthorization with date range as input.</p>
   * @public
   */
  DateRange?: ResaleAuthorizationCreatedDateFilterDateRange | undefined;

  /**
   * <p>Allows filtering on <code>CreatedDate</code> of a ResaleAuthorization with date value as input.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>Allows filtering on <code>EntityId</code> of a ResaleAuthorization.</p>
 * @public
 */
export interface ResaleAuthorizationEntityIdFilter {
  /**
   * <p>Allows filtering on <code>EntityId</code> of a ResaleAuthorization with list input.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>Allows filtering on the <code>IssuerAccountId</code> of a ResaleAuthorization.</p>
 * @public
 */
export interface ResaleAuthorizationIssuerAccountIdFilter {
  /**
   * <p>Allows filtering on the <code>IssuerAccountId</code> of a ResaleAuthorization with list input.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>Allows filtering on the <code>LastModifiedDate</code> of a ResaleAuthorization with date range as input.</p>
 * @public
 */
export interface ResaleAuthorizationLastModifiedDateFilterDateRange {
  /**
   * <p>Allows filtering on the <code>LastModifiedDate</code> of a ResaleAuthorization after a date.</p>
   * @public
   */
  AfterValue?: string | undefined;

  /**
   * <p>Allows filtering on the <code>LastModifiedDate</code> of a ResaleAuthorization before a date.</p>
   * @public
   */
  BeforeValue?: string | undefined;
}

/**
 * <p>Allows filtering on the <code>LastModifiedDate</code> of a ResaleAuthorization.</p>
 * @public
 */
export interface ResaleAuthorizationLastModifiedDateFilter {
  /**
   * <p>Allows filtering on the <code>LastModifiedDate</code> of a ResaleAuthorization with date range as input.</p>
   * @public
   */
  DateRange?: ResaleAuthorizationLastModifiedDateFilterDateRange | undefined;
}

/**
 * <p>Allows filtering on the <code>ManufacturerAccountId</code> of a ResaleAuthorization.</p>
 * @public
 */
export interface ResaleAuthorizationManufacturerAccountIdFilter {
  /**
   * <p>Allows filtering on the <code>ManufacturerAccountId</code> of a ResaleAuthorization with list input.</p>
   * @public
   */
  ValueList?: string[] | undefined;

  /**
   * <p>Allows filtering on the <code>ManufacturerAccountId</code> of a ResaleAuthorization with wild card input.</p>
   * @public
   */
  WildCardValue?: string | undefined;
}

/**
 * <p>Allows filtering on the <code>ManufacturerLegalName</code> of a ResaleAuthorization.</p>
 * @public
 */
export interface ResaleAuthorizationManufacturerLegalNameFilter {
  /**
   * <p>Allows filtering on the <code>ManufacturerLegalName</code> of a ResaleAuthorization with list input.</p>
   * @public
   */
  ValueList?: string[] | undefined;

  /**
   * <p>Allows filtering on the <code>ManufacturerLegalName</code> of a ResaleAuthorization with wild card input.</p>
   * @public
   */
  WildCardValue?: string | undefined;
}

/**
 * <p>Allows filtering on the <code>Name</code> of a ResaleAuthorization.</p>
 * @public
 */
export interface ResaleAuthorizationNameFilter {
  /**
   * <p>Allows filtering on the <code>Name</code> of a ResaleAuthorization with list input.</p>
   * @public
   */
  ValueList?: string[] | undefined;

  /**
   * <p>Allows filtering on the <code>Name</code> of a ResaleAuthorization with wild card input.</p>
   * @public
   */
  WildCardValue?: string | undefined;
}

/**
 * <p>Allows filtering on the <code>OfferExtendedStatus</code> of a ResaleAuthorization.</p>
 * @public
 */
export interface ResaleAuthorizationOfferExtendedStatusFilter {
  /**
   * <p>Allows filtering on the <code>OfferExtendedStatus</code> of a ResaleAuthorization with list input.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>Allows filtering on the <code>ProductId</code> of a ResaleAuthorization.</p>
 * @public
 */
export interface ResaleAuthorizationProductIdFilter {
  /**
   * <p>Allows filtering on the <code>ProductId</code> of a ResaleAuthorization with list input.</p>
   * @public
   */
  ValueList?: string[] | undefined;

  /**
   * <p>Allows filtering on the <code>ProductId</code> of a ResaleAuthorization with wild card input.</p>
   * @public
   */
  WildCardValue?: string | undefined;
}

/**
 * <p>Allows filtering on the <code>ProductName</code> of a ResaleAuthorization.</p>
 * @public
 */
export interface ResaleAuthorizationProductNameFilter {
  /**
   * <p>Allows filtering on the <code>ProductName</code> of a ResaleAuthorization with list input.</p>
   * @public
   */
  ValueList?: string[] | undefined;

  /**
   * <p>Allows filtering on the <code>ProductName</code> of a ResaleAuthorization with wild card input.</p>
   * @public
   */
  WildCardValue?: string | undefined;
}

/**
 * <p>Allows filtering on the <code>ResellerAccountID</code> of a ResaleAuthorization.</p>
 * @public
 */
export interface ResaleAuthorizationResellerAccountIDFilter {
  /**
   * <p>Allows filtering on the <code>ResellerAccountID</code> of a ResaleAuthorization with list input.</p>
   * @public
   */
  ValueList?: string[] | undefined;

  /**
   * <p>Allows filtering on the <code>ResellerAccountID</code> of a ResaleAuthorization with wild card input.</p>
   * @public
   */
  WildCardValue?: string | undefined;
}

/**
 * <p>Allows filtering on the ResellerLegalName of a ResaleAuthorization.</p>
 * @public
 */
export interface ResaleAuthorizationResellerLegalNameFilter {
  /**
   * <p>Allows filtering on the ResellerLegalNameProductName of a ResaleAuthorization with list input.</p>
   * @public
   */
  ValueList?: string[] | undefined;

  /**
   * <p>Allows filtering on the ResellerLegalName of a ResaleAuthorization with wild card input.</p>
   * @public
   */
  WildCardValue?: string | undefined;
}

/**
 * <p>Allows filtering on the <code>ResellerRole</code> of a ResaleAuthorization.</p>
 * @public
 */
export interface ResaleAuthorizationResellerRoleFilter {
  /**
   * <p>Allows filtering on the <code>ResellerRole</code> of a ResaleAuthorization with list input.</p>
   * @public
   */
  ValueList?: ResaleAuthorizationResellerRoleString[] | undefined;
}

/**
 * <p>Allows filtering on the <code>SourceAuthorization</code> of a ResaleAuthorization.</p>
 * @public
 */
export interface ResaleAuthorizationSourceAuthorizationFilter {
  /**
   * <p>Allows filtering on the <code>SourceAuthorization</code> of a ResaleAuthorization with list input.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>Allows filtering on the <code>Status</code> of a ResaleAuthorization.</p>
 * @public
 */
export interface ResaleAuthorizationStatusFilter {
  /**
   * <p>Allows filtering on the <code>Status</code> of a ResaleAuthorization with list input.</p>
   * @public
   */
  ValueList?: ResaleAuthorizationStatusString[] | undefined;
}

/**
 * <p>Object containing all the filter fields for resale authorization entity. Client can add only one wildcard filter and a maximum of 8 filters in a single <code>ListEntities</code> request.</p>
 * @public
 */
export interface ResaleAuthorizationFilters {
  /**
   * <p>Allows filtering on the <code>EntityId</code> of a ResaleAuthorization.</p>
   * @public
   */
  EntityId?: ResaleAuthorizationEntityIdFilter | undefined;

  /**
   * <p>Allows filtering on the <code>Name</code> of a ResaleAuthorization.</p>
   * @public
   */
  Name?: ResaleAuthorizationNameFilter | undefined;

  /**
   * <p>Allows filtering on the <code>ProductId</code> of a ResaleAuthorization.</p>
   * @public
   */
  ProductId?: ResaleAuthorizationProductIdFilter | undefined;

  /**
   * <p>Allows filtering on the <code>CreatedDate</code> of a ResaleAuthorization.</p>
   * @public
   */
  CreatedDate?: ResaleAuthorizationCreatedDateFilter | undefined;

  /**
   * <p>Allows filtering on the <code>AvailabilityEndDate</code> of a ResaleAuthorization.</p>
   * @public
   */
  AvailabilityEndDate?: ResaleAuthorizationAvailabilityEndDateFilter | undefined;

  /**
   * <p>Allows filtering on the <code>ManufacturerAccountId</code> of a ResaleAuthorization.</p>
   * @public
   */
  ManufacturerAccountId?: ResaleAuthorizationManufacturerAccountIdFilter | undefined;

  /**
   * <p>Allows filtering on the <code>ProductName</code> of a ResaleAuthorization.</p>
   * @public
   */
  ProductName?: ResaleAuthorizationProductNameFilter | undefined;

  /**
   * <p>Allows filtering on the <code>ManufacturerLegalName</code> of a ResaleAuthorization.</p>
   * @public
   */
  ManufacturerLegalName?: ResaleAuthorizationManufacturerLegalNameFilter | undefined;

  /**
   * <p>Allows filtering on the <code>ResellerAccountID</code> of a ResaleAuthorization.</p>
   * @public
   */
  ResellerAccountID?: ResaleAuthorizationResellerAccountIDFilter | undefined;

  /**
   * <p>Allows filtering on the <code>ResellerLegalName</code> of a ResaleAuthorization.</p>
   * @public
   */
  ResellerLegalName?: ResaleAuthorizationResellerLegalNameFilter | undefined;

  /**
   * <p>Allows filtering on the <code>Status</code> of a ResaleAuthorization.</p>
   * @public
   */
  Status?: ResaleAuthorizationStatusFilter | undefined;

  /**
   * <p>Allows filtering on the <code>OfferExtendedStatus</code> of a ResaleAuthorization.</p>
   * @public
   */
  OfferExtendedStatus?: ResaleAuthorizationOfferExtendedStatusFilter | undefined;

  /**
   * <p>Allows filtering on the <code>LastModifiedDate</code> of a ResaleAuthorization.</p>
   * @public
   */
  LastModifiedDate?: ResaleAuthorizationLastModifiedDateFilter | undefined;

  /**
   * <p>Allows filtering on the <code>ResellerRole</code> of a ResaleAuthorization.</p>
   * @public
   */
  ResellerRole?: ResaleAuthorizationResellerRoleFilter | undefined;

  /**
   * <p>Allows filtering on the <code>SourceAuthorization</code> of a ResaleAuthorization.</p>
   * @public
   */
  SourceAuthorization?: ResaleAuthorizationSourceAuthorizationFilter | undefined;

  /**
   * <p>Allows filtering on the <code>IssuerAccountId</code> of a ResaleAuthorization.</p>
   * @public
   */
  IssuerAccountId?: ResaleAuthorizationIssuerAccountIdFilter | undefined;
}

/**
 * <p>Object that allows filtering on entity id of a SaaS product.</p>
 * @public
 */
export interface SaaSProductEntityIdFilter {
  /**
   * <p>A string array of unique entity id values to be filtered on.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>Object that contains date range of the last modified date to be filtered on. You can optionally provide a <code>BeforeValue</code> and/or <code>AfterValue</code>. Both are inclusive.</p>
 * @public
 */
export interface SaaSProductLastModifiedDateFilterDateRange {
  /**
   * <p>Date after which the SaaS product was last modified.</p>
   * @public
   */
  AfterValue?: string | undefined;

  /**
   * <p>Date before which the SaaS product was last modified.</p>
   * @public
   */
  BeforeValue?: string | undefined;
}

/**
 * <p>Object that allows filtering based on the last modified date of SaaS products</p>
 * @public
 */
export interface SaaSProductLastModifiedDateFilter {
  /**
   * <p>Dates between which the SaaS product was last modified.</p>
   * @public
   */
  DateRange?: SaaSProductLastModifiedDateFilterDateRange | undefined;
}

/**
 * <p>Object that allows filtering on product title.</p>
 * @public
 */
export interface SaaSProductTitleFilter {
  /**
   * <p>A string array of unique product title values to be filtered on.</p>
   * @public
   */
  ValueList?: string[] | undefined;

  /**
   * <p>A string that will be the <code>wildCard</code> input for product tile filter. It matches the provided value as a substring in the actual value.</p>
   * @public
   */
  WildCardValue?: string | undefined;
}

/**
 * <p>Object that allows filtering on the visibility of the product in the AWS Marketplace.</p>
 * @public
 */
export interface SaaSProductVisibilityFilter {
  /**
   * <p>A string array of unique visibility values to be filtered on.</p>
   * @public
   */
  ValueList?: SaaSProductVisibilityString[] | undefined;
}

/**
 * <p>Object containing all the filter fields for SaaS products. Client can add only one wildcard filter and a maximum of 8 filters in a single <code>ListEntities</code> request.</p>
 * @public
 */
export interface SaaSProductFilters {
  /**
   * <p>Unique identifier for the SaaS product.</p>
   * @public
   */
  EntityId?: SaaSProductEntityIdFilter | undefined;

  /**
   * <p>The title of the SaaS product.</p>
   * @public
   */
  ProductTitle?: SaaSProductTitleFilter | undefined;

  /**
   * <p>The visibility of the SaaS product.</p>
   * @public
   */
  Visibility?: SaaSProductVisibilityFilter | undefined;

  /**
   * <p>The last date on which the SaaS product was modified.</p>
   * @public
   */
  LastModifiedDate?: SaaSProductLastModifiedDateFilter | undefined;
}

/**
 * <p>A date range for filtering subsidiary authorizations by creation date.</p>
 * @public
 */
export interface SubsidiaryAuthorizationCreatedDateFilterDateRange {
  /**
   * <p>The start date (inclusive) of the date range. The operation returns subsidiary authorizations
   *             created on or after this date.</p>
   * @public
   */
  AfterValue?: string | undefined;

  /**
   * <p>The end date (inclusive) of the date range. The operation returns subsidiary authorizations
   *             created on or before this date.</p>
   * @public
   */
  BeforeValue?: string | undefined;
}

/**
 * <p>The filter for the date a subsidiary authorization was created.</p>
 * @public
 */
export interface SubsidiaryAuthorizationCreatedDateFilter {
  /**
   * <p>A date range to filter by. The operation returns subsidiary authorizations with creation dates
   *             that fall within this range.</p>
   * @public
   */
  DateRange?: SubsidiaryAuthorizationCreatedDateFilterDateRange | undefined;
}

/**
 * <p>The filter for subsidiary authorization entity IDs. Each ID begins with <code>subauthz-</code>
 *             followed by 13 alphanumeric characters.</p>
 * @public
 */
export interface SubsidiaryAuthorizationEntityIdFilter {
  /**
   * <p>A list of entity IDs to filter by. The operation returns subsidiary authorizations with an
   *             entity ID that matches any value in this list. You can include up to 10 entity IDs in
   *             this list.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>A date range for filtering subsidiary authorizations by last modified date.</p>
 * @public
 */
export interface SubsidiaryAuthorizationLastModifiedDateFilterDateRange {
  /**
   * <p>The start date (inclusive) of the date range. The operation returns subsidiary authorizations
   *             last modified on or after this date.</p>
   * @public
   */
  AfterValue?: string | undefined;

  /**
   * <p>The end date (inclusive) of the date range. The operation returns subsidiary authorizations
   *             last modified on or before this date.</p>
   * @public
   */
  BeforeValue?: string | undefined;
}

/**
 * <p>The filter for the date a subsidiary authorization was last modified.</p>
 * @public
 */
export interface SubsidiaryAuthorizationLastModifiedDateFilter {
  /**
   * <p>A date range to filter by. The operation returns subsidiary authorizations with last modified
   *             dates that fall within this range.</p>
   * @public
   */
  DateRange?: SubsidiaryAuthorizationLastModifiedDateFilterDateRange | undefined;
}

/**
 * <p>The filter for subsidiary authorization names.</p>
 * @public
 */
export interface SubsidiaryAuthorizationNameFilter {
  /**
   * <p>A list of names to filter by. The operation returns subsidiary authorizations with a name that
   *             matches any value in this list. You can include up to 10 names in this list.</p>
   * @public
   */
  ValueList?: string[] | undefined;

  /**
   * <p>A partial name to filter by. The operation returns subsidiary authorizations whose
   *             name contains this value. The value must be at least 3 characters.</p>
   * @public
   */
  WildCardValue?: string | undefined;
}

/**
 * <p>The filter for the IDs of resources that subsidiary authorizations apply to.</p>
 * @public
 */
export interface SubsidiaryAuthorizationResourceIdFilter {
  /**
   * <p>A list of resource IDs to filter by. The operation returns subsidiary authorizations for
   *             resources with an ID that matches any value in this list. You can include up to 10
   *             resource IDs in this list.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>The filter for the names of resources that subsidiary authorizations apply to.</p>
 * @public
 */
export interface SubsidiaryAuthorizationResourceNameFilter {
  /**
   * <p>A list of resource names to filter by. The operation returns subsidiary authorizations for
   *             resources with a name that matches any value in this list. You can include up to 10
   *             resource names in this list.</p>
   * @public
   */
  ValueList?: string[] | undefined;

  /**
   * <p>A partial resource name to filter by. The operation returns subsidiary authorizations
   *             for resources whose name contains this value. The value must be at least 3
   *             characters.</p>
   * @public
   */
  WildCardValue?: string | undefined;
}

/**
 * <p>The filter for subsidiary authorization statuses.</p>
 * @public
 */
export interface SubsidiaryAuthorizationStatusFilter {
  /**
   * <p>A list of statuses to filter by. The operation returns subsidiary authorizations with a status
   *     that matches a value in this list. Valid values are:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>Draft</code> - The subsidiary authorization was created but not yet released.
   *                     The subsidiary account can't see it.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Active</code> - The subsidiary account can use the subsidiary authorization to
   *                     create offers for the authorized product.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Restricted</code> - The subsidiary authorization was discarded while in
   *                     <code>Draft</code> or revoked while <code>Active</code>. It can't be used to create new
   *                     offers. This status is final.</p>
   *             </li>
   *          </ul>
   * @public
   */
  ValueList?: SubsidiaryAuthorizationStatusString[] | undefined;
}

/**
 * <p>The filter for the AWS account IDs of subsidiary accounts.</p>
 * @public
 */
export interface SubsidiaryAuthorizationSubsidiaryAccountIdFilter {
  /**
   * <p>A list of AWS account IDs to filter by. The operation returns subsidiary authorizations whose
   *             subsidiary account ID matches any value in this list. You can include up to 10 account
   *             IDs in this list.</p>
   * @public
   */
  ValueList?: string[] | undefined;
}

/**
 * <p>The filters that you can use with the <code>ListEntities</code> operation to filter subsidiary
 *             authorizations. You can filter by <code>EntityId</code>, <code>Status</code>,
 *             <code>ResourceId</code>, <code>ResourceName</code>, <code>Name</code>,
 *             <code>SubsidiaryAccountId</code>, <code>CreatedDate</code>, and
 *             <code>LastModifiedDate</code>. You can add only one wildcard filter in a single
 *             <code>ListEntities</code> request.</p>
 * @public
 */
export interface SubsidiaryAuthorizationFilters {
  /**
   * <p>A filter that matches subsidiary authorizations by entity ID.</p>
   * @public
   */
  EntityId?: SubsidiaryAuthorizationEntityIdFilter | undefined;

  /**
   * <p>A filter that matches subsidiary authorizations by status.</p>
   * @public
   */
  Status?: SubsidiaryAuthorizationStatusFilter | undefined;

  /**
   * <p>A filter that matches subsidiary authorizations by the ID of the authorized resource.</p>
   * @public
   */
  ResourceId?: SubsidiaryAuthorizationResourceIdFilter | undefined;

  /**
   * <p>A filter that matches subsidiary authorizations by the name of the authorized resource.</p>
   * @public
   */
  ResourceName?: SubsidiaryAuthorizationResourceNameFilter | undefined;

  /**
   * <p>A filter that matches subsidiary authorizations by name.</p>
   * @public
   */
  Name?: SubsidiaryAuthorizationNameFilter | undefined;

  /**
   * <p>A filter that matches subsidiary authorizations by the AWS account ID of the subsidiary
   *             account.</p>
   * @public
   */
  SubsidiaryAccountId?: SubsidiaryAuthorizationSubsidiaryAccountIdFilter | undefined;

  /**
   * <p>A filter that matches subsidiary authorizations by creation date.</p>
   * @public
   */
  CreatedDate?: SubsidiaryAuthorizationCreatedDateFilter | undefined;

  /**
   * <p>A filter that matches subsidiary authorizations by last modified date.</p>
   * @public
   */
  LastModifiedDate?: SubsidiaryAuthorizationLastModifiedDateFilter | undefined;
}

/**
 * <p>Object containing all the filter fields per entity type.</p>
 * @public
 */
export type EntityTypeFilters =
  | EntityTypeFilters.AmiProductFiltersMember
  | EntityTypeFilters.ContainerProductFiltersMember
  | EntityTypeFilters.DataProductFiltersMember
  | EntityTypeFilters.ExpressPrivateOfferConfigurationFiltersMember
  | EntityTypeFilters.MachineLearningProductFiltersMember
  | EntityTypeFilters.OfferFiltersMember
  | EntityTypeFilters.OfferSetFiltersMember
  | EntityTypeFilters.PrincipalOfferFiltersMember
  | EntityTypeFilters.ResaleAuthorizationFiltersMember
  | EntityTypeFilters.SaaSProductFiltersMember
  | EntityTypeFilters.SubsidiaryAuthorizationFiltersMember
  | EntityTypeFilters.$UnknownMember;

/**
 * @public
 */
export namespace EntityTypeFilters {
  /**
   * <p>A filter for data products.</p>
   * @public
   */
  export interface DataProductFiltersMember {
    DataProductFilters: DataProductFilters;
    SaaSProductFilters?: never;
    AmiProductFilters?: never;
    OfferFilters?: never;
    PrincipalOfferFilters?: never;
    ContainerProductFilters?: never;
    ResaleAuthorizationFilters?: never;
    MachineLearningProductFilters?: never;
    OfferSetFilters?: never;
    ExpressPrivateOfferConfigurationFilters?: never;
    SubsidiaryAuthorizationFilters?: never;
    $unknown?: never;
  }

  /**
   * <p>A filter for SaaS products.</p>
   * @public
   */
  export interface SaaSProductFiltersMember {
    DataProductFilters?: never;
    SaaSProductFilters: SaaSProductFilters;
    AmiProductFilters?: never;
    OfferFilters?: never;
    PrincipalOfferFilters?: never;
    ContainerProductFilters?: never;
    ResaleAuthorizationFilters?: never;
    MachineLearningProductFilters?: never;
    OfferSetFilters?: never;
    ExpressPrivateOfferConfigurationFilters?: never;
    SubsidiaryAuthorizationFilters?: never;
    $unknown?: never;
  }

  /**
   * <p>A filter for AMI products.</p>
   * @public
   */
  export interface AmiProductFiltersMember {
    DataProductFilters?: never;
    SaaSProductFilters?: never;
    AmiProductFilters: AmiProductFilters;
    OfferFilters?: never;
    PrincipalOfferFilters?: never;
    ContainerProductFilters?: never;
    ResaleAuthorizationFilters?: never;
    MachineLearningProductFilters?: never;
    OfferSetFilters?: never;
    ExpressPrivateOfferConfigurationFilters?: never;
    SubsidiaryAuthorizationFilters?: never;
    $unknown?: never;
  }

  /**
   * <p>A filter for offers.</p>
   * @public
   */
  export interface OfferFiltersMember {
    DataProductFilters?: never;
    SaaSProductFilters?: never;
    AmiProductFilters?: never;
    OfferFilters: OfferFilters;
    PrincipalOfferFilters?: never;
    ContainerProductFilters?: never;
    ResaleAuthorizationFilters?: never;
    MachineLearningProductFilters?: never;
    OfferSetFilters?: never;
    ExpressPrivateOfferConfigurationFilters?: never;
    SubsidiaryAuthorizationFilters?: never;
    $unknown?: never;
  }

  /**
   * <p>A filter for principal offers.</p>
   * @public
   */
  export interface PrincipalOfferFiltersMember {
    DataProductFilters?: never;
    SaaSProductFilters?: never;
    AmiProductFilters?: never;
    OfferFilters?: never;
    PrincipalOfferFilters: PrincipalOfferFilters;
    ContainerProductFilters?: never;
    ResaleAuthorizationFilters?: never;
    MachineLearningProductFilters?: never;
    OfferSetFilters?: never;
    ExpressPrivateOfferConfigurationFilters?: never;
    SubsidiaryAuthorizationFilters?: never;
    $unknown?: never;
  }

  /**
   * <p>A filter for container products.</p>
   * @public
   */
  export interface ContainerProductFiltersMember {
    DataProductFilters?: never;
    SaaSProductFilters?: never;
    AmiProductFilters?: never;
    OfferFilters?: never;
    PrincipalOfferFilters?: never;
    ContainerProductFilters: ContainerProductFilters;
    ResaleAuthorizationFilters?: never;
    MachineLearningProductFilters?: never;
    OfferSetFilters?: never;
    ExpressPrivateOfferConfigurationFilters?: never;
    SubsidiaryAuthorizationFilters?: never;
    $unknown?: never;
  }

  /**
   * <p>A filter for Resale Authorizations.</p>
   * @public
   */
  export interface ResaleAuthorizationFiltersMember {
    DataProductFilters?: never;
    SaaSProductFilters?: never;
    AmiProductFilters?: never;
    OfferFilters?: never;
    PrincipalOfferFilters?: never;
    ContainerProductFilters?: never;
    ResaleAuthorizationFilters: ResaleAuthorizationFilters;
    MachineLearningProductFilters?: never;
    OfferSetFilters?: never;
    ExpressPrivateOfferConfigurationFilters?: never;
    SubsidiaryAuthorizationFilters?: never;
    $unknown?: never;
  }

  /**
   * <p>The filters that you can use with the ListEntities operation to filter machine learning products.
   *             You can filter by <code>EntityId</code>, <code>astModifiedDate</code>, <code>ProductTitle</code>, and <code>Visibility</code>.</p>
   * @public
   */
  export interface MachineLearningProductFiltersMember {
    DataProductFilters?: never;
    SaaSProductFilters?: never;
    AmiProductFilters?: never;
    OfferFilters?: never;
    PrincipalOfferFilters?: never;
    ContainerProductFilters?: never;
    ResaleAuthorizationFilters?: never;
    MachineLearningProductFilters: MachineLearningProductFilters;
    OfferSetFilters?: never;
    ExpressPrivateOfferConfigurationFilters?: never;
    SubsidiaryAuthorizationFilters?: never;
    $unknown?: never;
  }

  /**
   * <p>A filter for offer sets.</p>
   * @public
   */
  export interface OfferSetFiltersMember {
    DataProductFilters?: never;
    SaaSProductFilters?: never;
    AmiProductFilters?: never;
    OfferFilters?: never;
    PrincipalOfferFilters?: never;
    ContainerProductFilters?: never;
    ResaleAuthorizationFilters?: never;
    MachineLearningProductFilters?: never;
    OfferSetFilters: OfferSetFilters;
    ExpressPrivateOfferConfigurationFilters?: never;
    SubsidiaryAuthorizationFilters?: never;
    $unknown?: never;
  }

  /**
   * <p>A filter for express private offer configurations.</p>
   * @public
   */
  export interface ExpressPrivateOfferConfigurationFiltersMember {
    DataProductFilters?: never;
    SaaSProductFilters?: never;
    AmiProductFilters?: never;
    OfferFilters?: never;
    PrincipalOfferFilters?: never;
    ContainerProductFilters?: never;
    ResaleAuthorizationFilters?: never;
    MachineLearningProductFilters?: never;
    OfferSetFilters?: never;
    ExpressPrivateOfferConfigurationFilters: ExpressPrivateOfferConfigurationFilters;
    SubsidiaryAuthorizationFilters?: never;
    $unknown?: never;
  }

  /**
   * <p>A filter for subsidiary authorizations.</p>
   * @public
   */
  export interface SubsidiaryAuthorizationFiltersMember {
    DataProductFilters?: never;
    SaaSProductFilters?: never;
    AmiProductFilters?: never;
    OfferFilters?: never;
    PrincipalOfferFilters?: never;
    ContainerProductFilters?: never;
    ResaleAuthorizationFilters?: never;
    MachineLearningProductFilters?: never;
    OfferSetFilters?: never;
    ExpressPrivateOfferConfigurationFilters?: never;
    SubsidiaryAuthorizationFilters: SubsidiaryAuthorizationFilters;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    DataProductFilters?: never;
    SaaSProductFilters?: never;
    AmiProductFilters?: never;
    OfferFilters?: never;
    PrincipalOfferFilters?: never;
    ContainerProductFilters?: never;
    ResaleAuthorizationFilters?: never;
    MachineLearningProductFilters?: never;
    OfferSetFilters?: never;
    ExpressPrivateOfferConfigurationFilters?: never;
    SubsidiaryAuthorizationFilters?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    DataProductFilters: (value: DataProductFilters) => T;
    SaaSProductFilters: (value: SaaSProductFilters) => T;
    AmiProductFilters: (value: AmiProductFilters) => T;
    OfferFilters: (value: OfferFilters) => T;
    PrincipalOfferFilters: (value: PrincipalOfferFilters) => T;
    ContainerProductFilters: (value: ContainerProductFilters) => T;
    ResaleAuthorizationFilters: (value: ResaleAuthorizationFilters) => T;
    MachineLearningProductFilters: (value: MachineLearningProductFilters) => T;
    OfferSetFilters: (value: OfferSetFilters) => T;
    ExpressPrivateOfferConfigurationFilters: (value: ExpressPrivateOfferConfigurationFilters) => T;
    SubsidiaryAuthorizationFilters: (value: SubsidiaryAuthorizationFilters) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Objects that allows sorting on container products based on certain fields and sorting order.</p>
 * @public
 */
export interface ContainerProductSort {
  /**
   * <p>Field to sort the container products by.</p>
   * @public
   */
  SortBy?: ContainerProductSortBy | undefined;

  /**
   * <p>The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>DESCENDING</code>.</p>
   * @public
   */
  SortOrder?: SortOrder | undefined;
}

/**
 * <p>Objects that allows sorting on data products based on certain fields and sorting order.</p>
 * @public
 */
export interface DataProductSort {
  /**
   * <p>Field to sort the data products by.</p>
   * @public
   */
  SortBy?: DataProductSortBy | undefined;

  /**
   * <p>The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>DESCENDING</code>.</p>
   * @public
   */
  SortOrder?: SortOrder | undefined;
}

/**
 * <p>The sort fields for express private offer configurations.</p>
 * @public
 */
export interface ExpressPrivateOfferConfigurationSort {
  /**
   * <p>The field to sort by. Valid values are <code>EntityId</code>, <code>LastModifiedDate</code>, <code>ProductId</code>, and <code>State</code>.</p>
   * @public
   */
  SortBy?: ExpressPrivateOfferConfigurationSortBy | undefined;

  /**
   * <p>The sorting order. Valid values are <code>ASCENDING</code> and <code>DESCENDING</code>.</p>
   * @public
   */
  SortOrder?: SortOrder | undefined;
}

/**
 * <p>The sort options for machine learning products.</p>
 * @public
 */
export interface MachineLearningProductSort {
  /**
   * <p>The field to sort by. Valid values: <code>EntityId</code>, <code>LastModifiedDate</code>, <code>ProductTitle</code>, and <code>Visibility</code>.</p>
   * @public
   */
  SortBy?: MachineLearningProductSortBy | undefined;

  /**
   * <p>The sort order. Valid values are <code>ASC</code> (ascending) and <code>DESC</code> (descending).</p>
   * @public
   */
  SortOrder?: SortOrder | undefined;
}

/**
 * <p>Allows to sort offer sets.</p>
 * @public
 */
export interface OfferSetSort {
  /**
   * <p>Allows to sort offer sets.</p>
   * @public
   */
  SortBy?: OfferSetSortBy | undefined;

  /**
   * <p>Allows to sort offer sets.</p>
   * @public
   */
  SortOrder?: SortOrder | undefined;
}

/**
 * <p>Allows to sort offers.</p>
 * @public
 */
export interface OfferSort {
  /**
   * <p>Allows to sort offers.</p>
   * @public
   */
  SortBy?: OfferSortBy | undefined;

  /**
   * <p>Allows to sort offers.</p>
   * @public
   */
  SortOrder?: SortOrder | undefined;
}

/**
 * <p>Allows to sort principal offers.</p>
 * @public
 */
export interface PrincipalOfferSort {
  /**
   * <p>Allows to sort principal offers.</p>
   * @public
   */
  SortBy?: PrincipalOfferSortBy | undefined;

  /**
   * <p>Allows to sort principal offers.</p>
   * @public
   */
  SortOrder?: SortOrder | undefined;
}

/**
 * <p>Allows to sort ResaleAuthorization.</p>
 * @public
 */
export interface ResaleAuthorizationSort {
  /**
   * <p>Allows to sort ResaleAuthorization.</p>
   * @public
   */
  SortBy?: ResaleAuthorizationSortBy | undefined;

  /**
   * <p>Allows to sort ResaleAuthorization.</p>
   * @public
   */
  SortOrder?: SortOrder | undefined;
}

/**
 * <p>Objects that allows sorting on SaaS products based on certain fields and sorting order.</p>
 * @public
 */
export interface SaaSProductSort {
  /**
   * <p>Field to sort the SaaS products by.</p>
   * @public
   */
  SortBy?: SaaSProductSortBy | undefined;

  /**
   * <p>The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>DESCENDING</code>.</p>
   * @public
   */
  SortOrder?: SortOrder | undefined;
}

/**
 * <p>Specifies the field to sort subsidiary authorizations by and the order (ascending or
 *             descending) to apply.</p>
 * @public
 */
export interface SubsidiaryAuthorizationSort {
  /**
   * <p>The field to sort subsidiary authorizations by. Valid values are <code>EntityId</code>,
   *             <code>Status</code>, <code>ResourceId</code>, <code>SubsidiaryAccountId</code>,
   *             <code>CreatedDate</code>, and <code>LastModifiedDate</code>.</p>
   * @public
   */
  SortBy?: SubsidiaryAuthorizationSortBy | undefined;

  /**
   * <p>The sorting order. Can be <code>ASCENDING</code> or <code>DESCENDING</code>. The
   *             default value is <code>DESCENDING</code>.</p>
   * @public
   */
  SortOrder?: SortOrder | undefined;
}

/**
 * <p>Object containing all the sort fields per entity type.</p>
 * @public
 */
export type EntityTypeSort =
  | EntityTypeSort.AmiProductSortMember
  | EntityTypeSort.ContainerProductSortMember
  | EntityTypeSort.DataProductSortMember
  | EntityTypeSort.ExpressPrivateOfferConfigurationSortMember
  | EntityTypeSort.MachineLearningProductSortMember
  | EntityTypeSort.OfferSetSortMember
  | EntityTypeSort.OfferSortMember
  | EntityTypeSort.PrincipalOfferSortMember
  | EntityTypeSort.ResaleAuthorizationSortMember
  | EntityTypeSort.SaaSProductSortMember
  | EntityTypeSort.SubsidiaryAuthorizationSortMember
  | EntityTypeSort.$UnknownMember;

/**
 * @public
 */
export namespace EntityTypeSort {
  /**
   * <p>A sort for data products.</p>
   * @public
   */
  export interface DataProductSortMember {
    DataProductSort: DataProductSort;
    SaaSProductSort?: never;
    AmiProductSort?: never;
    OfferSort?: never;
    PrincipalOfferSort?: never;
    ContainerProductSort?: never;
    ResaleAuthorizationSort?: never;
    MachineLearningProductSort?: never;
    OfferSetSort?: never;
    ExpressPrivateOfferConfigurationSort?: never;
    SubsidiaryAuthorizationSort?: never;
    $unknown?: never;
  }

  /**
   * <p>A sort for SaaS products.</p>
   * @public
   */
  export interface SaaSProductSortMember {
    DataProductSort?: never;
    SaaSProductSort: SaaSProductSort;
    AmiProductSort?: never;
    OfferSort?: never;
    PrincipalOfferSort?: never;
    ContainerProductSort?: never;
    ResaleAuthorizationSort?: never;
    MachineLearningProductSort?: never;
    OfferSetSort?: never;
    ExpressPrivateOfferConfigurationSort?: never;
    SubsidiaryAuthorizationSort?: never;
    $unknown?: never;
  }

  /**
   * <p>A sort for AMI products.</p>
   * @public
   */
  export interface AmiProductSortMember {
    DataProductSort?: never;
    SaaSProductSort?: never;
    AmiProductSort: AmiProductSort;
    OfferSort?: never;
    PrincipalOfferSort?: never;
    ContainerProductSort?: never;
    ResaleAuthorizationSort?: never;
    MachineLearningProductSort?: never;
    OfferSetSort?: never;
    ExpressPrivateOfferConfigurationSort?: never;
    SubsidiaryAuthorizationSort?: never;
    $unknown?: never;
  }

  /**
   * <p>A sort for offers.</p>
   * @public
   */
  export interface OfferSortMember {
    DataProductSort?: never;
    SaaSProductSort?: never;
    AmiProductSort?: never;
    OfferSort: OfferSort;
    PrincipalOfferSort?: never;
    ContainerProductSort?: never;
    ResaleAuthorizationSort?: never;
    MachineLearningProductSort?: never;
    OfferSetSort?: never;
    ExpressPrivateOfferConfigurationSort?: never;
    SubsidiaryAuthorizationSort?: never;
    $unknown?: never;
  }

  /**
   * <p>A sort for principal offers.</p>
   * @public
   */
  export interface PrincipalOfferSortMember {
    DataProductSort?: never;
    SaaSProductSort?: never;
    AmiProductSort?: never;
    OfferSort?: never;
    PrincipalOfferSort: PrincipalOfferSort;
    ContainerProductSort?: never;
    ResaleAuthorizationSort?: never;
    MachineLearningProductSort?: never;
    OfferSetSort?: never;
    ExpressPrivateOfferConfigurationSort?: never;
    SubsidiaryAuthorizationSort?: never;
    $unknown?: never;
  }

  /**
   * <p>A sort for container products.</p>
   * @public
   */
  export interface ContainerProductSortMember {
    DataProductSort?: never;
    SaaSProductSort?: never;
    AmiProductSort?: never;
    OfferSort?: never;
    PrincipalOfferSort?: never;
    ContainerProductSort: ContainerProductSort;
    ResaleAuthorizationSort?: never;
    MachineLearningProductSort?: never;
    OfferSetSort?: never;
    ExpressPrivateOfferConfigurationSort?: never;
    SubsidiaryAuthorizationSort?: never;
    $unknown?: never;
  }

  /**
   * <p>A sort for Resale Authorizations.</p>
   * @public
   */
  export interface ResaleAuthorizationSortMember {
    DataProductSort?: never;
    SaaSProductSort?: never;
    AmiProductSort?: never;
    OfferSort?: never;
    PrincipalOfferSort?: never;
    ContainerProductSort?: never;
    ResaleAuthorizationSort: ResaleAuthorizationSort;
    MachineLearningProductSort?: never;
    OfferSetSort?: never;
    ExpressPrivateOfferConfigurationSort?: never;
    SubsidiaryAuthorizationSort?: never;
    $unknown?: never;
  }

  /**
   * <p>The sort options for machine learning products.</p>
   * @public
   */
  export interface MachineLearningProductSortMember {
    DataProductSort?: never;
    SaaSProductSort?: never;
    AmiProductSort?: never;
    OfferSort?: never;
    PrincipalOfferSort?: never;
    ContainerProductSort?: never;
    ResaleAuthorizationSort?: never;
    MachineLearningProductSort: MachineLearningProductSort;
    OfferSetSort?: never;
    ExpressPrivateOfferConfigurationSort?: never;
    SubsidiaryAuthorizationSort?: never;
    $unknown?: never;
  }

  /**
   * <p>A sort for offer sets.</p>
   * @public
   */
  export interface OfferSetSortMember {
    DataProductSort?: never;
    SaaSProductSort?: never;
    AmiProductSort?: never;
    OfferSort?: never;
    PrincipalOfferSort?: never;
    ContainerProductSort?: never;
    ResaleAuthorizationSort?: never;
    MachineLearningProductSort?: never;
    OfferSetSort: OfferSetSort;
    ExpressPrivateOfferConfigurationSort?: never;
    SubsidiaryAuthorizationSort?: never;
    $unknown?: never;
  }

  /**
   * <p>A sort for express private offer configurations.</p>
   * @public
   */
  export interface ExpressPrivateOfferConfigurationSortMember {
    DataProductSort?: never;
    SaaSProductSort?: never;
    AmiProductSort?: never;
    OfferSort?: never;
    PrincipalOfferSort?: never;
    ContainerProductSort?: never;
    ResaleAuthorizationSort?: never;
    MachineLearningProductSort?: never;
    OfferSetSort?: never;
    ExpressPrivateOfferConfigurationSort: ExpressPrivateOfferConfigurationSort;
    SubsidiaryAuthorizationSort?: never;
    $unknown?: never;
  }

  /**
   * <p>A sort for subsidiary authorizations.</p>
   * @public
   */
  export interface SubsidiaryAuthorizationSortMember {
    DataProductSort?: never;
    SaaSProductSort?: never;
    AmiProductSort?: never;
    OfferSort?: never;
    PrincipalOfferSort?: never;
    ContainerProductSort?: never;
    ResaleAuthorizationSort?: never;
    MachineLearningProductSort?: never;
    OfferSetSort?: never;
    ExpressPrivateOfferConfigurationSort?: never;
    SubsidiaryAuthorizationSort: SubsidiaryAuthorizationSort;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    DataProductSort?: never;
    SaaSProductSort?: never;
    AmiProductSort?: never;
    OfferSort?: never;
    PrincipalOfferSort?: never;
    ContainerProductSort?: never;
    ResaleAuthorizationSort?: never;
    MachineLearningProductSort?: never;
    OfferSetSort?: never;
    ExpressPrivateOfferConfigurationSort?: never;
    SubsidiaryAuthorizationSort?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    DataProductSort: (value: DataProductSort) => T;
    SaaSProductSort: (value: SaaSProductSort) => T;
    AmiProductSort: (value: AmiProductSort) => T;
    OfferSort: (value: OfferSort) => T;
    PrincipalOfferSort: (value: PrincipalOfferSort) => T;
    ContainerProductSort: (value: ContainerProductSort) => T;
    ResaleAuthorizationSort: (value: ResaleAuthorizationSort) => T;
    MachineLearningProductSort: (value: MachineLearningProductSort) => T;
    OfferSetSort: (value: OfferSetSort) => T;
    ExpressPrivateOfferConfigurationSort: (value: ExpressPrivateOfferConfigurationSort) => T;
    SubsidiaryAuthorizationSort: (value: SubsidiaryAuthorizationSort) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface ListEntitiesRequest {
  /**
   * <p>The catalog related to the request. Fixed value: <code>AWSMarketplace</code>
   *          </p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The type of entities to
   *             retrieve. Valid
   *             values are: <code>AmiProduct</code>, <code>ContainerProduct</code>,
   *                 <code>DataProduct</code>, <code>SaaSProduct</code>, <code>ProcurementPolicy</code>,
   *                 <code>Experience</code>, <code>Audience</code>, <code>BrandingSettings</code>,
   *                 <code>Offer</code>, <code>OfferSet</code>, <code>Seller</code>,
   *             <code>ResaleAuthorization</code>, <code>Solution</code>,
   *                 <code>SubsidiaryAuthorization</code>.</p>
   * @public
   */
  EntityType: string | undefined;

  /**
   * <p>An array of filter objects. Each filter object contains two attributes,
   *                 <code>filterName</code> and <code>filterValues</code>.</p>
   * @public
   */
  FilterList?: Filter[] | undefined;

  /**
   * <p>An object that contains two attributes, <code>SortBy</code> and
   *             <code>SortOrder</code>.</p>
   * @public
   */
  Sort?: Sort | undefined;

  /**
   * <p>The value of the next token, if it exists. Null if there are no more results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>Specifies the upper limit of the elements on a single page. If a value isn't provided,
   *             the default value is 20.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>Filters the returned set of entities based on their owner. The default is
   *                 <code>SELF</code>. To list entities shared with you
   *             through AWS Resource Access Manager (AWS RAM), set to <code>SHARED</code>. Entities shared through the AWS Marketplace
   *             Catalog API <code>PutResourcePolicy</code> operation can't be discovered through the
   *                 <code>SHARED</code> parameter.</p>
   * @public
   */
  OwnershipType?: OwnershipType | undefined;

  /**
   * <p>A Union object containing filter shapes for all <code>EntityType</code>s. Each
   *                 <code>EntityTypeFilter</code> shape will have filters applicable for that
   *                 <code>EntityType</code> that can be used to search or filter entities.</p>
   * @public
   */
  EntityTypeFilters?: EntityTypeFilters | undefined;

  /**
   * <p>A Union object containing <code>Sort</code> shapes for all <code>EntityType</code>s.
   *             Each <code>EntityTypeSort</code> shape will have <code>SortBy</code> and
   *                 <code>SortOrder</code> applicable for fields on that <code>EntityType</code>. This
   *             can be used to sort the results of the filter query.</p>
   * @public
   */
  EntityTypeSort?: EntityTypeSort | undefined;
}

/**
 * <p>Object that contains summarized information about a container product.</p>
 * @public
 */
export interface ContainerProductSummary {
  /**
   * <p>The title of the container product.</p>
   * @public
   */
  ProductTitle?: string | undefined;

  /**
   * <p>The lifecycle of the product.</p>
   * @public
   */
  Visibility?: ContainerProductVisibilityString | undefined;
}

/**
 * <p>Object that contains summarized information about a data product.</p>
 * @public
 */
export interface DataProductSummary {
  /**
   * <p>The title of the data product.</p>
   * @public
   */
  ProductTitle?: string | undefined;

  /**
   * <p>The lifecycle of the data product.</p>
   * @public
   */
  Visibility?: DataProductVisibilityString | undefined;
}

/**
 * <p>Summarized information about an express private offer configuration.</p>
 * @public
 */
export interface ExpressPrivateOfferConfigurationSummary {
  /**
   * <p>The product ID associated with the express private offer configuration.</p>
   * @public
   */
  ProductId?: string | undefined;

  /**
   * <p>The state of the express private offer configuration. Valid values are the following:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>ACTIVE</code> – The configuration is active and you can use it to generate offers.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>INACTIVE</code> – The configuration is deprecated or deleted.</p>
   *             </li>
   *          </ul>
   * @public
   */
  State?: ExpressPrivateOfferConfigurationStateString | undefined;
}

/**
 * <p>A summary of a machine learning product.</p>
 * @public
 */
export interface MachineLearningProductSummary {
  /**
   * <p>The title of the machine learning product.</p>
   * @public
   */
  ProductTitle?: string | undefined;

  /**
   * <p>The visibility status of the machine learning product. Valid values are <code>Limited</code>, <code>Public</code>, <code>Restricted</code>, and <code>Draft</code>.</p>
   * @public
   */
  Visibility?: MachineLearningProductVisibilityString | undefined;
}

/**
 * <p>Summarized information about an offer set.</p>
 * @public
 */
export interface OfferSetSummary {
  /**
   * <p>The name of the offer set.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The state of the offer set.</p>
   * @public
   */
  State?: OfferSetStateString | undefined;

  /**
   * <p>The release date of the offer set.</p>
   * @public
   */
  ReleaseDate?: string | undefined;

  /**
   * <p>The list of offer IDs associated with the offer set.</p>
   * @public
   */
  AssociatedOfferIds?: string[] | undefined;

  /**
   * <p>The solution ID associated with the offer set.</p>
   * @public
   */
  SolutionId?: string | undefined;
}

/**
 * <p>Summarized information about an offer.</p>
 * @public
 */
export interface OfferSummary {
  /**
   * <p>The name of the offer.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The product ID of the offer.</p>
   * @public
   */
  ProductId?: string | undefined;

  /**
   * <p>The ResaleAuthorizationId of the offer.</p>
   * @public
   */
  ResaleAuthorizationId?: string | undefined;

  /**
   * <p>The ID of the subsidiary authorization that the offer was created from. The ID begins with
   *             <code>subauthz-</code> followed by 13 alphanumeric characters.</p>
   * @public
   */
  SubsidiaryAuthorizationId?: string | undefined;

  /**
   * <p>The release date of the offer.</p>
   * @public
   */
  ReleaseDate?: string | undefined;

  /**
   * <p>The availability end date of the offer.</p>
   * @public
   */
  AvailabilityEndDate?: string | undefined;

  /**
   * <p>The buyer accounts in the offer.</p>
   * @public
   */
  BuyerAccounts?: string[] | undefined;

  /**
   * <p>The status of the offer.</p>
   * @public
   */
  State?: OfferStateString | undefined;

  /**
   * <p>The targeting in the offer.</p>
   * @public
   */
  Targeting?: OfferTargetingString[] | undefined;

  /**
   * <p>The offer set ID of the offer.</p>
   * @public
   */
  OfferSetId?: string | undefined;

  /**
   * <p>The target agreement ID of the offer.</p>
   * @public
   */
  TargetAgreementId?: string | undefined;

  /**
   * <p>The target agreement intent of the offer.</p>
   * @public
   */
  TargetAgreementIntent?: OfferTargetAgreementIntentString | undefined;

  /**
   * <p>The creation source of the offer.</p>
   * @public
   */
  CreatedBySource?: OfferCreatedBySourceString | undefined;
}

/**
 * <p>Summarized information about a principal offer.</p>
 * @public
 */
export interface PrincipalOfferSummary {
  /**
   * <p>The name of the principal offer.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The release date of the principal offer.</p>
   * @public
   */
  ReleaseDate?: string | undefined;

  /**
   * <p>The availability end date of the principal offer.</p>
   * @public
   */
  AvailabilityEndDate?: string | undefined;

  /**
   * <p>The buyer accounts in the principal offer.</p>
   * @public
   */
  BuyerAccounts?: string[] | undefined;

  /**
   * <p>The status of the principal offer.</p>
   * @public
   */
  State?: PrincipalOfferStateString | undefined;

  /**
   * <p>The target agreement ID of the principal offer.</p>
   * @public
   */
  TargetAgreementId?: string | undefined;

  /**
   * <p>The target agreement intent of the principal offer.</p>
   * @public
   */
  TargetAgreementIntent?: PrincipalOfferTargetAgreementIntentString | undefined;

  /**
   * <p>The acceptance strategy of the principal offer.</p>
   * @public
   */
  AcceptanceStrategy?: PrincipalOfferAcceptanceStrategyString | undefined;
}

/**
 * <p>Summarized information about a Resale Authorization.</p>
 * @public
 */
export interface ResaleAuthorizationSummary {
  /**
   * <p>The name of the ResaleAuthorization.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The product ID of the ResaleAuthorization.</p>
   * @public
   */
  ProductId?: string | undefined;

  /**
   * <p>The product name of the ResaleAuthorization.</p>
   * @public
   */
  ProductName?: string | undefined;

  /**
   * <p>The manufacturer account ID of the ResaleAuthorization.</p>
   * @public
   */
  ManufacturerAccountId?: string | undefined;

  /**
   * <p>The manufacturer legal name of the ResaleAuthorization.</p>
   * @public
   */
  ManufacturerLegalName?: string | undefined;

  /**
   * <p>The reseller account ID of the ResaleAuthorization.</p>
   * @public
   */
  ResellerAccountID?: string | undefined;

  /**
   * <p>The reseller legal name of the ResaleAuthorization</p>
   * @public
   */
  ResellerLegalName?: string | undefined;

  /**
   * <p>The status of the ResaleAuthorization.</p>
   * @public
   */
  Status?: ResaleAuthorizationStatusString | undefined;

  /**
   * <p>The offer extended status of the ResaleAuthorization</p>
   * @public
   */
  OfferExtendedStatus?: string | undefined;

  /**
   * <p>The created date of the ResaleAuthorization.</p>
   * @public
   */
  CreatedDate?: string | undefined;

  /**
   * <p>The availability end date of the ResaleAuthorization.</p>
   * @public
   */
  AvailabilityEndDate?: string | undefined;

  /**
   * <p>The reseller role of the ResaleAuthorization.</p>
   * @public
   */
  ResellerRole?: ResaleAuthorizationResellerRoleString | undefined;

  /**
   * <p>The source authorization of the ResaleAuthorization.</p>
   * @public
   */
  SourceAuthorization?: string | undefined;

  /**
   * <p>The issuer account ID of the ResaleAuthorization.</p>
   * @public
   */
  IssuerAccountId?: string | undefined;
}

/**
 * <p>Object that contains summarized information about a SaaS product.</p>
 * @public
 */
export interface SaaSProductSummary {
  /**
   * <p>The title of the SaaS product.</p>
   * @public
   */
  ProductTitle?: string | undefined;

  /**
   * <p>The lifecycle of the SaaS product.</p>
   * @public
   */
  Visibility?: SaaSProductVisibilityString | undefined;
}

/**
 * <p>An object that contains summary information about a subsidiary authorization, including its
 *             name, status, authorized resource, subsidiary account, and creation date. A subsidiary
 *             authorization lets a seller authorize one of its subsidiary accounts to create offers
 *             for one of its products.</p>
 * @public
 */
export interface SubsidiaryAuthorizationSummary {
  /**
   * <p>The name of the subsidiary authorization.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The status of the subsidiary authorization. Valid values are:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>Draft</code> - The subsidiary authorization was created but not yet released.
   *                     The subsidiary account can't see it.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Active</code> - The subsidiary account can use the subsidiary authorization to
   *                     create offers for the authorized product.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Restricted</code> - The subsidiary authorization was discarded while in
   *                     <code>Draft</code> or revoked while <code>Active</code>. It can't be used to create new
   *                     offers. This status is final.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Status?: string | undefined;

  /**
   * <p>The ID of the resource that the subsidiary authorization applies to. Currently, this is always
   *             a product ID, such as <code>prod-example123</code>.</p>
   * @public
   */
  ResourceId?: string | undefined;

  /**
   * <p>The name of the resource that the subsidiary authorization applies to. Currently, this is
   *             always a product name.</p>
   * @public
   */
  ResourceName?: string | undefined;

  /**
   * <p>The 12-digit AWS account ID of the subsidiary account.</p>
   * @public
   */
  SubsidiaryAccountId?: string | undefined;

  /**
   * <p>The date the subsidiary authorization was created.</p>
   * @public
   */
  CreatedDate?: string | undefined;
}

/**
 * <p>This object is a container for common summary information about the entity. The
 *             summary doesn't contain the whole entity structure, but it does contain information
 *             common across all entities.</p>
 * @public
 */
export interface EntitySummary {
  /**
   * <p>The name for the entity. This value is not unique. It is defined by the seller.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The type of the entity.</p>
   * @public
   */
  EntityType?: string | undefined;

  /**
   * <p>The unique identifier for the entity.</p>
   * @public
   */
  EntityId?: string | undefined;

  /**
   * <p>The ARN associated with the unique identifier for the entity.</p>
   * @public
   */
  EntityArn?: string | undefined;

  /**
   * <p>The last time the entity was published, using ISO 8601 format
   *             (2018-02-27T13:45:22Z).</p>
   * @public
   */
  LastModifiedDate?: string | undefined;

  /**
   * <p>The visibility status of the entity to buyers. This value can be <code>Public</code>
   *             (everyone can view the entity), <code>Limited</code> (the entity is visible to limited
   *             accounts only), or <code>Restricted</code> (the entity was published and then
   *             unpublished and only existing buyers can view it). </p>
   * @public
   */
  Visibility?: string | undefined;

  /**
   * <p>An object that contains summary information about the AMI product.</p>
   * @public
   */
  AmiProductSummary?: AmiProductSummary | undefined;

  /**
   * <p>An object that contains summary information about the container product.</p>
   * @public
   */
  ContainerProductSummary?: ContainerProductSummary | undefined;

  /**
   * <p>An object that contains summary information about the data product.</p>
   * @public
   */
  DataProductSummary?: DataProductSummary | undefined;

  /**
   * <p>An object that contains summary information about the SaaS product.</p>
   * @public
   */
  SaaSProductSummary?: SaaSProductSummary | undefined;

  /**
   * <p>An object that contains summary information about the offer.</p>
   * @public
   */
  OfferSummary?: OfferSummary | undefined;

  /**
   * <p>An object that contains summary information about the principal offer.</p>
   * @public
   */
  PrincipalOfferSummary?: PrincipalOfferSummary | undefined;

  /**
   * <p>An object that contains summary information about the Resale Authorization.</p>
   * @public
   */
  ResaleAuthorizationSummary?: ResaleAuthorizationSummary | undefined;

  /**
   * <p>A summary of a machine learning product.</p>
   * @public
   */
  MachineLearningProductSummary?: MachineLearningProductSummary | undefined;

  /**
   * <p>An object that contains summary information about the offer set.</p>
   * @public
   */
  OfferSetSummary?: OfferSetSummary | undefined;

  /**
   * <p>An object that contains summary information about the express private offer configuration.</p>
   * @public
   */
  ExpressPrivateOfferConfigurationSummary?: ExpressPrivateOfferConfigurationSummary | undefined;

  /**
   * <p>An object that contains summary information about the subsidiary authorization, such as its
   *            status and authorized resource, when the entity type is
   *            <code>SubsidiaryAuthorization</code>.</p>
   * @public
   */
  SubsidiaryAuthorizationSummary?: SubsidiaryAuthorizationSummary | undefined;
}

/**
 * @public
 */
export interface ListEntitiesResponse {
  /**
   * <p>Array of <code>EntitySummary</code> objects.</p>
   * @public
   */
  EntitySummaryList?: EntitySummary[] | undefined;

  /**
   * <p>The value of the next token if it exists. Null if there is no more result.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * <p>Required. The Amazon Resource Name (ARN) associated with the resource you want to list
   *             tags on.</p>
   * @public
   */
  ResourceArn: string | undefined;
}

/**
 * <p>A list of objects specifying each key name and value.</p>
 * @public
 */
export interface Tag {
  /**
   * <p>The key associated with the tag.</p>
   * @public
   */
  Key: string | undefined;

  /**
   * <p>The value associated with the tag.</p>
   * @public
   */
  Value: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * <p>Required. The ARN associated with the resource you want to list tags on.</p>
   * @public
   */
  ResourceArn?: string | undefined;

  /**
   * <p>Required. A list of objects specifying each key name and value. Number of objects
   *             allowed: 1-50.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface PutResourcePolicyRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the entity resource you want to associate with a
   *             resource policy.</p>
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * <p>The policy document to set; formatted in JSON.</p>
   * @public
   */
  Policy: string | undefined;
}

/**
 * @public
 */
export interface PutResourcePolicyResponse {}

/**
 * <p>A control to run as part of an assessment, and the input to run it with.</p>
 * @public
 */
export interface ControlInput {
  /**
   * <p>The unique identifier of the control to run.</p>
   * @public
   */
  ControlId: string | undefined;

  /**
   * <p>Optional. The input for the control, as a JSON document. The fields that a control accepts
   *             depend on the control.</p>
   * @public
   */
  Input?: __DocumentType | undefined;
}

/**
 * @public
 */
export interface StartAssessmentRequest {
  /**
   * <p>The catalog related to the request. Fixed value: <code>AWSMarketplace</code>
   *          </p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>A unique token to identify the request to ensure idempotency.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The unique identifier of the framework that defines the controls to run.</p>
   * @public
   */
  FrameworkId: string | undefined;

  /**
   * <p>The unique ID of the product entity to assess.</p>
   * @public
   */
  EntityId: string | undefined;

  /**
   * <p>The controls to provide input for. Every control in the framework is included in the
   *             assessment, and a control that you don't specify gets no input. You can specify
   *             1–100 controls.</p>
   * @public
   */
  Controls?: ControlInput[] | undefined;

  /**
   * <p>A map of tags to apply to the assessment when you create it. Each tag is a key-value
   *             pair. You can specify 1–200 tags.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface StartAssessmentResponse {
  /**
   * <p>The unique ID of the assessment that was started.</p>
   * @public
   */
  AssessmentId?: string | undefined;
}

/**
 * <p>An object that contains the <code>ChangeType</code>, <code>Details</code>, and
 *                 <code>Entity</code>.</p>
 * @public
 */
export interface Change {
  /**
   * <p>Change types are single string values that describe your intention for the change.
   *             Each change type is unique for each <code>EntityType</code> provided in the change's
   *             scope. For more information about change types available for single-AMI products, see
   *                 <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/ami-products.html#working-with-single-AMI-products">Working with single-AMI products</a>. Also, for more information about change
   *             types available for container-based products, see <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/container-products.html#working-with-container-products">Working with container products</a>.</p>
   * @public
   */
  ChangeType: string | undefined;

  /**
   * <p>The entity to be changed.</p>
   * @public
   */
  Entity: Entity | undefined;

  /**
   * <p>The tags associated with the change.</p>
   * @public
   */
  EntityTags?: Tag[] | undefined;

  /**
   * <p>This object contains details specific to the change type of the requested change. For
   *             more information about change types available for single-AMI products, see <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/ami-products.html#working-with-single-AMI-products">Working with single-AMI products</a>. Also, for more information about change
   *             types available for container-based products, see <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/container-products.html#working-with-container-products">Working with container products</a>.</p>
   * @public
   */
  Details?: string | undefined;

  /**
   * <p>Alternative field that accepts a JSON value instead of a string for
   *                 <code>ChangeType</code> details. You can use either <code>Details</code> or
   *                 <code>DetailsDocument</code>, but not both.</p>
   *          <p>To download the "DetailsDocument" shapes, see the <a href="https://github.com/awslabs/aws-marketplace-catalog-api-shapes-for-python">Python</a>
   *             and <a href="https://github.com/awslabs/aws-marketplace-catalog-api-shapes-for-java/tree/main">Java</a> shapes on GitHub.</p>
   * @public
   */
  DetailsDocument?: __DocumentType | undefined;

  /**
   * <p>Optional name for the change.</p>
   * @public
   */
  ChangeName?: string | undefined;
}

/**
 * @public
 */
export interface StartChangeSetRequest {
  /**
   * <p>The catalog related to the request. Fixed value: <code>AWSMarketplace</code>
   *          </p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>Array of <code>change</code> object.</p>
   * @public
   */
  ChangeSet: Change[] | undefined;

  /**
   * <p>Optional case sensitive string of up to 100 ASCII characters. The change set name can
   *             be used to filter the list of change sets. </p>
   * @public
   */
  ChangeSetName?: string | undefined;

  /**
   * <p>A unique token to identify the request to ensure idempotency.</p>
   * @public
   */
  ClientRequestToken?: string | undefined;

  /**
   * <p>A list of objects specifying each key name and value for the
   *                 <code>ChangeSetTags</code> property.</p>
   * @public
   */
  ChangeSetTags?: Tag[] | undefined;

  /**
   * <p>The intent related to the request. The default is <code>APPLY</code>.
   *             To test your request before applying changes to your entities, use <code>VALIDATE</code>.
   *             This feature is currently available for adding versions to single-AMI products. For more information, see
   *             <a href="https://docs.aws.amazon.com/marketplace-catalog/latest/api-reference/ami-products.html#ami-add-version">Add a new version</a>.</p>
   * @public
   */
  Intent?: Intent | undefined;
}

/**
 * @public
 */
export interface StartChangeSetResponse {
  /**
   * <p>Unique identifier generated for the request.</p>
   * @public
   */
  ChangeSetId?: string | undefined;

  /**
   * <p>The ARN associated to the unique identifier generated for the request.</p>
   * @public
   */
  ChangeSetArn?: string | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * <p>Required. The Amazon Resource Name (ARN) associated with the resource you want to
   *             tag.</p>
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * <p>Required. A list of objects specifying each key name and value. Number of objects
   *             allowed: 1-50.</p>
   * @public
   */
  Tags: Tag[] | undefined;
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
   * <p>Required. The Amazon Resource Name (ARN) associated with the resource you want to
   *             remove the tag from.</p>
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * <p>Required. A list of key names of tags to be removed. Number of strings allowed:
   *             0-256.</p>
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceResponse {}
