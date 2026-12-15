// smithy-typescript generated code
import type {
  ApiAuthorizationType,
  ApiEndpointSchemaType,
  ApiEndpointType,
  ApiIntegrationProtocolType,
  ApiPaymentProtocol,
  ApiQuickLaunchStatus,
  ApiType,
  BatchGetErrorCode,
  BillingPeriodType,
  CaseStudyResourceType,
  DeployedOnAwsStatus,
  DimensionLabelType,
  FulfillmentOptionType,
  LegalDocumentType,
  ListingAttributeType,
  ListingBadgeType,
  PaymentProtocolType,
  PriceProtection,
  PricingModelType,
  PricingUnitType,
  PurchaseIndicatorType,
  PurchaseOptionBadgeType,
  PurchaseOptionFilterType,
  PurchaseOptionType,
  RateCardConstraintType,
  ResourceContentType,
  ResourceType,
  ReviewSourceId,
  SaasQuickLaunchStatus,
  SearchFacetType,
  SearchFilterType,
  SearchListingsSortBy,
  SearchListingsSortOrder,
  SelectorType,
  SellerComplianceDocumentType,
  SellerEngagementContentType,
  SellerEngagementType,
  SpecializationType,
  TermType,
  TrustCenterControlDomain,
  TrustCenterDocumentAccessType,
  TrustCenterProvider,
  VariablePaymentRequestApprovalStrategy,
} from "./enums";

/**
 * Contains supported Amazon EBS volume information for an AMI fulfillment option.
 *
 * @public
 */
export interface AmazonMachineImageEbsVolume {
  /**
   * The supported Amazon EBS volume types.
   *
   * @public
   */
  volumeTypes: string[] | undefined;

  /**
   * The total number of provisioned input/output operations per second (IOPS) that the volume supports.
   *
   * @public
   */
  iops?: number | undefined;
}

/**
 * Describes an operating system that an AMI fulfillment option supports.
 *
 * @public
 */
export interface AmazonMachineImageOperatingSystem {
  /**
   * The operating system family, such as Linux or Windows.
   *
   * @public
   */
  operatingSystemFamilyName: string | undefined;

  /**
   * The specific operating system name, such as Amazon Linux 2 or Windows Server 2022.
   *
   * @public
   */
  operatingSystemName: string | undefined;

  /**
   * The version of the operating system.
   *
   * @public
   */
  operatingSystemVersion?: string | undefined;
}

/**
 * Contains a recommended security group configuration for an AMI fulfillment option.
 *
 * @public
 */
export interface AmazonMachineImageSecurityGroup {
  /**
   * The IP protocol name, such as `tcp`.
   *
   * @public
   */
  protocol: string | undefined;

  /**
   * The start of the port range.
   *
   * @public
   */
  fromPort: number | undefined;

  /**
   * The end of the port range.
   *
   * @public
   */
  toPort: number | undefined;

  /**
   * The IP address ranges in Classless Inter-Domain Routing (CIDR) format.
   *
   * @public
   */
  cidrIpAddresses: string[] | undefined;
}

/**
 * The recommended instance types for running an AMI fulfillment option.
 *
 * @public
 */
export interface AmazonMachineImageRecommendation {
  /**
   * The recommended Amazon Elastic Compute Cloud (Amazon EC2) instance type for this AMI.
   *
   * @public
   */
  instanceType: string | undefined;

  /**
   * The recommended security group configurations for this AMI.
   *
   * @public
   */
  securityGroups?: AmazonMachineImageSecurityGroup[] | undefined;
}

/**
 * Describes an Amazon Machine Image (AMI) fulfillment option, including version details, supported operating systems, and recommended
 * instance types.
 *
 * @public
 */
export interface AmazonMachineImageFulfillmentOption {
  /**
   * The unique identifier of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionId: string | undefined;

  /**
   * The display name of the fulfillment option version.
   *
   * @public
   */
  fulfillmentOptionName: string | undefined;

  /**
   * The version identifier of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionVersion?: string | undefined;

  /**
   * The category of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionType: FulfillmentOptionType | undefined;

  /**
   * A human-readable name for the fulfillment option type.
   *
   * @public
   */
  fulfillmentOptionDisplayName: string | undefined;

  /**
   * The operating systems supported by this AMI.
   *
   * @public
   */
  operatingSystems: AmazonMachineImageOperatingSystem[] | undefined;

  /**
   * The recommended instance types for running this AMI.
   *
   * @public
   */
  recommendation?: AmazonMachineImageRecommendation | undefined;

  /**
   * Release notes that describe the changes in this version of the fulfillment option.
   *
   * @public
   */
  releaseNotes?: string | undefined;

  /**
   * Instructions on how to deploy and use this fulfillment option.
   *
   * @public
   */
  usageInstructions?: string | undefined;

  /**
   * The date and time when the AMI became available for fulfillment.
   *
   * @public
   */
  availableFromTime?: Date | undefined;

  /**
   * The URL pattern for accessing the product when an instance is running.
   *
   * @public
   */
  accessUrlTemplate?: string | undefined;

  /**
   * The architecture of the AMI, such as `x86_64`.
   *
   * @public
   */
  architecture: string | undefined;

  /**
   * The alias of the AMI associated with this fulfillment option.
   *
   * @public
   */
  amiAlias?: string | undefined;

  /**
   * The supported Amazon Elastic Block Store (Amazon EBS) volume configuration for the AMI.
   *
   * @public
   */
  ebsVolume?: AmazonMachineImageEbsVolume | undefined;

  /**
   * A short description of the fulfillment option.
   *
   * @public
   */
  shortDescription?: string | undefined;
}

/**
 * Describes a JSON Web Key Set (JWKS) that the seller hosts to publish the public key for its signed payment quotes.
 *
 * @public
 */
export interface ApiJwksKeySource {
  /**
   * The HTTPS URL of the seller's JSON Web Key Set.
   *
   * @public
   */
  jwksUri: string | undefined;
}

/**
 * Describes an AWS KMS key in the seller's AWS account that signs the seller's payment quotes.
 *
 * @public
 */
export interface ApiKmsKeySource {
  /**
   * The ARN of the AWS KMS alias that identifies the seller's signing key.
   *
   * @public
   */
  aliasArn: string | undefined;

  /**
   * The ARN of the IAM role in the seller's AWS account.
   *
   * @public
   */
  roleArn: string | undefined;
}

/**
 * Identifies the seller's public key that verifies the seller's signed payment quotes.
 *
 * @public
 */
export type ApiPublicKeySource =
  | ApiPublicKeySource.JwksKeySourceMember
  | ApiPublicKeySource.KmsKeySourceMember
  | ApiPublicKeySource.$UnknownMember;

/**
 * @public
 */
export namespace ApiPublicKeySource {
  /**
   * The public key is published in a JSON Web Key Set (JWKS) that the seller hosts.
   *
   * @public
   */
  export interface JwksKeySourceMember {
    jwksKeySource: ApiJwksKeySource;
    kmsKeySource?: never;
    $unknown?: never;
  }

  /**
   * The key pair is held in AWS Key Management Service (AWS KMS) in the seller's AWS account.
   *
   * @public
   */
  export interface KmsKeySourceMember {
    jwksKeySource?: never;
    kmsKeySource: ApiKmsKeySource;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    jwksKeySource?: never;
    kmsKeySource?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    jwksKeySource: (value: ApiJwksKeySource) => T;
    kmsKeySource: (value: ApiKmsKeySource) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Describes how your agent interacts with the endpoints of this fulfillment option.
 *
 * @public
 */
export interface ApiAgenticCommerceConfiguration {
  /**
   * The payment protocols that the endpoints of this fulfillment option accept.
   *
   * @public
   */
  paymentProtocols: ApiPaymentProtocol[] | undefined;

  /**
   * The public key that verifies the seller's signed payment quotes.
   *
   * @public
   */
  publicKeySource: ApiPublicKeySource | undefined;
}

/**
 * Describes how you register with the seller to access the endpoints of an API fulfillment option.
 *
 * @public
 */
export interface ApiRegistrationWithSellerConfiguration {
  /**
   * The URL of the seller's software registration landing page.
   *
   * @public
   */
  fulfillmentUrl: string | undefined;
}

/**
 * Describes one way that you can access the endpoints of an API fulfillment option: by registering with the seller, or by paying per
 * request.
 *
 * @public
 */
export type ApiAccessConfiguration =
  | ApiAccessConfiguration.AgenticCommerceMember
  | ApiAccessConfiguration.RegistrationWithSellerMember
  | ApiAccessConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace ApiAccessConfiguration {
  /**
   * You register with the seller and call the endpoints with credentials that the seller issues.
   *
   * @public
   */
  export interface RegistrationWithSellerMember {
    registrationWithSeller: ApiRegistrationWithSellerConfiguration;
    agenticCommerce?: never;
    $unknown?: never;
  }

  /**
   * Your agent pays for each request through a supported payment protocol. You don't register with the seller or use credentials that the
   * seller issues.
   *
   * @public
   */
  export interface AgenticCommerceMember {
    registrationWithSeller?: never;
    agenticCommerce: ApiAgenticCommerceConfiguration;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    registrationWithSeller?: never;
    agenticCommerce?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    registrationWithSeller: (value: ApiRegistrationWithSellerConfiguration) => T;
    agenticCommerce: (value: ApiAgenticCommerceConfiguration) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * A parameter that defines a placeholder variable in a dynamic endpoint URL.
 *
 * @public
 */
export interface ApiEndpointUrlParameter {
  /**
   * The name of the parameter. Must match a placeholder in the endpoint URL.
   *
   * @public
   */
  name: string | undefined;

  /**
   * A human-readable description of the parameter.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The default value for the parameter if you do not provide one.
   *
   * @public
   */
  defaultValue?: string | undefined;
}

/**
 * An integration protocol supported by an endpoint.
 *
 * @public
 */
export interface ApiIntegrationProtocol {
  /**
   * The protocol type.
   *
   * @public
   */
  integrationProtocolType: ApiIntegrationProtocolType | undefined;

  /**
   * The instructions for using this protocol with the endpoint.
   *
   * @public
   */
  usageInstructions: string | undefined;
}

/**
 * Contains information about a schema, such as its type and URL, that describes the shape of data exchanged with an endpoint.
 *
 * @public
 */
export interface ApiEndpointSchema {
  /**
   * The schema type.
   *
   * @public
   */
  endpointSchemaType: ApiEndpointSchemaType | undefined;

  /**
   * The URL of the schema.
   *
   * @public
   */
  schemaUrl: string | undefined;
}

/**
 * Contains information about an endpoint through which you access an API fulfillment option, including its URL, authorization types,
 * integration protocols, and schemas.
 *
 * @public
 */
export interface ApiEndpoint {
  /**
   * The name of this endpoint.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * The behavior of this endpoint, which determines whether the URL is static or contains placeholder variables.
   *
   * @public
   */
  endpointType?: ApiEndpointType | undefined;

  /**
   * The URL of this endpoint. It can include Request for Comments (RFC) 6570 Level 1 placeholders when `endpointType` is `DYNAMIC`.
   *
   * @public
   */
  endpointUrl?: string | undefined;

  /**
   * A description of this endpoint.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The authorization types supported by this endpoint.
   *
   * @public
   */
  authorizationTypes?: ApiAuthorizationType[] | undefined;

  /**
   * The integration protocols supported by this endpoint.
   *
   * @public
   */
  integrationProtocols?: ApiIntegrationProtocol[] | undefined;

  /**
   * The schemas describing this endpoint.
   *
   * @public
   */
  schemas?: ApiEndpointSchema[] | undefined;

  /**
   * The parameters that define placeholder variables in a dynamic endpoint URL. Required when `endpointType` is `DYNAMIC`.
   *
   * @public
   */
  endpointUrlParameters?: ApiEndpointUrlParameter[] | undefined;

  /**
   * A seller-provided, free-form description of the estimated cost of a request to this endpoint.
   *
   * @public
   */
  estimatedCostDescription?: string | undefined;
}

/**
 * Describes an AWS service supported by a fulfillment option.
 *
 * @public
 */
export interface AwsSupportedService {
  /**
   * The machine-readable identifier of the supported service.
   *
   * @public
   */
  supportedServiceType: string | undefined;

  /**
   * The human-readable name of the supported service.
   *
   * @public
   */
  displayName: string | undefined;

  /**
   * A description of the supported service.
   *
   * @public
   */
  description: string | undefined;
}

/**
 * Describes an API-based fulfillment option, where you access the product through an API integration.
 *
 * @public
 */
export interface ApiFulfillmentOption {
  /**
   * The unique identifier of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionId: string | undefined;

  /**
   * The category of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionType: FulfillmentOptionType | undefined;

  /**
   * A human-readable name for the fulfillment option type.
   *
   * @public
   */
  fulfillmentOptionDisplayName: string | undefined;

  /**
   * Instructions on how to integrate with and use this API.
   *
   * @public
   */
  usageInstructions?: string | undefined;

  /**
   * The AWS services supported by this API integration.
   *
   * @public
   */
  awsSupportedServices: AwsSupportedService[] | undefined;

  /**
   * The date and time when the fulfillment option became available.
   *
   * @public
   */
  availableFromTime?: Date | undefined;

  /**
   * The type of API, such as an agent, an MCP server, or a knowledge base.
   *
   * @public
   */
  apiType?: ApiType | undefined;

  /**
   * Specifies whether the fulfillment option supports Quick Launch.
   *
   * @public
   */
  quickLaunch?: ApiQuickLaunchStatus | undefined;

  /**
   * The endpoints for this API fulfillment option.
   *
   * @public
   */
  endpoints: ApiEndpoint[] | undefined;

  /**
   * The ways that you can access this fulfillment option.
   *
   * @public
   */
  accessModels: ApiAccessConfiguration[] | undefined;
}

/**
 * A request to retrieve one offer. It takes the same fields as the `GetOffer` input.
 *
 * @public
 */
export interface BatchGetOfferRequestEntry {
  /**
   * The preferred locale for response content, as a Best Current Practice 47 (BCP 47) language tag or a comma-separated priority list of
   * language tags. See `Locale` for supported values, constraints, fallback behavior, and the default locale. If you omit this field, the
   * service returns content in the default locale.
   *
   * @public
   */
  locale?: string | undefined;

  /**
   * The unique identifier of the offer to retrieve.
   *
   * @public
   */
  offerId: string | undefined;
}

/**
 * @public
 */
export interface BatchGetOfferInput {
  /**
   * The offers to retrieve. Each entry contains an offer ID and its own locale. Offer IDs must be unique within a request.
   *
   * @public
   */
  requests: BatchGetOfferRequestEntry[] | undefined;
}

/**
 * A failure for one ID requested in a batch operation. Match each error to its request entry by `identifier`, not by position in the
 * list.
 *
 * @public
 */
export interface BatchGetError {
  /**
   * The ID from the request entry that failed.
   *
   * @public
   */
  identifier: string | undefined;

  /**
   * The category of the failure.
   *
   * @public
   */
  code: BatchGetErrorCode | undefined;

  /**
   * A human-readable description of the failure.
   *
   * @public
   */
  message: string | undefined;
}

/**
 * Information about a seller, including the profile identifier and display name.
 *
 * @public
 */
export interface SellerInformation {
  /**
   * The unique identifier of the seller profile.
   *
   * @public
   */
  sellerProfileId: string | undefined;

  /**
   * The human-readable name of the seller.
   *
   * @public
   */
  displayName: string | undefined;
}

/**
 * Summary information about an offer set, including the identifier and seller of record.
 *
 * @public
 */
export interface OfferSetInformation {
  /**
   * The unique identifier of the offer set.
   *
   * @public
   */
  offerSetId: string | undefined;

  /**
   * The entity responsible for selling the products under this offer set.
   *
   * @public
   */
  sellerOfRecord: SellerInformation | undefined;
}

/**
 * Summary information about a product, including the identifier, name, and manufacturer.
 *
 * @public
 */
export interface ProductInformation {
  /**
   * The unique identifier of the product.
   *
   * @public
   */
  productId: string | undefined;

  /**
   * The human-readable display name of the product.
   *
   * @public
   */
  productName: string | undefined;

  /**
   * The entity who manufactured the product.
   *
   * @public
   */
  manufacturer: SellerInformation | undefined;
}

/**
 * A product and optional offer set associated with an offer.
 *
 * @public
 */
export interface OfferAssociatedEntity {
  /**
   * Information about the product associated with the offer.
   *
   * @public
   */
  product: ProductInformation | undefined;

  /**
   * Information about the offer set, if the offer is part of a bundled offer set.
   *
   * @public
   */
  offerSet?: OfferSetInformation | undefined;
}

/**
 * A badge indicating a special attribute of a purchase option, such as private pricing or future-dated.
 *
 * @public
 */
export interface PurchaseOptionBadge {
  /**
   * The human-readable name of the badge.
   *
   * @public
   */
  displayName: string | undefined;

  /**
   * The machine-readable type of the badge. See `PurchaseOptionBadgeType` for the values.
   *
   * @public
   */
  badgeType: PurchaseOptionBadgeType | undefined;
}

/**
 * A pricing model that determines how you are charged for a listing, such as usage-based, contract, Bring Your Own License (BYOL), or
 * free.
 *
 * @public
 */
export interface PricingModel {
  /**
   * The machine-readable type of the pricing model. See `PricingModelType` for the values.
   *
   * @public
   */
  pricingModelType: PricingModelType | undefined;

  /**
   * The human-readable name of the pricing model.
   *
   * @public
   */
  displayName: string | undefined;
}

/**
 * A tax or regulatory compliance document that the seller provides.
 *
 * @public
 */
export interface SellerComplianceDocument {
  /**
   * The format of the document value.
   *
   * @public
   */
  contentType: ResourceContentType | undefined;

  /**
   * The document value.
   *
   * @public
   */
  value: string | undefined;

  /**
   * The document name.
   *
   * @public
   */
  displayName?: string | undefined;

  /**
   * The type of compliance document.
   *
   * @public
   */
  documentType: SellerComplianceDocumentType | undefined;
}

/**
 * Information about an offer. It has the same fields as the `GetOffer` output.
 *
 * @public
 */
export interface GetOfferResult {
  /**
   * The locale of the returned content. This value indicates whether the response contains content in the requested locale or fell back to
   * the default locale. See `Locale` for details.
   *
   * @public
   */
  locale?: string | undefined;

  /**
   * The unique identifier of the offer.
   *
   * @public
   */
  offerId: string | undefined;

  /**
   * The name of the catalog that the offer belongs to.
   *
   * @public
   */
  catalog: string | undefined;

  /**
   * The display name of the offer. The seller provides this free-form text.
   *
   * @public
   */
  offerName?: string | undefined;

  /**
   * The date and time until which you can procure the offer. This value is null for offers that never expire.
   *
   * @public
   */
  expirationTime?: Date | undefined;

  /**
   * The date and time when the offer became available to you.
   *
   * @public
   */
  availableFromTime?: Date | undefined;

  /**
   * The entity responsible for selling the product under this offer.
   *
   * @public
   */
  sellerOfRecord: SellerInformation | undefined;

  /**
   * The products and offer sets associated with this offer.
   *
   * @public
   */
  associatedEntities: OfferAssociatedEntity[] | undefined;

  /**
   * An encoded string that you pass when you accept the terms and create an agreement.
   *
   * @public
   */
  agreementProposalId: string | undefined;

  /**
   * The identifier of the existing agreement that this offer would replace.
   *
   * @public
   */
  replacementAgreementId?: string | undefined;

  /**
   * The identifier of the existing agreement that this offer would amend.
   *
   * @public
   */
  amendmentAgreementId?: string | undefined;

  /**
   * The pricing model that determines how you are charged, such as usage-based, contract, Bring Your Own License (BYOL), or free.
   *
   * @public
   */
  pricingModel: PricingModel | undefined;

  /**
   * Badges indicating special attributes of the offer, such as private pricing, future-dated, or replacement offer.
   *
   * @public
   */
  badges: PurchaseOptionBadge[] | undefined;

  /**
   * Compliance documents provided by the seller.
   *
   * @public
   */
  sellerComplianceDocuments?: Record<string, SellerComplianceDocument[]> | undefined;
}

/**
 * @public
 */
export interface BatchGetOfferOutput {
  /**
   * The offers that were found. Each item matches the `GetOffer` output for that offer and includes its own locale.
   *
   * @public
   */
  offers: GetOfferResult[] | undefined;

  /**
   * Failures for individual offer IDs. The list is empty when every requested offer was returned. Each requested offer ID appears either in
   * `offers` or in `errors`, never both.
   *
   * @public
   */
  errors: BatchGetError[] | undefined;
}

/**
 * A request to retrieve one product. It takes the same fields as the `GetProduct` input.
 *
 * @public
 */
export interface BatchGetProductRequestEntry {
  /**
   * The preferred locale for response content, as a Best Current Practice 47 (BCP 47) language tag or a comma-separated priority list of
   * language tags. See `Locale` for supported values, constraints, fallback behavior, and the default locale. If you omit this field, the
   * service returns content in the default locale.
   *
   * @public
   */
  locale?: string | undefined;

  /**
   * The unique identifier of the product to retrieve.
   *
   * @public
   */
  productId: string | undefined;
}

/**
 * @public
 */
export interface BatchGetProductInput {
  /**
   * The products to retrieve. Each entry contains a product ID and its own locale. Product IDs must be unique within a request.
   *
   * @public
   */
  requests: BatchGetProductRequestEntry[] | undefined;
}

/**
 * A category that classifies a listing or product into a logical group.
 *
 * @public
 */
export interface Category {
  /**
   * The machine-readable identifier of the category.
   *
   * @public
   */
  categoryId: string | undefined;

  /**
   * The human-readable name of the category.
   *
   * @public
   */
  displayName: string | undefined;
}

/**
 * A summary of a fulfillment option available for deploying or accessing a listing or product.
 *
 * @public
 */
export interface FulfillmentOptionSummary {
  /**
   * The machine-readable type of the fulfillment option, such as `SAAS` or `AMAZON_MACHINE_IMAGE`.
   *
   * @public
   */
  fulfillmentOptionType: FulfillmentOptionType | undefined;

  /**
   * The human-readable name of the fulfillment option type.
   *
   * @public
   */
  displayName: string | undefined;
}

/**
 * An embedded promotional image for a product.
 *
 * @public
 */
export interface PromotionalEmbeddedImage {
  /**
   * The title displayed when hovering over the image.
   *
   * @public
   */
  title: string | undefined;

  /**
   * The URL of the image file.
   *
   * @public
   */
  url: string | undefined;

  /**
   * An optional description of the image.
   *
   * @public
   */
  description?: string | undefined;
}

/**
 * An embedded promotional video for a product.
 *
 * @public
 */
export interface PromotionalEmbeddedVideo {
  /**
   * The title displayed when hovering over the video.
   *
   * @public
   */
  title: string | undefined;

  /**
   * The URL of the video file.
   *
   * @public
   */
  url: string | undefined;

  /**
   * The URL of the high-resolution preview image for the video.
   *
   * @public
   */
  preview: string | undefined;

  /**
   * The URL of the thumbnail image for the video.
   *
   * @public
   */
  thumbnail: string | undefined;

  /**
   * An optional description of the video.
   *
   * @public
   */
  description?: string | undefined;
}

/**
 * Embedded promotional media for a product, such as images or videos. Each element contains exactly one media type.
 *
 * @public
 */
export type PromotionalMedia =
  | PromotionalMedia.EmbeddedImageMember
  | PromotionalMedia.EmbeddedVideoMember
  | PromotionalMedia.$UnknownMember;

/**
 * @public
 */
export namespace PromotionalMedia {
  /**
   * An embedded promotional image for a product.
   *
   * @public
   */
  export interface EmbeddedImageMember {
    embeddedImage: PromotionalEmbeddedImage;
    embeddedVideo?: never;
    $unknown?: never;
  }

  /**
   * An embedded promotional video for a product.
   *
   * @public
   */
  export interface EmbeddedVideoMember {
    embeddedImage?: never;
    embeddedVideo: PromotionalEmbeddedVideo;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    embeddedImage?: never;
    embeddedVideo?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    embeddedImage: (value: PromotionalEmbeddedImage) => T;
    embeddedVideo: (value: PromotionalEmbeddedVideo) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * An indicator describing a purchase characteristic, such as availability for use without a subscription.
 *
 * @public
 */
export interface PurchaseIndicator {
  /**
   * The type of purchase indicator.
   *
   * @public
   */
  indicatorType: PurchaseIndicatorType | undefined;
}

/**
 * A resource that provides supplementary information about a product, such as documentation links, support contacts, or usage
 * instructions.
 *
 * @public
 */
export interface Resource {
  /**
   * The category of the resource, such as manufacturer support or usage instructions. This field has one of the following values:
   *
   * - **MANUFACTURER_INSTRUCTIONS**
   *
   *   Usage instructions from the seller.
   *
   * - **MANUFACTURER_SUPPORT**
   *
   *   Support information from the seller.
   *
   * @public
   */
  resourceType: ResourceType | undefined;

  /**
   * The format of the resource content, such as a URL, email address, or text. This field has one of the following values:
   *
   * - **EMAIL**
   *
   *   An email address.
   *
   * - **LINK**
   *
   *   A URL.
   *
   * - **OTHER**
   *
   *   Text in another format.
   *
   * - **PHONE_NUMBER**
   *
   *   A phone number.
   *
   * @public
   */
  contentType: ResourceContentType | undefined;

  /**
   * The resource content. Interpretation depends on the content type.
   *
   * @public
   */
  value: string | undefined;

  /**
   * An optional human-readable label for the resource.
   *
   * @public
   */
  displayName?: string | undefined;
}

/**
 * A way you can engage with the seller of a product, such as requesting a private offer or a demo.
 *
 * @public
 */
export interface SellerEngagement {
  /**
   * The type of engagement. This field has one of the following values:
   *
   * - **BUY_NOW**
   *
   *   The product is available for immediate purchase.
   *
   * - **EXPRESS_PRIVATE_OFFER**
   *
   *   You can request an express private offer and accept it immediately.
   *
   * - **REQUEST_FOR_DEMO**
   *
   *   You can request a demo from the seller.
   *
   * - **REQUEST_FOR_PRIVATE_OFFER**
   *
   *   You can request a private offer from the seller.
   *
   * - **TRY_FOR_FREE**
   *
   *   The product offers a free trial.
   *
   * @public
   */
  engagementType: SellerEngagementType | undefined;

  /**
   * The format of the engagement value, such as a URL.
   *
   * @public
   */
  contentType: SellerEngagementContentType | undefined;

  /**
   * The engagement value, such as a URL to the engagement form.
   *
   * @public
   */
  value: string | undefined;
}

/**
 * Information about a product. It has the same fields as the `GetProduct` output.
 *
 * @public
 */
export interface GetProductResult {
  /**
   * The locale of the returned content. This value indicates whether the response contains content in the requested locale or fell back to
   * the default locale. See `Locale` for details.
   *
   * @public
   */
  locale?: string | undefined;

  /**
   * The unique identifier of the product.
   *
   * @public
   */
  productId: string | undefined;

  /**
   * The name of the catalog that the product belongs to.
   *
   * @public
   */
  catalog: string | undefined;

  /**
   * The human-readable display name of the product.
   *
   * @public
   */
  productName: string | undefined;

  /**
   * The entity who manufactured the product.
   *
   * @public
   */
  manufacturer: SellerInformation | undefined;

  /**
   * Specifies whether the product is deployed on AWS infrastructure.
   *
   * @public
   */
  deployedOnAws: DeployedOnAwsStatus | undefined;

  /**
   * A 1–3 sentence summary describing the key aspects of the product.
   *
   * @public
   */
  shortDescription: string | undefined;

  /**
   * A detailed description of what the product does, in paragraph format.
   *
   * @public
   */
  longDescription: string | undefined;

  /**
   * The URL of the logo thumbnail image for the product.
   *
   * @public
   */
  logoThumbnailUrl: string | undefined;

  /**
   * A summary of fulfillment options available for deploying or accessing the product, such as Amazon Machine Image (AMI), Software as a
   * Service (SaaS), or Container.
   *
   * @public
   */
  fulfillmentOptionSummaries: FulfillmentOptionSummary[] | undefined;

  /**
   * The categories that classify this product into logical groups.
   *
   * @public
   */
  categories: Category[] | undefined;

  /**
   * A list of key features that the product offers to customers.
   *
   * @public
   */
  highlights: string[] | undefined;

  /**
   * Embedded promotional media provided by the creator of the product, such as images and videos.
   *
   * @public
   */
  promotionalMedia: PromotionalMedia[] | undefined;

  /**
   * Resources that provide further information about using the product or requesting support, such as documentation links, support
   * contacts, and usage instructions.
   *
   * @public
   */
  resources: Resource[] | undefined;

  /**
   * The engagement options available to you, such as buying now, requesting a private offer, or requesting a demo.
   *
   * @public
   */
  sellerEngagements: SellerEngagement[] | undefined;

  /**
   * The default listing identifier associated with the product.
   *
   * @public
   */
  listingId: string | undefined;

  /**
   * Indicators describing purchase characteristics of this product, such as whether you can subscribe to it or use it without a
   * subscription. The list is empty when no special purchase conditions apply.
   *
   * @public
   */
  purchaseIndicators: PurchaseIndicator[] | undefined;
}

/**
 * @public
 */
export interface BatchGetProductOutput {
  /**
   * The products that were found. Each item matches the `GetProduct` output for that product and includes its own locale.
   *
   * @public
   */
  products: GetProductResult[] | undefined;

  /**
   * Failures for individual product IDs. The list is empty when every requested product was returned. Each requested product ID appears
   * either in `products` or in `errors`, never both.
   *
   * @public
   */
  errors: BatchGetError[] | undefined;
}

/**
 * @public
 */
export interface GetListingInput {
  /**
   * The preferred locale for response content, as a Best Current Practice 47 (BCP 47) language tag or a comma-separated priority list of
   * language tags. See `Locale` for supported values, constraints, fallback behavior, and the default locale. If you omit this field, the
   * service returns content in the default locale.
   *
   * @public
   */
  locale?: string | undefined;

  /**
   * The unique identifier of the listing to retrieve.
   *
   * @public
   */
  listingId: string | undefined;
}

/**
 * Summary information about an offer, including the offer identifier, name, and seller of record.
 *
 * @public
 */
export interface OfferInformation {
  /**
   * The unique identifier of the offer.
   *
   * @public
   */
  offerId: string | undefined;

  /**
   * The display name of the offer.
   *
   * @public
   */
  offerName?: string | undefined;

  /**
   * The entity responsible for selling the product under this offer.
   *
   * @public
   */
  sellerOfRecord: SellerInformation | undefined;
}

/**
 * A product and offer associated with a listing.
 *
 * @public
 */
export interface ListingAssociatedEntity {
  /**
   * Information about the product associated with the listing.
   *
   * @public
   */
  product?: ProductInformation | undefined;

  /**
   * Information about the default offer associated with the listing.
   *
   * @public
   */
  offer?: OfferInformation | undefined;
}

/**
 * A badge indicating a special attribute of a listing, such as free tier eligibility or Quick Launch support.
 *
 * @public
 */
export interface ListingBadge {
  /**
   * The human-readable name of the badge.
   *
   * @public
   */
  displayName: string | undefined;

  /**
   * The machine-readable type of the badge. See `ListingBadgeType` for the values.
   *
   * @public
   */
  badgeType: ListingBadgeType | undefined;
}

/**
 * A pricing unit that defines the billing dimension for a listing, such as users, hosts, bandwidth, or data.
 *
 * @public
 */
export interface PricingUnit {
  /**
   * The machine-readable type of the pricing unit.
   *
   * @public
   */
  pricingUnitType: PricingUnitType | undefined;

  /**
   * The human-readable name of the pricing unit.
   *
   * @public
   */
  displayName: string | undefined;
}

/**
 * A review summary from a specific source, including the average rating and total review count.
 *
 * @public
 */
export interface ReviewSourceSummary {
  /**
   * The name of the review source. This field has one of the following values:
   *
   * - AWS Marketplace
   * - G2
   * - PeerSpot
   *
   * @public
   */
  sourceName: string | undefined;

  /**
   * The machine-readable identifier of the review source. This field has one of the following values:
   *
   * - **AWS_MARKETPLACE**
   *
   *   The reviews come from AWS Marketplace.
   *
   * - **G2**
   *
   *   The reviews come from G2.
   *
   * - **PEERSPOT**
   *
   *   The reviews come from PeerSpot.
   *
   * @public
   */
  sourceId: ReviewSourceId | undefined;

  /**
   * The URL where you can read the reviews at their source.
   *
   * @public
   */
  sourceUrl?: string | undefined;

  /**
   * The average rating across all reviews from this source.
   *
   * @public
   */
  averageRating: string | undefined;

  /**
   * The total number of reviews available from this source.
   *
   * @public
   */
  totalReviews: number | undefined;
}

/**
 * A summary of customer reviews available for a listing, aggregated by review source.
 *
 * @public
 */
export interface ReviewSummary {
  /**
   * Review summaries from different sources, such as AWS Marketplace, G2, and PeerSpot.
   *
   * @public
   */
  reviewSourceSummaries: ReviewSourceSummary[] | undefined;
}

/**
 * A use case describing a scenario where the product can be applied.
 *
 * @public
 */
export interface UseCase {
  /**
   * A description of the use case.
   *
   * @public
   */
  description: string | undefined;

  /**
   * The human-readable name of the use case.
   *
   * @public
   */
  displayName: string | undefined;

  /**
   * The machine-readable identifier of the use case.
   *
   * @public
   */
  value: string | undefined;
}

/**
 * An entry in the list of use cases for a listing.
 *
 * @public
 */
export interface UseCaseEntry {
  /**
   * The use case details.
   *
   * @public
   */
  useCase: UseCase | undefined;
}

/**
 * @public
 */
export interface GetListingOutput {
  /**
   * The locale of the returned content. This value indicates whether the response contains content in the requested locale or fell back to
   * the default locale. See `Locale` for details.
   *
   * @public
   */
  locale?: string | undefined;

  /**
   * The products and offers associated with this listing. Each entity contains product and offer information.
   *
   * @public
   */
  associatedEntities: ListingAssociatedEntity[] | undefined;

  /**
   * Badges indicating special attributes of the listing, such as free tier eligibility, free trial availability, or Quick Launch support.
   *
   * @public
   */
  badges: ListingBadge[] | undefined;

  /**
   * The name of the catalog that the listing belongs to.
   *
   * @public
   */
  catalog: string | undefined;

  /**
   * The categories that classify this listing into logical groups.
   *
   * @public
   */
  categories: Category[] | undefined;

  /**
   * A summary of fulfillment options available for deploying or accessing the listing, such as Amazon Machine Image (AMI), Software as a
   * Service (SaaS), or Container.
   *
   * @public
   */
  fulfillmentOptionSummaries: FulfillmentOptionSummary[] | undefined;

  /**
   * A list of key features that the listing offers to customers.
   *
   * @public
   */
  highlights: string[] | undefined;

  /**
   * Optional guidance explaining how to use data in this listing. Primarily defines how to integrate with a multi-product listing.
   *
   * @public
   */
  integrationGuide?: string | undefined;

  /**
   * The unique identifier of the listing.
   *
   * @public
   */
  listingId: string | undefined;

  /**
   * The human-readable display name of the listing.
   *
   * @public
   */
  listingName: string | undefined;

  /**
   * The URL of the logo thumbnail image for the listing.
   *
   * @public
   */
  logoThumbnailUrl: string | undefined;

  /**
   * A detailed description of what the listing offers, in paragraph format.
   *
   * @public
   */
  longDescription: string | undefined;

  /**
   * The pricing models for offers associated with this listing, such as usage-based, contract, Bring Your Own License (BYOL), or free.
   *
   * @public
   */
  pricingModels: PricingModel[] | undefined;

  /**
   * The pricing units that define the billing dimensions for offers associated with this listing, such as users, hosts, or data.
   *
   * @public
   */
  pricingUnits: PricingUnit[] | undefined;

  /**
   * Embedded promotional media provided by the creator of the product, such as images and videos.
   *
   * @public
   */
  promotionalMedia: PromotionalMedia[] | undefined;

  /**
   * The entity who created and published the listing.
   *
   * @public
   */
  publisher: SellerInformation | undefined;

  /**
   * Resources that provide further information about using the product or requesting support, such as documentation links, support
   * contacts, and usage instructions.
   *
   * @public
   */
  resources: Resource[] | undefined;

  /**
   * A summary of customer reviews available for the listing, including average rating and total review count by source.
   *
   * @public
   */
  reviewSummary?: ReviewSummary | undefined;

  /**
   * The engagement options available to you, such as buying now, requesting a private offer, or requesting a demo.
   *
   * @public
   */
  sellerEngagements: SellerEngagement[] | undefined;

  /**
   * A 1–3 sentence summary describing the key aspects of the listing.
   *
   * @public
   */
  shortDescription: string | undefined;

  /**
   * Use cases associated with the listing, describing scenarios where you can apply the product.
   *
   * @public
   */
  useCases: UseCaseEntry[] | undefined;

  /**
   * Indicators describing purchase characteristics of this listing, such as whether you can subscribe to it or use it without a
   * subscription. The list is empty when no special purchase conditions apply.
   *
   * @public
   */
  purchaseIndicators: PurchaseIndicator[] | undefined;
}

/**
 * @public
 */
export interface GetOfferInput {
  /**
   * The preferred locale for response content, as a Best Current Practice 47 (BCP 47) language tag or a comma-separated priority list of
   * language tags. See `Locale` for supported values, constraints, fallback behavior, and the default locale. If you omit this field, the
   * service returns content in the default locale.
   *
   * @public
   */
  locale?: string | undefined;

  /**
   * The unique identifier of the offer to retrieve.
   *
   * @public
   */
  offerId: string | undefined;
}

/**
 * @public
 */
export interface GetOfferOutput {
  /**
   * The locale of the returned content. This value indicates whether the response contains content in the requested locale or fell back to
   * the default locale. See `Locale` for details.
   *
   * @public
   */
  locale?: string | undefined;

  /**
   * The unique identifier of the offer.
   *
   * @public
   */
  offerId: string | undefined;

  /**
   * The name of the catalog that the offer belongs to.
   *
   * @public
   */
  catalog: string | undefined;

  /**
   * The display name of the offer. The seller provides this free-form text.
   *
   * @public
   */
  offerName?: string | undefined;

  /**
   * The date and time until which you can procure the offer. This value is null for offers that never expire.
   *
   * @public
   */
  expirationTime?: Date | undefined;

  /**
   * The date and time when the offer became available to you.
   *
   * @public
   */
  availableFromTime?: Date | undefined;

  /**
   * The entity responsible for selling the product under this offer.
   *
   * @public
   */
  sellerOfRecord: SellerInformation | undefined;

  /**
   * The products and offer sets associated with this offer.
   *
   * @public
   */
  associatedEntities: OfferAssociatedEntity[] | undefined;

  /**
   * An encoded string that you pass when you accept the terms and create an agreement.
   *
   * @public
   */
  agreementProposalId: string | undefined;

  /**
   * The identifier of the existing agreement that this offer would replace.
   *
   * @public
   */
  replacementAgreementId?: string | undefined;

  /**
   * The identifier of the existing agreement that this offer would amend.
   *
   * @public
   */
  amendmentAgreementId?: string | undefined;

  /**
   * The pricing model that determines how you are charged, such as usage-based, contract, Bring Your Own License (BYOL), or free.
   *
   * @public
   */
  pricingModel: PricingModel | undefined;

  /**
   * Badges indicating special attributes of the offer, such as private pricing, future-dated, or replacement offer.
   *
   * @public
   */
  badges: PurchaseOptionBadge[] | undefined;

  /**
   * Compliance documents provided by the seller.
   *
   * @public
   */
  sellerComplianceDocuments?: Record<string, SellerComplianceDocument[]> | undefined;
}

/**
 * @public
 */
export interface GetOfferSetInput {
  /**
   * The preferred locale for response content, as a Best Current Practice 47 (BCP 47) language tag or a comma-separated priority list of
   * language tags. See `Locale` for supported values, constraints, fallback behavior, and the default locale. If you omit this field, the
   * service returns content in the default locale.
   *
   * @public
   */
  locale?: string | undefined;

  /**
   * The unique identifier of the offer set to retrieve.
   *
   * @public
   */
  offerSetId: string | undefined;
}

/**
 * A product and offer associated with an offer set.
 *
 * @public
 */
export interface OfferSetAssociatedEntity {
  /**
   * Information about the product associated with the offer set.
   *
   * @public
   */
  product: ProductInformation | undefined;

  /**
   * Information about the offer associated with the offer set.
   *
   * @public
   */
  offer: OfferInformation | undefined;
}

/**
 * @public
 */
export interface GetOfferSetOutput {
  /**
   * The locale of the returned content. This value indicates whether the response contains content in the requested locale or fell back to
   * the default locale. See `Locale` for details.
   *
   * @public
   */
  locale?: string | undefined;

  /**
   * The unique identifier of the offer set.
   *
   * @public
   */
  offerSetId: string | undefined;

  /**
   * The name of the catalog that the offer set belongs to.
   *
   * @public
   */
  catalog: string | undefined;

  /**
   * The display name of the offer set.
   *
   * @public
   */
  offerSetName?: string | undefined;

  /**
   * The date and time when the offer set became available to you.
   *
   * @public
   */
  availableFromTime?: Date | undefined;

  /**
   * The date and time when the offer set expires and is no longer available for procurement.
   *
   * @public
   */
  expirationTime?: Date | undefined;

  /**
   * Detailed information about the offer set that helps you understand its purpose and contents.
   *
   * @public
   */
  buyerNotes?: string | undefined;

  /**
   * The entity responsible for selling the products under this offer set.
   *
   * @public
   */
  sellerOfRecord: SellerInformation | undefined;

  /**
   * Badges indicating special attributes of the offer set, such as private pricing or future-dated.
   *
   * @public
   */
  badges: PurchaseOptionBadge[] | undefined;

  /**
   * The products and offers included in this offer set.
   *
   * @public
   */
  associatedEntities: OfferSetAssociatedEntity[] | undefined;
}

/**
 * @public
 */
export interface GetOfferTermsInput {
  /**
   * The preferred locale for response content, as a Best Current Practice 47 (BCP 47) language tag or a comma-separated priority list of
   * language tags. See `Locale` for supported values, constraints, fallback behavior, and the default locale. If you omit this field, the
   * service returns content in the default locale.
   *
   * @public
   */
  locale?: string | undefined;

  /**
   * The unique identifier of the offer whose terms to retrieve.
   *
   * @public
   */
  offerId: string | undefined;

  /**
   * The maximum number of terms to return in each call. If you omit this field, the default is 10. Use `nextToken` to retrieve the next
   * page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * If the service returns `nextToken`, more results are available. The value of `nextToken` is a unique pagination token for each page.
   * Make the call again with the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token
   * expires after 24 hours. An expired pagination token returns a `ValidationException`.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Describes a Bring Your Own License (BYOL) pricing term. With this term, you use your existing license for the product.
 *
 * @public
 */
export interface ByolPricingTerm {
  /**
   * The unique identifier of the term.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The category of the term.
   *
   * @public
   */
  type: TermType | undefined;
}

/**
 * Describes a commitment term that provides the total pre-tax amount that the buyer commits to spend over the duration of the agreement.
 *
 * @public
 */
export interface CommitmentTerm {
  /**
   * The unique identifier of the term.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The category of the term.
   *
   * @public
   */
  type: TermType | undefined;

  /**
   * Defines the currency for the prices in this term.
   *
   * @public
   */
  currencyCode: string | undefined;

  /**
   * The total amount committed for the duration of the agreement, before tax, in the currency given by `currencyCode`.
   *
   * @public
   */
  totalAmount: string | undefined;
}

/**
 * Constraints that control how you can configure a rate card.
 *
 * @public
 */
export interface Constraints {
  /**
   * Specifies whether you can select multiple dimensions. This field has one of the following values:
   *
   * - **Allowed**
   *
   *   You can select more than one dimension.
   *
   * - **Disallowed**
   *
   *   You can select only one dimension.
   *
   * @public
   */
  multipleDimensionSelection: RateCardConstraintType | undefined;

  /**
   * Specifies whether you can configure quantities. This field has one of the following values:
   *
   * - **Allowed**
   *
   *   You can set the quantity of each dimension.
   *
   * - **Disallowed**
   *
   *   You cannot change the quantity.
   *
   * @public
   */
  quantityConfiguration: RateCardConstraintType | undefined;
}

/**
 * A label that groups or categorizes pricing dimensions, such as by region or SageMaker option.
 *
 * @public
 */
export interface DimensionLabel {
  /**
   * The type of the dimension label. This field has one of the following values:
   *
   * - **Region**
   *
   *   The label groups dimensions by AWS Region.
   *
   * - **SagemakerOption**
   *
   *   The label groups dimensions by Amazon SageMaker option.
   *
   * @public
   */
  labelType: DimensionLabelType | undefined;

  /**
   * The value used to group dimensions together.
   *
   * @public
   */
  labelValue: string | undefined;

  /**
   * The human-readable display name of the label.
   *
   * @public
   */
  displayName?: string | undefined;
}

/**
 * A price override for a pricing dimension in one AWS Region.
 *
 * @public
 */
export interface RegionalPrice {
  /**
   * The AWS Region the override applies to.
   *
   * @public
   */
  region: string | undefined;

  /**
   * The human-readable display name of the Region.
   *
   * @public
   */
  displayName: string | undefined;

  /**
   * The per-unit price for the dimension in this Region.
   *
   * @public
   */
  price: string | undefined;
}

/**
 * A per-unit rate within a rate card, defining the price for a specific dimension.
 *
 * @public
 */
export interface RateCardItem {
  /**
   * The machine-readable key identifying the dimension being priced.
   *
   * @public
   */
  dimensionKey: string | undefined;

  /**
   * The human-readable name of the dimension.
   *
   * @public
   */
  displayName: string | undefined;

  /**
   * A description of the dimension being priced.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * Labels that categorize this dimension, such as by region.
   *
   * @public
   */
  dimensionLabels?: DimensionLabel[] | undefined;

  /**
   * The unit of measurement for the dimension.
   *
   * @public
   */
  unit: string | undefined;

  /**
   * The price per unit for the dimension.
   *
   * @public
   */
  price: string | undefined;

  /**
   * The price overrides for the dimension in individual AWS Regions. When a Regional price is present for an AWS Region, it replaces the
   * default price.
   *
   * @public
   */
  regionalPrices: RegionalPrice[] | undefined;
}

/**
 * A selector used to choose a specific configuration within a configurable upfront rate card.
 *
 * @public
 */
export interface Selector {
  /**
   * The category of the selector, such as `Duration`.
   *
   * @public
   */
  type: SelectorType | undefined;

  /**
   * The value of the selector.
   *
   * @public
   */
  value: string | undefined;
}

/**
 * A rate card item within a configurable upfront pricing term, including a selector for choosing the configuration and per-unit rates.
 *
 * @public
 */
export interface ConfigurableUpfrontRateCardItem {
  /**
   * The selector criteria for this rate card, such as duration.
   *
   * @public
   */
  selector: Selector | undefined;

  /**
   * Constraints on how you can configure this rate card, such as whether you can select multiple dimensions.
   *
   * @public
   */
  constraints: Constraints | undefined;

  /**
   * The per-unit rates for this configuration.
   *
   * @public
   */
  rateCard: RateCardItem[] | undefined;
}

/**
 * Describes a configurable upfront pricing term with selectable rate cards. You choose from predefined pricing configurations.
 *
 * @public
 */
export interface ConfigurableUpfrontPricingTerm {
  /**
   * The unique identifier of the term.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The category of the term.
   *
   * @public
   */
  type: TermType | undefined;

  /**
   * Defines the currency for the prices in this term.
   *
   * @public
   */
  currencyCode: string | undefined;

  /**
   * The rate cards available for selection, each with a selector, constraints, and per-unit rates.
   *
   * @public
   */
  rateCards?: ConfigurableUpfrontRateCardItem[] | undefined;
}

/**
 * An entitlement that you receive as part of a pricing term.
 *
 * @public
 */
export interface GrantItem {
  /**
   * The machine-readable key identifying the entitlement dimension.
   *
   * @public
   */
  dimensionKey: string | undefined;

  /**
   * The human-readable name of the entitlement dimension.
   *
   * @public
   */
  displayName: string | undefined;

  /**
   * A description of the entitlement.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * Labels that categorize this entitlement, such as by region.
   *
   * @public
   */
  dimensionLabels?: DimensionLabel[] | undefined;

  /**
   * The unit of measurement for the entitlement.
   *
   * @public
   */
  unit: string | undefined;

  /**
   * The maximum quantity of the entitlement that you can receive.
   *
   * @public
   */
  maxQuantity?: number | undefined;
}

/**
 * Describes a fixed upfront pricing term with a pre-paid amount and granted entitlements.
 *
 * @public
 */
export interface FixedUpfrontPricingTerm {
  /**
   * The unique identifier of the term.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The category of the term.
   *
   * @public
   */
  type: TermType | undefined;

  /**
   * Defines the currency for the prices in this term.
   *
   * @public
   */
  currencyCode: string | undefined;

  /**
   * The duration of the fixed pricing term, in ISO 8601 format.
   *
   * @public
   */
  duration?: string | undefined;

  /**
   * The price charged upfront for this term.
   *
   * @public
   */
  price: string | undefined;

  /**
   * The entitlements that you receive as part of this term.
   *
   * @public
   */
  grants: GrantItem[] | undefined;
}

/**
 * Describes a free trial pricing term. With this term, you can try the product before you purchase it.
 *
 * @public
 */
export interface FreeTrialPricingTerm {
  /**
   * The unique identifier of the term.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The category of the term.
   *
   * @public
   */
  type: TermType | undefined;

  /**
   * The duration of the free trial period.
   *
   * @public
   */
  duration?: string | undefined;

  /**
   * The entitlements that you receive during the free trial.
   *
   * @public
   */
  grants: GrantItem[] | undefined;
}

/**
 * A legal document associated with a legal term, such as an End User License Agreement (EULA) or a data subscription agreement.
 *
 * @public
 */
export interface DocumentItem {
  /**
   * The category of the legal document, such as `StandardEula` or `CustomEula`.
   *
   * @public
   */
  type: LegalDocumentType | undefined;

  /**
   * The URL where the legal document can be accessed.
   *
   * @public
   */
  url: string | undefined;

  /**
   * The version of the standard contract, if applicable.
   *
   * @public
   */
  version?: string | undefined;
}

/**
 * Describes a legal term containing documents proposed to you, such as End User License Agreements (EULAs) and data subscription
 * agreements.
 *
 * @public
 */
export interface LegalTerm {
  /**
   * The unique identifier of the term.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The category of the term.
   *
   * @public
   */
  type: TermType | undefined;

  /**
   * The legal documents proposed to you as part of this term.
   *
   * @public
   */
  documents: DocumentItem[] | undefined;
}

/**
 * Describes a net payment term that sets how many days after the invoice date the payment is due.
 *
 * @public
 */
export interface NetPaymentTerm {
  /**
   * The unique identifier of the term.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The category of the term.
   *
   * @public
   */
  type: TermType | undefined;

  /**
   * The duration after invoice date by which payment is due.
   *
   * @public
   */
  paymentDuePeriod: string | undefined;
}

/**
 * A payment installment within a payment schedule term.
 *
 * @public
 */
export interface ScheduleItem {
  /**
   * The date when the payment is due.
   *
   * @public
   */
  chargeDate: Date | undefined;

  /**
   * The amount to be charged on the charge date.
   *
   * @public
   */
  chargeAmount: string | undefined;
}

/**
 * Describes a payment schedule term with installment payments at specified dates.
 *
 * @public
 */
export interface PaymentScheduleTerm {
  /**
   * The unique identifier of the term.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The category of the term.
   *
   * @public
   */
  type: TermType | undefined;

  /**
   * Defines the currency for the prices in this term.
   *
   * @public
   */
  currencyCode: string | undefined;

  /**
   * The payment schedule installments, each with a charge date and amount.
   *
   * @public
   */
  schedule: ScheduleItem[] | undefined;
}

/**
 * Describes a recurring payment term with fixed charges at regular billing intervals.
 *
 * @public
 */
export interface RecurringPaymentTerm {
  /**
   * The unique identifier of the term.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The category of the term.
   *
   * @public
   */
  type: TermType | undefined;

  /**
   * Defines the currency for the prices in this term.
   *
   * @public
   */
  currencyCode: string | undefined;

  /**
   * The billing period frequency, such as `Monthly`.
   *
   * @public
   */
  billingPeriod: BillingPeriodType | undefined;

  /**
   * The amount charged each billing period.
   *
   * @public
   */
  price: string | undefined;
}

/**
 * A single fixed price increase percentage applied at each renewal cycle.
 *
 * @public
 */
export interface FixedPercentage {
  /**
   * The percentage value applied at each renewal cycle.
   *
   * @public
   */
  percentageValue: string | undefined;
}

/**
 * A price increase percentage range with minimum, maximum, and default values.
 *
 * @public
 */
export interface PercentageRange {
  /**
   * The minimum percentage by which the price can increase at each renewal cycle.
   *
   * @public
   */
  minimumValue: string | undefined;

  /**
   * The maximum percentage by which the price can increase at each renewal cycle.
   *
   * @public
   */
  maximumValue: string | undefined;

  /**
   * The percentage increase applied by default when no other value is finalized before the adjustment deadline. Falls between
   * `minimumValue` and `maximumValue`.
   *
   * @public
   */
  defaultValue: string | undefined;
}

/**
 * The pricing adjustment that applies at each renewal cycle, expressed as either a fixed percentage or a percentage range. Exactly one of
 * the following members is present:
 *
 * - **fixedPercentage**
 *
 *   A single fixed percentage applied uniformly at every renewal cycle.
 *
 * - **percentageRange**
 *
 *   A percentage range with minimum, maximum, and default values that bound the price increase at each renewal cycle.
 *
 * @public
 */
export type PriceIncrease =
  | PriceIncrease.FixedPercentageMember
  | PriceIncrease.PercentageRangeMember
  | PriceIncrease.$UnknownMember;

/**
 * @public
 */
export namespace PriceIncrease {
  /**
   * A single fixed percentage applied uniformly at every renewal cycle.
   *
   * @public
   */
  export interface FixedPercentageMember {
    fixedPercentage: FixedPercentage;
    percentageRange?: never;
    $unknown?: never;
  }

  /**
   * A percentage band with minimum, maximum, and default values that bound the price increase at each renewal cycle.
   *
   * @public
   */
  export interface PercentageRangeMember {
    fixedPercentage?: never;
    percentageRange: PercentageRange;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    fixedPercentage?: never;
    percentageRange?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    fixedPercentage: (value: FixedPercentage) => T;
    percentageRange: (value: PercentageRange) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * A single installment entry in the renewal payment schedule.
 *
 * @public
 */
export interface PaymentScheduleEntry {
  /**
   * The relative offset from the renewal agreement start date when this installment is due, represented in ISO 8601 duration format (for
   * example, P1M or P30D).
   *
   * @public
   */
  chargeDateOffset: string | undefined;

  /**
   * The percentage of the increased Total Contract Value (TCV) to charge in this installment. All entries in a schedule sum to 100.00.
   *
   * @public
   */
  chargePercentage: string | undefined;

  /**
   * The optional calendar day of month on which the charge occurs. When absent, the charge day is derived from `chargeDateOffset`. For
   * months with fewer days than the specified day, the charge occurs on the last day of the month. For example, if `dayOfMonth` is 31, the
   * charge in April occurs on April 30.
   *
   * @public
   */
  dayOfMonth?: number | undefined;
}

/**
 * A template for the payment schedule term on the renewal offer.
 *
 * @public
 */
export interface PaymentScheduleTermTemplate {
  /**
   * An ordered list of installment entries for the renewal payment schedule.
   *
   * @public
   */
  schedule: PaymentScheduleEntry[] | undefined;
}

/**
 * A structural template defining how a specific term type is reshaped on each renewal cycle. Exactly one variant is present.
 *
 * @public
 */
export type TermTemplate =
  | TermTemplate.PaymentScheduleTermTemplateMember
  | TermTemplate.$UnknownMember;

/**
 * @public
 */
export namespace TermTemplate {
  /**
   * The installment schedule used to structure payments on the renewal offer.
   *
   * @public
   */
  export interface PaymentScheduleTermTemplateMember {
    paymentScheduleTermTemplate: PaymentScheduleTermTemplate;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    paymentScheduleTermTemplate?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    paymentScheduleTermTemplate: (value: PaymentScheduleTermTemplate) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Describes a renewal term that renews the agreement automatically.
 *
 * @public
 */
export interface RenewalTerm {
  /**
   * The unique identifier of the term.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The category of the term.
   *
   * @public
   */
  type: TermType | undefined;

  /**
   * The maximum number of renewals allowed on this offer. Absent means unlimited renewals.
   *
   * @public
   */
  maxRenewals?: number | undefined;

  /**
   * The duration before the agreement end date when the lockout window begins, in ISO 8601 format (for example, P30D). Absent means no
   * lockout.
   *
   * @public
   */
  lockoutPeriod?: string | undefined;

  /**
   * The duration before the agreement end date by which the renewal price is finalized, represented in ISO 8601 format (for example, P30D).
   * This field applies only with `PercentageRange`.
   *
   * @public
   */
  adjustmentDeadline?: string | undefined;

  /**
   * The price increase applied at each renewal cycle. Absent means identical pricing on renewal.
   *
   * @public
   */
  priceIncrease?: PriceIncrease | undefined;

  /**
   * Structural templates defining how specific terms are reshaped on each renewal cycle. Absent for upfront-only offers.
   *
   * @public
   */
  termTemplates?: TermTemplate[] | undefined;
}

/**
 * Describes a support term that includes the refund policy for the offer.
 *
 * @public
 */
export interface SupportTerm {
  /**
   * The unique identifier of the term.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The category of the term.
   *
   * @public
   */
  type: TermType | undefined;

  /**
   * The refund policy description for the offer.
   *
   * @public
   */
  refundPolicy: string | undefined;
}

/**
 * A rate card within a usage-based pricing term, containing per-unit rates.
 *
 * @public
 */
export interface UsageBasedRateCardItem {
  /**
   * The per-unit rates for this usage-based rate card.
   *
   * @public
   */
  rateCard: RateCardItem[] | undefined;
}

/**
 * Describes a usage-based pricing term, typically pay-as-you-go. You are charged based on your use of the product.
 *
 * @public
 */
export interface UsageBasedPricingTerm {
  /**
   * The unique identifier of the term.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The category of the term.
   *
   * @public
   */
  type: TermType | undefined;

  /**
   * Defines the currency for the prices in this term.
   *
   * @public
   */
  currencyCode: string | undefined;

  /**
   * The rate cards containing per-unit rates for usage-based pricing.
   *
   * @public
   */
  rateCards: UsageBasedRateCardItem[] | undefined;
}

/**
 * Describes a validity term that specifies the duration or date range of an agreement.
 *
 * @public
 */
export interface ValidityTerm {
  /**
   * The unique identifier of the term.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The category of the term.
   *
   * @public
   */
  type: TermType | undefined;

  /**
   * The duration of the agreement, in ISO 8601 format.
   *
   * @public
   */
  agreementDuration?: string | undefined;

  /**
   * The date when the agreement ends.
   *
   * @public
   */
  agreementEndDate?: Date | undefined;

  /**
   * The date when the agreement starts.
   *
   * @public
   */
  agreementStartDate?: Date | undefined;
}

/**
 * Describes a variable payment term with a maximum total charge amount.
 *
 * @public
 */
export interface VariablePaymentTerm {
  /**
   * The unique identifier of the term.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The category of the term.
   *
   * @public
   */
  type: TermType | undefined;

  /**
   * Defines the currency for the prices in this term.
   *
   * @public
   */
  currencyCode: string | undefined;

  /**
   * The maximum total amount that can be charged under this term.
   *
   * @public
   */
  maxTotalChargeAmount: string | undefined;

  /**
   * The payment request approval strategies that you can choose from when you accept the term. See `VariablePaymentRequestApprovalStrategy`
   * for the values.
   *
   * @public
   */
  paymentRequestApprovalStrategies: VariablePaymentRequestApprovalStrategy[] | undefined;
}

/**
 * A term attached to an offer. Each element contains exactly one term type, such as a pricing term, legal term, or payment schedule term.
 *
 * @public
 */
export type OfferTerm =
  | OfferTerm.ByolPricingTermMember
  | OfferTerm.CommitmentTermMember
  | OfferTerm.ConfigurableUpfrontPricingTermMember
  | OfferTerm.FixedUpfrontPricingTermMember
  | OfferTerm.FreeTrialPricingTermMember
  | OfferTerm.LegalTermMember
  | OfferTerm.NetPaymentTermMember
  | OfferTerm.PaymentScheduleTermMember
  | OfferTerm.RecurringPaymentTermMember
  | OfferTerm.RenewalTermMember
  | OfferTerm.SupportTermMember
  | OfferTerm.UsageBasedPricingTermMember
  | OfferTerm.ValidityTermMember
  | OfferTerm.VariablePaymentTermMember
  | OfferTerm.$UnknownMember;

/**
 * @public
 */
export namespace OfferTerm {
  /**
   * Describes a Bring Your Own License (BYOL) pricing term. With this term, you use your existing license for the product.
   *
   * @public
   */
  export interface ByolPricingTermMember {
    byolPricingTerm: ByolPricingTerm;
    configurableUpfrontPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    freeTrialPricingTerm?: never;
    legalTerm?: never;
    paymentScheduleTerm?: never;
    recurringPaymentTerm?: never;
    renewalTerm?: never;
    supportTerm?: never;
    usageBasedPricingTerm?: never;
    validityTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * Describes a configurable upfront pricing term with selectable rate cards. You choose from predefined pricing configurations.
   *
   * @public
   */
  export interface ConfigurableUpfrontPricingTermMember {
    byolPricingTerm?: never;
    configurableUpfrontPricingTerm: ConfigurableUpfrontPricingTerm;
    fixedUpfrontPricingTerm?: never;
    freeTrialPricingTerm?: never;
    legalTerm?: never;
    paymentScheduleTerm?: never;
    recurringPaymentTerm?: never;
    renewalTerm?: never;
    supportTerm?: never;
    usageBasedPricingTerm?: never;
    validityTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * Describes a fixed upfront pricing term with a pre-paid amount and granted entitlements.
   *
   * @public
   */
  export interface FixedUpfrontPricingTermMember {
    byolPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    fixedUpfrontPricingTerm: FixedUpfrontPricingTerm;
    freeTrialPricingTerm?: never;
    legalTerm?: never;
    paymentScheduleTerm?: never;
    recurringPaymentTerm?: never;
    renewalTerm?: never;
    supportTerm?: never;
    usageBasedPricingTerm?: never;
    validityTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * Describes a free trial pricing term. With this term, you can try the product before you purchase it.
   *
   * @public
   */
  export interface FreeTrialPricingTermMember {
    byolPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    freeTrialPricingTerm: FreeTrialPricingTerm;
    legalTerm?: never;
    paymentScheduleTerm?: never;
    recurringPaymentTerm?: never;
    renewalTerm?: never;
    supportTerm?: never;
    usageBasedPricingTerm?: never;
    validityTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * Describes a legal term containing documents proposed to you, such as End User License Agreements (EULAs) and data subscription
   * agreements.
   *
   * @public
   */
  export interface LegalTermMember {
    byolPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    freeTrialPricingTerm?: never;
    legalTerm: LegalTerm;
    paymentScheduleTerm?: never;
    recurringPaymentTerm?: never;
    renewalTerm?: never;
    supportTerm?: never;
    usageBasedPricingTerm?: never;
    validityTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * Describes a payment schedule term with installment payments at specified dates.
   *
   * @public
   */
  export interface PaymentScheduleTermMember {
    byolPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    freeTrialPricingTerm?: never;
    legalTerm?: never;
    paymentScheduleTerm: PaymentScheduleTerm;
    recurringPaymentTerm?: never;
    renewalTerm?: never;
    supportTerm?: never;
    usageBasedPricingTerm?: never;
    validityTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * Describes a recurring payment term with fixed charges at regular billing intervals.
   *
   * @public
   */
  export interface RecurringPaymentTermMember {
    byolPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    freeTrialPricingTerm?: never;
    legalTerm?: never;
    paymentScheduleTerm?: never;
    recurringPaymentTerm: RecurringPaymentTerm;
    renewalTerm?: never;
    supportTerm?: never;
    usageBasedPricingTerm?: never;
    validityTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * Describes a renewal term that renews the agreement automatically.
   *
   * @public
   */
  export interface RenewalTermMember {
    byolPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    freeTrialPricingTerm?: never;
    legalTerm?: never;
    paymentScheduleTerm?: never;
    recurringPaymentTerm?: never;
    renewalTerm: RenewalTerm;
    supportTerm?: never;
    usageBasedPricingTerm?: never;
    validityTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * Describes a support term that includes the refund policy for the offer.
   *
   * @public
   */
  export interface SupportTermMember {
    byolPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    freeTrialPricingTerm?: never;
    legalTerm?: never;
    paymentScheduleTerm?: never;
    recurringPaymentTerm?: never;
    renewalTerm?: never;
    supportTerm: SupportTerm;
    usageBasedPricingTerm?: never;
    validityTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * Describes a usage-based pricing term, typically pay-as-you-go. You are charged based on your use of the product.
   *
   * @public
   */
  export interface UsageBasedPricingTermMember {
    byolPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    freeTrialPricingTerm?: never;
    legalTerm?: never;
    paymentScheduleTerm?: never;
    recurringPaymentTerm?: never;
    renewalTerm?: never;
    supportTerm?: never;
    usageBasedPricingTerm: UsageBasedPricingTerm;
    validityTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * Describes a validity term that specifies the duration or date range of an agreement.
   *
   * @public
   */
  export interface ValidityTermMember {
    byolPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    freeTrialPricingTerm?: never;
    legalTerm?: never;
    paymentScheduleTerm?: never;
    recurringPaymentTerm?: never;
    renewalTerm?: never;
    supportTerm?: never;
    usageBasedPricingTerm?: never;
    validityTerm: ValidityTerm;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * Describes a variable payment term with a maximum total charge amount.
   *
   * @public
   */
  export interface VariablePaymentTermMember {
    byolPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    freeTrialPricingTerm?: never;
    legalTerm?: never;
    paymentScheduleTerm?: never;
    recurringPaymentTerm?: never;
    renewalTerm?: never;
    supportTerm?: never;
    usageBasedPricingTerm?: never;
    validityTerm?: never;
    variablePaymentTerm: VariablePaymentTerm;
    netPaymentTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * A net payment term.
   *
   * @public
   */
  export interface NetPaymentTermMember {
    byolPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    freeTrialPricingTerm?: never;
    legalTerm?: never;
    paymentScheduleTerm?: never;
    recurringPaymentTerm?: never;
    renewalTerm?: never;
    supportTerm?: never;
    usageBasedPricingTerm?: never;
    validityTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm: NetPaymentTerm;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * Describes a commitment term that provides the total pre-tax amount that the buyer commits to spend over the duration of the agreement.
   *
   * @public
   */
  export interface CommitmentTermMember {
    byolPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    freeTrialPricingTerm?: never;
    legalTerm?: never;
    paymentScheduleTerm?: never;
    recurringPaymentTerm?: never;
    renewalTerm?: never;
    supportTerm?: never;
    usageBasedPricingTerm?: never;
    validityTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    commitmentTerm: CommitmentTerm;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    byolPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    freeTrialPricingTerm?: never;
    legalTerm?: never;
    paymentScheduleTerm?: never;
    recurringPaymentTerm?: never;
    renewalTerm?: never;
    supportTerm?: never;
    usageBasedPricingTerm?: never;
    validityTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    commitmentTerm?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    byolPricingTerm: (value: ByolPricingTerm) => T;
    configurableUpfrontPricingTerm: (value: ConfigurableUpfrontPricingTerm) => T;
    fixedUpfrontPricingTerm: (value: FixedUpfrontPricingTerm) => T;
    freeTrialPricingTerm: (value: FreeTrialPricingTerm) => T;
    legalTerm: (value: LegalTerm) => T;
    paymentScheduleTerm: (value: PaymentScheduleTerm) => T;
    recurringPaymentTerm: (value: RecurringPaymentTerm) => T;
    renewalTerm: (value: RenewalTerm) => T;
    supportTerm: (value: SupportTerm) => T;
    usageBasedPricingTerm: (value: UsageBasedPricingTerm) => T;
    validityTerm: (value: ValidityTerm) => T;
    variablePaymentTerm: (value: VariablePaymentTerm) => T;
    netPaymentTerm: (value: NetPaymentTerm) => T;
    commitmentTerm: (value: CommitmentTerm) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface GetOfferTermsOutput {
  /**
   * The locale of the returned content. This value indicates whether the response contains content in the requested locale or fell back to
   * the default locale. See `Locale` for details.
   *
   * @public
   */
  locale?: string | undefined;

  /**
   * The terms attached to the offer. Each element contains exactly one term type.
   *
   * @public
   */
  offerTerms: OfferTerm[] | undefined;

  /**
   * If the service returns `nextToken`, more results are available. The value of `nextToken` is a unique pagination token for each page.
   * Make the call again with the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token
   * expires after 24 hours. An expired pagination token returns a `ValidationException`.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetPrincipalOfferInput {
  /**
   * A Best Current Practice 47 (BCP 47) language tag or comma-separated priority list of language tags that specifies the preferred locale
   * for response content. The field accepts a maximum of two language tags.
   *
   * The service resolves a locale string to the nearest supported locale. A locale string can contain the following tags:
   *
   * - **Preferred locale** (first tag) – The locale you want the service to return content in.
   * - **Fallback locale** (optional, second tag) – The service default locale (`en-US` or `en`). The service returns content in this locale
   *   when translated content for the preferred locale is unavailable.
   *
   * The field is optional. If you omit this field or set it to null, the service returns content in the default locale (`en-US`).
   *
   * The service supports the following locales:
   *
   * - **en-US**
   *
   *   English (service default, also resolves from `en`)
   *
   * - **fr**
   *
   *   French
   *
   * - **es**
   *
   *   Spanish
   *
   * - **ko**
   *
   *   Korean
   *
   * - **ja**
   *
   *   Japanese
   *
   * The fallback behavior is as follows:
   *
   * - If translated content for the preferred locale is unavailable, the service returns content in the default locale.
   * - If the preferred locale is not supported and you provide no fallback, the service returns a `ValidationException`.
   * - If you provide an unsupported locale with the default locale as fallback (for example, `xx, en-US`), the service returns content in
   *   the default locale.
   *
   * The `locale` field in Get API responses indicates the locale of the returned content. You can use this field to determine whether the
   * response contains content in the requested locale or the default locale.
   *
   * The following examples show how the field works:
   *
   * - **fr**
   *
   *   Request French content. If unavailable, falls back to `en-US`.
   *
   * - **fr, en-US**
   *
   *   Request French content with explicit fallback to English.
   *
   * - **en-US**
   *
   *   Request content in the default locale.
   *
   * @public
   */
  locale?: string | undefined;

  /**
   * The unique identifier of the principal offer to retrieve.
   *
   * @public
   */
  principalOfferId: string | undefined;
}

/**
 * @public
 */
export interface GetPrincipalOfferOutput {
  /**
   * A Best Current Practice 47 (BCP 47) language tag or comma-separated priority list of language tags that specifies the preferred locale
   * for response content. The field accepts a maximum of two language tags.
   *
   * The service resolves a locale string to the nearest supported locale. A locale string can contain the following tags:
   *
   * - **Preferred locale** (first tag) – The locale you want the service to return content in.
   * - **Fallback locale** (optional, second tag) – The service default locale (`en-US` or `en`). The service returns content in this locale
   *   when translated content for the preferred locale is unavailable.
   *
   * The field is optional. If you omit this field or set it to null, the service returns content in the default locale (`en-US`).
   *
   * The service supports the following locales:
   *
   * - **en-US**
   *
   *   English (service default, also resolves from `en`)
   *
   * - **fr**
   *
   *   French
   *
   * - **es**
   *
   *   Spanish
   *
   * - **ko**
   *
   *   Korean
   *
   * - **ja**
   *
   *   Japanese
   *
   * The fallback behavior is as follows:
   *
   * - If translated content for the preferred locale is unavailable, the service returns content in the default locale.
   * - If the preferred locale is not supported and you provide no fallback, the service returns a `ValidationException`.
   * - If you provide an unsupported locale with the default locale as fallback (for example, `xx, en-US`), the service returns content in
   *   the default locale.
   *
   * The `locale` field in Get API responses indicates the locale of the returned content. You can use this field to determine whether the
   * response contains content in the requested locale or the default locale.
   *
   * The following examples show how the field works:
   *
   * - **fr**
   *
   *   Request French content. If unavailable, falls back to `en-US`.
   *
   * - **fr, en-US**
   *
   *   Request French content with explicit fallback to English.
   *
   * - **en-US**
   *
   *   Request content in the default locale.
   *
   * @public
   */
  locale?: string | undefined;

  /**
   * The unique identifier of the principal offer.
   *
   * @public
   */
  principalOfferId: string | undefined;

  /**
   * The name of the catalog that the principal offer belongs to.
   *
   * @public
   */
  catalog: string | undefined;

  /**
   * The display name of the principal offer. The seller provides this free-form text.
   *
   * @public
   */
  principalOfferName?: string | undefined;

  /**
   * The date and time when the principal offer became available to you.
   *
   * @public
   */
  availableFromTime?: Date | undefined;

  /**
   * The date and time until which you can accept the principal offer. This value is null for principal offers that never expire.
   *
   * @public
   */
  expirationTime?: Date | undefined;

  /**
   * The entity responsible for selling this principal offer.
   *
   * @public
   */
  sellerOfRecord: SellerInformation | undefined;

  /**
   * An encoded string that you pass when you accept the terms and create an agreement.
   *
   * @public
   */
  agreementProposalId: string | undefined;

  /**
   * Badges indicating special attributes of the principal offer, such as private pricing.
   *
   * @public
   */
  badges: PurchaseOptionBadge[] | undefined;
}

/**
 * @public
 */
export interface GetPrincipalOfferTermsInput {
  /**
   * A Best Current Practice 47 (BCP 47) language tag or comma-separated priority list of language tags that specifies the preferred locale
   * for response content. The field accepts a maximum of two language tags.
   *
   * The service resolves a locale string to the nearest supported locale. A locale string can contain the following tags:
   *
   * - **Preferred locale** (first tag) – The locale you want the service to return content in.
   * - **Fallback locale** (optional, second tag) – The service default locale (`en-US` or `en`). The service returns content in this locale
   *   when translated content for the preferred locale is unavailable.
   *
   * The field is optional. If you omit this field or set it to null, the service returns content in the default locale (`en-US`).
   *
   * The service supports the following locales:
   *
   * - **en-US**
   *
   *   English (service default, also resolves from `en`)
   *
   * - **fr**
   *
   *   French
   *
   * - **es**
   *
   *   Spanish
   *
   * - **ko**
   *
   *   Korean
   *
   * - **ja**
   *
   *   Japanese
   *
   * The fallback behavior is as follows:
   *
   * - If translated content for the preferred locale is unavailable, the service returns content in the default locale.
   * - If the preferred locale is not supported and you provide no fallback, the service returns a `ValidationException`.
   * - If you provide an unsupported locale with the default locale as fallback (for example, `xx, en-US`), the service returns content in
   *   the default locale.
   *
   * The `locale` field in Get API responses indicates the locale of the returned content. You can use this field to determine whether the
   * response contains content in the requested locale or the default locale.
   *
   * The following examples show how the field works:
   *
   * - **fr**
   *
   *   Request French content. If unavailable, falls back to `en-US`.
   *
   * - **fr, en-US**
   *
   *   Request French content with explicit fallback to English.
   *
   * - **en-US**
   *
   *   Request content in the default locale.
   *
   * @public
   */
  locale?: string | undefined;

  /**
   * The unique identifier of the principal offer whose terms to retrieve.
   *
   * @public
   */
  principalOfferId: string | undefined;

  /**
   * The maximum number of terms to return in each call. If you omit this field, the default is 10. Use `nextToken` to retrieve the next
   * page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * If the service returns `nextToken`, more results are available. The value of `nextToken` is a unique pagination token for each page.
   * Make the call again with the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token
   * expires after 24 hours. An expired pagination token returns a `ValidationException`.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A product that a discount rule applies to.
 *
 * @public
 */
export interface DiscountProduct {
  /**
   * The unique identifier of the product.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The display name of the product.
   *
   * @public
   */
  productName: string | undefined;
}

/**
 * The scope of a discount rule.
 *
 * @public
 */
export interface DiscountAppliesTo {
  /**
   * The products that the discount rule applies to.
   *
   * @public
   */
  products: DiscountProduct[] | undefined;
}

/**
 * The discount for one dimension.
 *
 * @public
 */
export interface DimensionDiscount {
  /**
   * The key of the dimension that the discount applies to.
   *
   * @public
   */
  dimensionKey: string | undefined;

  /**
   * The human-readable name of the dimension.
   *
   * @public
   */
  displayName: string | undefined;

  /**
   * The discount percentage, from `0.00` to `100.00`, with up to two decimal places.
   *
   * @public
   */
  discountPercentage: string | undefined;
}

/**
 * A discount rule that applies per-dimension discounts to a set of products.
 *
 * @public
 */
export interface DiscountRule {
  /**
   * The products that the discount rule applies to.
   *
   * @public
   */
  appliesTo: DiscountAppliesTo | undefined;

  /**
   * The discount percentage for each dimension that the rule covers.
   *
   * @public
   */
  dimensionDiscounts: DimensionDiscount[] | undefined;

  /**
   * Indicates whether price protection is enabled for this discount rule.
   *
   * @public
   */
  priceProtection: PriceProtection | undefined;
}

/**
 * Defines a discount pricing term.
 *
 * @public
 */
export interface DiscountPricingTerm {
  /**
   * The unique identifier of the term.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The category of the term.
   *
   * @public
   */
  type: TermType | undefined;

  /**
   * The discount rules for this term.
   *
   * @public
   */
  discounts: DiscountRule[] | undefined;
}

/**
 * A term attached to a principal offer. Each element contains exactly one term type, such as a discount pricing term, validity term, or
 * legal term.
 *
 * @public
 */
export type PrincipalOfferTerm =
  | PrincipalOfferTerm.DiscountPricingTermMember
  | PrincipalOfferTerm.LegalTermMember
  | PrincipalOfferTerm.ValidityTermMember
  | PrincipalOfferTerm.$UnknownMember;

/**
 * @public
 */
export namespace PrincipalOfferTerm {
  /**
   * A discount pricing term defining per-product, per-dimension discount percentages.
   *
   * @public
   */
  export interface DiscountPricingTermMember {
    discountPricingTerm: DiscountPricingTerm;
    validityTerm?: never;
    legalTerm?: never;
    $unknown?: never;
  }

  /**
   * A validity term specifying the duration or date range of the agreement.
   *
   * @public
   */
  export interface ValidityTermMember {
    discountPricingTerm?: never;
    validityTerm: ValidityTerm;
    legalTerm?: never;
    $unknown?: never;
  }

  /**
   * A legal term containing documents proposed to you.
   *
   * @public
   */
  export interface LegalTermMember {
    discountPricingTerm?: never;
    validityTerm?: never;
    legalTerm: LegalTerm;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    discountPricingTerm?: never;
    validityTerm?: never;
    legalTerm?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    discountPricingTerm: (value: DiscountPricingTerm) => T;
    validityTerm: (value: ValidityTerm) => T;
    legalTerm: (value: LegalTerm) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface GetPrincipalOfferTermsOutput {
  /**
   * A Best Current Practice 47 (BCP 47) language tag or comma-separated priority list of language tags that specifies the preferred locale
   * for response content. The field accepts a maximum of two language tags.
   *
   * The service resolves a locale string to the nearest supported locale. A locale string can contain the following tags:
   *
   * - **Preferred locale** (first tag) – The locale you want the service to return content in.
   * - **Fallback locale** (optional, second tag) – The service default locale (`en-US` or `en`). The service returns content in this locale
   *   when translated content for the preferred locale is unavailable.
   *
   * The field is optional. If you omit this field or set it to null, the service returns content in the default locale (`en-US`).
   *
   * The service supports the following locales:
   *
   * - **en-US**
   *
   *   English (service default, also resolves from `en`)
   *
   * - **fr**
   *
   *   French
   *
   * - **es**
   *
   *   Spanish
   *
   * - **ko**
   *
   *   Korean
   *
   * - **ja**
   *
   *   Japanese
   *
   * The fallback behavior is as follows:
   *
   * - If translated content for the preferred locale is unavailable, the service returns content in the default locale.
   * - If the preferred locale is not supported and you provide no fallback, the service returns a `ValidationException`.
   * - If you provide an unsupported locale with the default locale as fallback (for example, `xx, en-US`), the service returns content in
   *   the default locale.
   *
   * The `locale` field in Get API responses indicates the locale of the returned content. You can use this field to determine whether the
   * response contains content in the requested locale or the default locale.
   *
   * The following examples show how the field works:
   *
   * - **fr**
   *
   *   Request French content. If unavailable, falls back to `en-US`.
   *
   * - **fr, en-US**
   *
   *   Request French content with explicit fallback to English.
   *
   * - **en-US**
   *
   *   Request content in the default locale.
   *
   * @public
   */
  locale?: string | undefined;

  /**
   * The terms attached to the principal offer. Each element contains exactly one term type.
   *
   * @public
   */
  terms: PrincipalOfferTerm[] | undefined;

  /**
   * If the service returns `nextToken`, more results are available. The value of `nextToken` is a unique pagination token for each page.
   * Make the call again with the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token
   * expires after 24 hours. An expired pagination token returns a `ValidationException`.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetProductInput {
  /**
   * The preferred locale for response content, as a Best Current Practice 47 (BCP 47) language tag or a comma-separated priority list of
   * language tags. See `Locale` for supported values, constraints, fallback behavior, and the default locale. If you omit this field, the
   * service returns content in the default locale.
   *
   * @public
   */
  locale?: string | undefined;

  /**
   * The unique identifier of the product to retrieve.
   *
   * @public
   */
  productId: string | undefined;
}

/**
 * @public
 */
export interface GetProductOutput {
  /**
   * The locale of the returned content. This value indicates whether the response contains content in the requested locale or fell back to
   * the default locale. See `Locale` for details.
   *
   * @public
   */
  locale?: string | undefined;

  /**
   * The unique identifier of the product.
   *
   * @public
   */
  productId: string | undefined;

  /**
   * The name of the catalog that the product belongs to.
   *
   * @public
   */
  catalog: string | undefined;

  /**
   * The human-readable display name of the product.
   *
   * @public
   */
  productName: string | undefined;

  /**
   * The entity who manufactured the product.
   *
   * @public
   */
  manufacturer: SellerInformation | undefined;

  /**
   * Specifies whether the product is deployed on AWS infrastructure.
   *
   * @public
   */
  deployedOnAws: DeployedOnAwsStatus | undefined;

  /**
   * A 1–3 sentence summary describing the key aspects of the product.
   *
   * @public
   */
  shortDescription: string | undefined;

  /**
   * A detailed description of what the product does, in paragraph format.
   *
   * @public
   */
  longDescription: string | undefined;

  /**
   * The URL of the logo thumbnail image for the product.
   *
   * @public
   */
  logoThumbnailUrl: string | undefined;

  /**
   * A summary of fulfillment options available for deploying or accessing the product, such as Amazon Machine Image (AMI), Software as a
   * Service (SaaS), or Container.
   *
   * @public
   */
  fulfillmentOptionSummaries: FulfillmentOptionSummary[] | undefined;

  /**
   * The categories that classify this product into logical groups.
   *
   * @public
   */
  categories: Category[] | undefined;

  /**
   * A list of key features that the product offers to customers.
   *
   * @public
   */
  highlights: string[] | undefined;

  /**
   * Embedded promotional media provided by the creator of the product, such as images and videos.
   *
   * @public
   */
  promotionalMedia: PromotionalMedia[] | undefined;

  /**
   * Resources that provide further information about using the product or requesting support, such as documentation links, support
   * contacts, and usage instructions.
   *
   * @public
   */
  resources: Resource[] | undefined;

  /**
   * The engagement options available to you, such as buying now, requesting a private offer, or requesting a demo.
   *
   * @public
   */
  sellerEngagements: SellerEngagement[] | undefined;

  /**
   * The default listing identifier associated with the product.
   *
   * @public
   */
  listingId: string | undefined;

  /**
   * Indicators describing purchase characteristics of this product, such as whether you can subscribe to it or use it without a
   * subscription. The list is empty when no special purchase conditions apply.
   *
   * @public
   */
  purchaseIndicators: PurchaseIndicator[] | undefined;
}

/**
 * @public
 */
export interface ListFulfillmentOptionsInput {
  /**
   * The preferred locale for response content, as a Best Current Practice 47 (BCP 47) language tag or a comma-separated priority list of
   * language tags. See `Locale` for supported values, constraints, fallback behavior, and the default locale. If you omit this field, the
   * service returns content in the default locale.
   *
   * @public
   */
  locale?: string | undefined;

  /**
   * The unique identifier of the product for which to list fulfillment options.
   *
   * @public
   */
  productId: string | undefined;

  /**
   * The maximum number of fulfillment options to return in each call. If you omit this field, the default is 25. Use `nextToken` to
   * retrieve the next page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * If the service returns `nextToken`, more results are available. The value of `nextToken` is a unique pagination token for each page.
   * Make the call again with the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token
   * expires after 24 hours. An expired pagination token returns a `ValidationException`.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Describes an AWS VPC SSE Connect fulfillment option.
 *
 * @public
 */
export interface AwsVpcSseConnectFulfillmentOption {
  /**
   * The unique identifier of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionId: string | undefined;

  /**
   * The category of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionType: FulfillmentOptionType | undefined;

  /**
   * A human-readable name for the fulfillment option type.
   *
   * @public
   */
  fulfillmentOptionDisplayName: string | undefined;

  /**
   * Instructions on how to access and use this fulfillment option.
   *
   * @public
   */
  usageInstructions?: string | undefined;

  /**
   * The URL where you complete fulfillment of the product after you subscribe.
   *
   * @public
   */
  fulfillmentUrl?: string | undefined;
}

/**
 * Describes an AWS CloudFormation template fulfillment option for infrastructure deployment.
 *
 * @public
 */
export interface CloudFormationFulfillmentOption {
  /**
   * The unique identifier of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionId: string | undefined;

  /**
   * The display name of the fulfillment option version.
   *
   * @public
   */
  fulfillmentOptionName: string | undefined;

  /**
   * The category of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionType: FulfillmentOptionType | undefined;

  /**
   * A human-readable name for the fulfillment option type.
   *
   * @public
   */
  fulfillmentOptionDisplayName: string | undefined;

  /**
   * The version identifier of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionVersion?: string | undefined;

  /**
   * Release notes that describe the changes in this version of the fulfillment option.
   *
   * @public
   */
  releaseNotes?: string | undefined;

  /**
   * Instructions on how to deploy and use this CloudFormation template.
   *
   * @public
   */
  usageInstructions?: string | undefined;

  /**
   * The date and time when the CloudFormation fulfillment option became available for fulfillment.
   *
   * @public
   */
  availableFromTime?: Date | undefined;

  /**
   * The URL of the architecture diagram for the CloudFormation template.
   *
   * @public
   */
  architectureDiagramUrl?: string | undefined;

  /**
   * The URL of the CloudFormation template.
   *
   * @public
   */
  deploymentTemplateUrl?: string | undefined;

  /**
   * A short description of the fulfillment option.
   *
   * @public
   */
  shortDescription?: string | undefined;

  /**
   * A detailed description of the fulfillment option.
   *
   * @public
   */
  longDescription?: string | undefined;
}

/**
 * Describes an operating system that a container fulfillment option supports.
 *
 * @public
 */
export interface ContainerOperatingSystem {
  /**
   * The operating system family, such as Linux.
   *
   * @public
   */
  operatingSystemFamilyName: string | undefined;

  /**
   * The specific operating system name.
   *
   * @public
   */
  operatingSystemName: string | undefined;
}

/**
 * Describes a container image fulfillment option for container-based deployment.
 *
 * @public
 */
export interface ContainerFulfillmentOption {
  /**
   * The unique identifier of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionId: string | undefined;

  /**
   * The display name of the fulfillment option version.
   *
   * @public
   */
  fulfillmentOptionName: string | undefined;

  /**
   * The category of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionType: FulfillmentOptionType | undefined;

  /**
   * A human-readable name for the fulfillment option type.
   *
   * @public
   */
  fulfillmentOptionDisplayName: string | undefined;

  /**
   * The version identifier of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionVersion?: string | undefined;

  /**
   * The operating systems supported by this container image.
   *
   * @public
   */
  operatingSystems?: ContainerOperatingSystem[] | undefined;

  /**
   * The AWS services supported by this container deployment.
   *
   * @public
   */
  awsSupportedServices?: AwsSupportedService[] | undefined;

  /**
   * Release notes that describe the changes in this version of the fulfillment option.
   *
   * @public
   */
  releaseNotes?: string | undefined;

  /**
   * Instructions on how to deploy and use this container image.
   *
   * @public
   */
  usageInstructions?: string | undefined;
}

/**
 * Describes a Data as a Service fulfillment option, where the seller delivers data to you as a service.
 *
 * @public
 */
export interface DataAsAServiceFulfillmentOption {
  /**
   * The unique identifier of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionId: string | undefined;

  /**
   * The category of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionType: FulfillmentOptionType | undefined;

  /**
   * A human-readable name for the fulfillment option type.
   *
   * @public
   */
  fulfillmentOptionDisplayName: string | undefined;

  /**
   * Instructions on how to access and use this fulfillment option.
   *
   * @public
   */
  usageInstructions?: string | undefined;

  /**
   * The URL where you complete fulfillment of the product after you subscribe.
   *
   * @public
   */
  fulfillmentUrl?: string | undefined;
}

/**
 * Describes a data artifact within a Data Exchange fulfillment option.
 *
 * @public
 */
export interface DataArtifact {
  /**
   * A description of the data artifact.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the data artifact.
   *
   * @public
   */
  resourceArn?: string | undefined;

  /**
   * The type of the data artifact resource.
   *
   * @public
   */
  resourceType: string | undefined;

  /**
   * The classification of sensitive data contained in the dataset.
   *
   * @public
   */
  dataClassification: string | undefined;
}

/**
 * Describes an AWS Data Exchange fulfillment option for data set delivery.
 *
 * @public
 */
export interface DataExchangeFulfillmentOption {
  /**
   * The unique identifier of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionId: string | undefined;

  /**
   * The category of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionType: FulfillmentOptionType | undefined;

  /**
   * A human-readable name for the fulfillment option type.
   *
   * @public
   */
  fulfillmentOptionDisplayName: string | undefined;

  /**
   * The data artifacts included in this Data Exchange fulfillment option.
   *
   * @public
   */
  dataArtifacts?: DataArtifact[] | undefined;
}

/**
 * Describes an Amazon Elastic Compute Cloud (Amazon EC2) Image Builder component fulfillment option.
 *
 * @public
 */
export interface Ec2ImageBuilderComponentFulfillmentOption {
  /**
   * The unique identifier of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionId: string | undefined;

  /**
   * The display name of the fulfillment option version.
   *
   * @public
   */
  fulfillmentOptionName: string | undefined;

  /**
   * The category of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionType: FulfillmentOptionType | undefined;

  /**
   * A human-readable name for the fulfillment option type.
   *
   * @public
   */
  fulfillmentOptionDisplayName: string | undefined;

  /**
   * The version identifier of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionVersion?: string | undefined;

  /**
   * The operating systems supported by this EC2 Image Builder component.
   *
   * @public
   */
  operatingSystems?: ContainerOperatingSystem[] | undefined;

  /**
   * The AWS services that this EC2 Image Builder component supports.
   *
   * @public
   */
  awsSupportedServices?: AwsSupportedService[] | undefined;

  /**
   * Release notes that describe the changes in this version of the fulfillment option.
   *
   * @public
   */
  releaseNotes?: string | undefined;

  /**
   * Instructions on how to deploy and use this EC2 Image Builder component.
   *
   * @public
   */
  usageInstructions?: string | undefined;
}

/**
 * Describes an Amazon Elastic Container Registry (Amazon ECR) Public fulfillment option, where you pull the seller's container images
 * from Amazon ECR Public.
 *
 * @public
 */
export interface EcrPublicFulfillmentOption {
  /**
   * The unique identifier of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionId: string | undefined;

  /**
   * The category of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionType: FulfillmentOptionType | undefined;

  /**
   * A human-readable name for the fulfillment option type.
   *
   * @public
   */
  fulfillmentOptionDisplayName: string | undefined;

  /**
   * Instructions on how to access and use this fulfillment option.
   *
   * @public
   */
  usageInstructions?: string | undefined;

  /**
   * The URL where you complete fulfillment of the product after you subscribe.
   *
   * @public
   */
  fulfillmentUrl?: string | undefined;
}

/**
 * Describes an operating system that an Amazon EKS add-on fulfillment option supports.
 *
 * @public
 */
export interface EksAddOnOperatingSystem {
  /**
   * The operating system family, such as Linux.
   *
   * @public
   */
  operatingSystemFamilyName: string | undefined;

  /**
   * The specific operating system name.
   *
   * @public
   */
  operatingSystemName: string | undefined;
}

/**
 * Describes an Amazon Elastic Kubernetes Service (Amazon EKS) add-on fulfillment option.
 *
 * @public
 */
export interface EksAddOnFulfillmentOption {
  /**
   * The unique identifier of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionId: string | undefined;

  /**
   * The display name of the fulfillment option version.
   *
   * @public
   */
  fulfillmentOptionName: string | undefined;

  /**
   * The category of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionType: FulfillmentOptionType | undefined;

  /**
   * A human-readable name for the fulfillment option type.
   *
   * @public
   */
  fulfillmentOptionDisplayName: string | undefined;

  /**
   * The version identifier of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionVersion?: string | undefined;

  /**
   * The operating systems supported by this EKS add-on.
   *
   * @public
   */
  operatingSystems?: EksAddOnOperatingSystem[] | undefined;

  /**
   * Release notes that describe the changes in this version of the fulfillment option.
   *
   * @public
   */
  releaseNotes?: string | undefined;

  /**
   * Instructions on how to deploy and use this EKS add-on.
   *
   * @public
   */
  usageInstructions?: string | undefined;

  /**
   * The AWS services supported by this EKS add-on.
   *
   * @public
   */
  awsSupportedServices?: AwsSupportedService[] | undefined;
}

/**
 * Describes an operating system that a Helm chart fulfillment option supports.
 *
 * @public
 */
export interface HelmOperatingSystem {
  /**
   * The operating system family, such as Linux.
   *
   * @public
   */
  operatingSystemFamilyName: string | undefined;

  /**
   * The specific operating system name.
   *
   * @public
   */
  operatingSystemName: string | undefined;
}

/**
 * Describes a Helm chart fulfillment option for Kubernetes deployment.
 *
 * @public
 */
export interface HelmFulfillmentOption {
  /**
   * The unique identifier of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionId: string | undefined;

  /**
   * The display name of the fulfillment option version.
   *
   * @public
   */
  fulfillmentOptionName: string | undefined;

  /**
   * The category of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionType: FulfillmentOptionType | undefined;

  /**
   * A human-readable name for the fulfillment option type.
   *
   * @public
   */
  fulfillmentOptionDisplayName: string | undefined;

  /**
   * The version identifier of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionVersion?: string | undefined;

  /**
   * The operating systems supported by this Helm chart.
   *
   * @public
   */
  operatingSystems?: HelmOperatingSystem[] | undefined;

  /**
   * Release notes that describe the changes in this version of the fulfillment option.
   *
   * @public
   */
  releaseNotes?: string | undefined;

  /**
   * The AWS services supported by this Helm chart deployment.
   *
   * @public
   */
  awsSupportedServices?: AwsSupportedService[] | undefined;

  /**
   * Instructions on how to deploy and use this Helm chart.
   *
   * @public
   */
  usageInstructions?: string | undefined;
}

/**
 * Describes a professional services fulfillment option.
 *
 * @public
 */
export interface ProfessionalServicesFulfillmentOption {
  /**
   * The unique identifier of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionId: string | undefined;

  /**
   * The category of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionType: FulfillmentOptionType | undefined;

  /**
   * A human-readable name for the fulfillment option type.
   *
   * @public
   */
  fulfillmentOptionDisplayName: string | undefined;
}

/**
 * Describes an AWS RTB Fabric Module fulfillment option, where you attach the seller's module to your AWS RTB Fabric links.
 *
 * @public
 */
export interface RtbModuleFulfillmentOption {
  /**
   * The unique identifier of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionId: string | undefined;

  /**
   * The category of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionType: FulfillmentOptionType | undefined;

  /**
   * A human-readable name for the fulfillment option type.
   *
   * @public
   */
  fulfillmentOptionDisplayName: string | undefined;

  /**
   * Instructions on how to access and use this fulfillment option.
   *
   * @public
   */
  usageInstructions?: string | undefined;

  /**
   * The URL where you complete fulfillment of the product after you subscribe.
   *
   * @public
   */
  fulfillmentUrl?: string | undefined;
}

/**
 * Contains a single AWS CloudFormation deployment template for a Software as a Service (SaaS) product.
 *
 * @public
 */
export interface SaasCloudFormationDeploymentTemplate {
  /**
   * The display name of the deployment template.
   *
   * @public
   */
  templateName: string | undefined;

  /**
   * A description of the deployment template.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The default CloudFormation stack name used when deploying this template.
   *
   * @public
   */
  defaultStackName: string | undefined;

  /**
   * The URL of the CloudFormation deployment template.
   *
   * @public
   */
  templateUrl: string | undefined;

  /**
   * The AWS Identity and Access Management (IAM) policy that you need to deploy this template.
   *
   * @public
   */
  iamPolicy: string | undefined;
}

/**
 * Contains a deployment template for a SaaS product. Exactly one member is set, indicating the deployment template type.
 *
 * @public
 */
export type SaasDeploymentTemplate =
  | SaasDeploymentTemplate.CloudFormationDeploymentTemplateMember
  | SaasDeploymentTemplate.$UnknownMember;

/**
 * @public
 */
export namespace SaasDeploymentTemplate {
  /**
   * An AWS CloudFormation deployment template.
   *
   * @public
   */
  export interface CloudFormationDeploymentTemplateMember {
    cloudFormationDeploymentTemplate: SaasCloudFormationDeploymentTemplate;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    cloudFormationDeploymentTemplate?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    cloudFormationDeploymentTemplate: (value: SaasCloudFormationDeploymentTemplate) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Describes a Software as a Service (SaaS) fulfillment option.
 *
 * @public
 */
export interface SaasFulfillmentOption {
  /**
   * The unique identifier of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionId: string | undefined;

  /**
   * The category of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionType: FulfillmentOptionType | undefined;

  /**
   * A human-readable name for the fulfillment option type.
   *
   * @public
   */
  fulfillmentOptionDisplayName: string | undefined;

  /**
   * The URL of the seller's software registration landing page.
   *
   * @public
   */
  fulfillmentUrl?: string | undefined;

  /**
   * Instructions on how you access and use this SaaS product.
   *
   * @public
   */
  usageInstructions?: string | undefined;

  /**
   * The date and time when the SaaS product became available for fulfillment.
   *
   * @public
   */
  availableFromTime?: Date | undefined;

  /**
   * The URL that you use to launch the seller's SaaS product. This URL is distinct from `fulfillmentUrl`, which is the seller's software
   * registration landing page.
   *
   * @public
   */
  launchUrl?: string | undefined;

  /**
   * Specifies whether the SaaS product supports Quick Launch deployment. This field has one of the following values:
   *
   * - **DISABLED**
   *
   *   The product does not support Quick Launch.
   *
   * - **ENABLED**
   *
   *   The product supports Quick Launch.
   *
   * @public
   */
  quickLaunch: SaasQuickLaunchStatus | undefined;

  /**
   * The AWS CloudFormation deployment templates available for this SaaS product. The list is empty when no deployment templates are
   * available.
   *
   * @public
   */
  deploymentTemplates: SaasDeploymentTemplate[] | undefined;
}

/**
 * The recommended instance types for training and inference with a SageMaker algorithm.
 *
 * @public
 */
export interface SageMakerAlgorithmRecommendation {
  /**
   * The instance type that the seller recommends for batch transform jobs with this algorithm.
   *
   * @public
   */
  recommendedBatchTransformInstanceType: string | undefined;

  /**
   * The instance type that the seller recommends for real-time inference endpoints with this algorithm.
   *
   * @public
   */
  recommendedRealtimeInferenceInstanceType?: string | undefined;

  /**
   * The recommended instance type for training.
   *
   * @public
   */
  recommendedTrainingInstanceType: string | undefined;
}

/**
 * Describes an Amazon SageMaker algorithm fulfillment option, including version details and recommended instance types.
 *
 * @public
 */
export interface SageMakerAlgorithmFulfillmentOption {
  /**
   * The unique identifier of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionId: string | undefined;

  /**
   * The category of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionType: FulfillmentOptionType | undefined;

  /**
   * A human-readable name for the fulfillment option type.
   *
   * @public
   */
  fulfillmentOptionDisplayName: string | undefined;

  /**
   * The version identifier of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionVersion?: string | undefined;

  /**
   * Release notes that describe the changes in this version of the fulfillment option.
   *
   * @public
   */
  releaseNotes?: string | undefined;

  /**
   * Instructions on how to use this SageMaker algorithm.
   *
   * @public
   */
  usageInstructions?: string | undefined;

  /**
   * The recommended instance types for training and inference with this algorithm.
   *
   * @public
   */
  recommendation?: SageMakerAlgorithmRecommendation | undefined;
}

/**
 * The recommended instance types for inference with a SageMaker model.
 *
 * @public
 */
export interface SageMakerModelRecommendation {
  /**
   * The instance type that the seller recommends for batch transform jobs with this model package.
   *
   * @public
   */
  recommendedBatchTransformInstanceType: string | undefined;

  /**
   * The instance type that the seller recommends for real-time inference endpoints with this model package.
   *
   * @public
   */
  recommendedRealtimeInferenceInstanceType?: string | undefined;
}

/**
 * Describes an Amazon SageMaker model fulfillment option, including version details and recommended instance types.
 *
 * @public
 */
export interface SageMakerModelFulfillmentOption {
  /**
   * The unique identifier of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionId: string | undefined;

  /**
   * The category of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionType: FulfillmentOptionType | undefined;

  /**
   * A human-readable name for the fulfillment option type.
   *
   * @public
   */
  fulfillmentOptionDisplayName: string | undefined;

  /**
   * The version identifier of the fulfillment option.
   *
   * @public
   */
  fulfillmentOptionVersion?: string | undefined;

  /**
   * Release notes that describe the changes in this version of the fulfillment option.
   *
   * @public
   */
  releaseNotes?: string | undefined;

  /**
   * Instructions on how to use this SageMaker model.
   *
   * @public
   */
  usageInstructions?: string | undefined;

  /**
   * The recommended instance types for inference with this model.
   *
   * @public
   */
  recommendation?: SageMakerModelRecommendation | undefined;

  /**
   * The Multipurpose Internet Mail Extensions (MIME) types that this model accepts as input.
   *
   * @public
   */
  supportedContentTypes?: string[] | undefined;

  /**
   * The MIME types that this model returns as output.
   *
   * @public
   */
  supportedResponseMimeTypes?: string[] | undefined;
}

/**
 * Describes a fulfillment option for a product. Each element contains exactly one fulfillment option type.
 *
 * @public
 */
export type FulfillmentOption =
  | FulfillmentOption.AmazonMachineImageFulfillmentOptionMember
  | FulfillmentOption.ApiFulfillmentOptionMember
  | FulfillmentOption.AwsVpcSseConnectFulfillmentOptionMember
  | FulfillmentOption.CloudFormationFulfillmentOptionMember
  | FulfillmentOption.ContainerFulfillmentOptionMember
  | FulfillmentOption.DataAsAServiceFulfillmentOptionMember
  | FulfillmentOption.DataExchangeFulfillmentOptionMember
  | FulfillmentOption.Ec2ImageBuilderComponentFulfillmentOptionMember
  | FulfillmentOption.EcrPublicFulfillmentOptionMember
  | FulfillmentOption.EksAddOnFulfillmentOptionMember
  | FulfillmentOption.HelmFulfillmentOptionMember
  | FulfillmentOption.ProfessionalServicesFulfillmentOptionMember
  | FulfillmentOption.RtbModuleFulfillmentOptionMember
  | FulfillmentOption.SaasFulfillmentOptionMember
  | FulfillmentOption.SageMakerAlgorithmFulfillmentOptionMember
  | FulfillmentOption.SageMakerModelFulfillmentOptionMember
  | FulfillmentOption.$UnknownMember;

/**
 * @public
 */
export namespace FulfillmentOption {
  /**
   * An Amazon Machine Image (AMI) fulfillment option for Amazon Elastic Compute Cloud (Amazon EC2) deployment.
   *
   * @public
   */
  export interface AmazonMachineImageFulfillmentOptionMember {
    amazonMachineImageFulfillmentOption: AmazonMachineImageFulfillmentOption;
    apiFulfillmentOption?: never;
    cloudFormationFulfillmentOption?: never;
    containerFulfillmentOption?: never;
    helmFulfillmentOption?: never;
    eksAddOnFulfillmentOption?: never;
    ec2ImageBuilderComponentFulfillmentOption?: never;
    dataExchangeFulfillmentOption?: never;
    professionalServicesFulfillmentOption?: never;
    saasFulfillmentOption?: never;
    sageMakerAlgorithmFulfillmentOption?: never;
    sageMakerModelFulfillmentOption?: never;
    rtbModuleFulfillmentOption?: never;
    ecrPublicFulfillmentOption?: never;
    dataAsAServiceFulfillmentOption?: never;
    awsVpcSseConnectFulfillmentOption?: never;
    $unknown?: never;
  }

  /**
   * An API-based fulfillment option for programmatic integration.
   *
   * @public
   */
  export interface ApiFulfillmentOptionMember {
    amazonMachineImageFulfillmentOption?: never;
    apiFulfillmentOption: ApiFulfillmentOption;
    cloudFormationFulfillmentOption?: never;
    containerFulfillmentOption?: never;
    helmFulfillmentOption?: never;
    eksAddOnFulfillmentOption?: never;
    ec2ImageBuilderComponentFulfillmentOption?: never;
    dataExchangeFulfillmentOption?: never;
    professionalServicesFulfillmentOption?: never;
    saasFulfillmentOption?: never;
    sageMakerAlgorithmFulfillmentOption?: never;
    sageMakerModelFulfillmentOption?: never;
    rtbModuleFulfillmentOption?: never;
    ecrPublicFulfillmentOption?: never;
    dataAsAServiceFulfillmentOption?: never;
    awsVpcSseConnectFulfillmentOption?: never;
    $unknown?: never;
  }

  /**
   * An AWS CloudFormation template fulfillment option for infrastructure deployment.
   *
   * @public
   */
  export interface CloudFormationFulfillmentOptionMember {
    amazonMachineImageFulfillmentOption?: never;
    apiFulfillmentOption?: never;
    cloudFormationFulfillmentOption: CloudFormationFulfillmentOption;
    containerFulfillmentOption?: never;
    helmFulfillmentOption?: never;
    eksAddOnFulfillmentOption?: never;
    ec2ImageBuilderComponentFulfillmentOption?: never;
    dataExchangeFulfillmentOption?: never;
    professionalServicesFulfillmentOption?: never;
    saasFulfillmentOption?: never;
    sageMakerAlgorithmFulfillmentOption?: never;
    sageMakerModelFulfillmentOption?: never;
    rtbModuleFulfillmentOption?: never;
    ecrPublicFulfillmentOption?: never;
    dataAsAServiceFulfillmentOption?: never;
    awsVpcSseConnectFulfillmentOption?: never;
    $unknown?: never;
  }

  /**
   * A container image fulfillment option for container-based deployment.
   *
   * @public
   */
  export interface ContainerFulfillmentOptionMember {
    amazonMachineImageFulfillmentOption?: never;
    apiFulfillmentOption?: never;
    cloudFormationFulfillmentOption?: never;
    containerFulfillmentOption: ContainerFulfillmentOption;
    helmFulfillmentOption?: never;
    eksAddOnFulfillmentOption?: never;
    ec2ImageBuilderComponentFulfillmentOption?: never;
    dataExchangeFulfillmentOption?: never;
    professionalServicesFulfillmentOption?: never;
    saasFulfillmentOption?: never;
    sageMakerAlgorithmFulfillmentOption?: never;
    sageMakerModelFulfillmentOption?: never;
    rtbModuleFulfillmentOption?: never;
    ecrPublicFulfillmentOption?: never;
    dataAsAServiceFulfillmentOption?: never;
    awsVpcSseConnectFulfillmentOption?: never;
    $unknown?: never;
  }

  /**
   * A Helm chart fulfillment option for Kubernetes deployment.
   *
   * @public
   */
  export interface HelmFulfillmentOptionMember {
    amazonMachineImageFulfillmentOption?: never;
    apiFulfillmentOption?: never;
    cloudFormationFulfillmentOption?: never;
    containerFulfillmentOption?: never;
    helmFulfillmentOption: HelmFulfillmentOption;
    eksAddOnFulfillmentOption?: never;
    ec2ImageBuilderComponentFulfillmentOption?: never;
    dataExchangeFulfillmentOption?: never;
    professionalServicesFulfillmentOption?: never;
    saasFulfillmentOption?: never;
    sageMakerAlgorithmFulfillmentOption?: never;
    sageMakerModelFulfillmentOption?: never;
    rtbModuleFulfillmentOption?: never;
    ecrPublicFulfillmentOption?: never;
    dataAsAServiceFulfillmentOption?: never;
    awsVpcSseConnectFulfillmentOption?: never;
    $unknown?: never;
  }

  /**
   * An Amazon EKS add-on fulfillment option.
   *
   * @public
   */
  export interface EksAddOnFulfillmentOptionMember {
    amazonMachineImageFulfillmentOption?: never;
    apiFulfillmentOption?: never;
    cloudFormationFulfillmentOption?: never;
    containerFulfillmentOption?: never;
    helmFulfillmentOption?: never;
    eksAddOnFulfillmentOption: EksAddOnFulfillmentOption;
    ec2ImageBuilderComponentFulfillmentOption?: never;
    dataExchangeFulfillmentOption?: never;
    professionalServicesFulfillmentOption?: never;
    saasFulfillmentOption?: never;
    sageMakerAlgorithmFulfillmentOption?: never;
    sageMakerModelFulfillmentOption?: never;
    rtbModuleFulfillmentOption?: never;
    ecrPublicFulfillmentOption?: never;
    dataAsAServiceFulfillmentOption?: never;
    awsVpcSseConnectFulfillmentOption?: never;
    $unknown?: never;
  }

  /**
   * An Amazon Elastic Compute Cloud (Amazon EC2) Image Builder component fulfillment option.
   *
   * @public
   */
  export interface Ec2ImageBuilderComponentFulfillmentOptionMember {
    amazonMachineImageFulfillmentOption?: never;
    apiFulfillmentOption?: never;
    cloudFormationFulfillmentOption?: never;
    containerFulfillmentOption?: never;
    helmFulfillmentOption?: never;
    eksAddOnFulfillmentOption?: never;
    ec2ImageBuilderComponentFulfillmentOption: Ec2ImageBuilderComponentFulfillmentOption;
    dataExchangeFulfillmentOption?: never;
    professionalServicesFulfillmentOption?: never;
    saasFulfillmentOption?: never;
    sageMakerAlgorithmFulfillmentOption?: never;
    sageMakerModelFulfillmentOption?: never;
    rtbModuleFulfillmentOption?: never;
    ecrPublicFulfillmentOption?: never;
    dataAsAServiceFulfillmentOption?: never;
    awsVpcSseConnectFulfillmentOption?: never;
    $unknown?: never;
  }

  /**
   * An AWS Data Exchange fulfillment option for data set delivery.
   *
   * @public
   */
  export interface DataExchangeFulfillmentOptionMember {
    amazonMachineImageFulfillmentOption?: never;
    apiFulfillmentOption?: never;
    cloudFormationFulfillmentOption?: never;
    containerFulfillmentOption?: never;
    helmFulfillmentOption?: never;
    eksAddOnFulfillmentOption?: never;
    ec2ImageBuilderComponentFulfillmentOption?: never;
    dataExchangeFulfillmentOption: DataExchangeFulfillmentOption;
    professionalServicesFulfillmentOption?: never;
    saasFulfillmentOption?: never;
    sageMakerAlgorithmFulfillmentOption?: never;
    sageMakerModelFulfillmentOption?: never;
    rtbModuleFulfillmentOption?: never;
    ecrPublicFulfillmentOption?: never;
    dataAsAServiceFulfillmentOption?: never;
    awsVpcSseConnectFulfillmentOption?: never;
    $unknown?: never;
  }

  /**
   * A professional services fulfillment option.
   *
   * @public
   */
  export interface ProfessionalServicesFulfillmentOptionMember {
    amazonMachineImageFulfillmentOption?: never;
    apiFulfillmentOption?: never;
    cloudFormationFulfillmentOption?: never;
    containerFulfillmentOption?: never;
    helmFulfillmentOption?: never;
    eksAddOnFulfillmentOption?: never;
    ec2ImageBuilderComponentFulfillmentOption?: never;
    dataExchangeFulfillmentOption?: never;
    professionalServicesFulfillmentOption: ProfessionalServicesFulfillmentOption;
    saasFulfillmentOption?: never;
    sageMakerAlgorithmFulfillmentOption?: never;
    sageMakerModelFulfillmentOption?: never;
    rtbModuleFulfillmentOption?: never;
    ecrPublicFulfillmentOption?: never;
    dataAsAServiceFulfillmentOption?: never;
    awsVpcSseConnectFulfillmentOption?: never;
    $unknown?: never;
  }

  /**
   * A Software as a Service (SaaS) fulfillment option.
   *
   * @public
   */
  export interface SaasFulfillmentOptionMember {
    amazonMachineImageFulfillmentOption?: never;
    apiFulfillmentOption?: never;
    cloudFormationFulfillmentOption?: never;
    containerFulfillmentOption?: never;
    helmFulfillmentOption?: never;
    eksAddOnFulfillmentOption?: never;
    ec2ImageBuilderComponentFulfillmentOption?: never;
    dataExchangeFulfillmentOption?: never;
    professionalServicesFulfillmentOption?: never;
    saasFulfillmentOption: SaasFulfillmentOption;
    sageMakerAlgorithmFulfillmentOption?: never;
    sageMakerModelFulfillmentOption?: never;
    rtbModuleFulfillmentOption?: never;
    ecrPublicFulfillmentOption?: never;
    dataAsAServiceFulfillmentOption?: never;
    awsVpcSseConnectFulfillmentOption?: never;
    $unknown?: never;
  }

  /**
   * An Amazon SageMaker algorithm fulfillment option.
   *
   * @public
   */
  export interface SageMakerAlgorithmFulfillmentOptionMember {
    amazonMachineImageFulfillmentOption?: never;
    apiFulfillmentOption?: never;
    cloudFormationFulfillmentOption?: never;
    containerFulfillmentOption?: never;
    helmFulfillmentOption?: never;
    eksAddOnFulfillmentOption?: never;
    ec2ImageBuilderComponentFulfillmentOption?: never;
    dataExchangeFulfillmentOption?: never;
    professionalServicesFulfillmentOption?: never;
    saasFulfillmentOption?: never;
    sageMakerAlgorithmFulfillmentOption: SageMakerAlgorithmFulfillmentOption;
    sageMakerModelFulfillmentOption?: never;
    rtbModuleFulfillmentOption?: never;
    ecrPublicFulfillmentOption?: never;
    dataAsAServiceFulfillmentOption?: never;
    awsVpcSseConnectFulfillmentOption?: never;
    $unknown?: never;
  }

  /**
   * An Amazon SageMaker model fulfillment option.
   *
   * @public
   */
  export interface SageMakerModelFulfillmentOptionMember {
    amazonMachineImageFulfillmentOption?: never;
    apiFulfillmentOption?: never;
    cloudFormationFulfillmentOption?: never;
    containerFulfillmentOption?: never;
    helmFulfillmentOption?: never;
    eksAddOnFulfillmentOption?: never;
    ec2ImageBuilderComponentFulfillmentOption?: never;
    dataExchangeFulfillmentOption?: never;
    professionalServicesFulfillmentOption?: never;
    saasFulfillmentOption?: never;
    sageMakerAlgorithmFulfillmentOption?: never;
    sageMakerModelFulfillmentOption: SageMakerModelFulfillmentOption;
    rtbModuleFulfillmentOption?: never;
    ecrPublicFulfillmentOption?: never;
    dataAsAServiceFulfillmentOption?: never;
    awsVpcSseConnectFulfillmentOption?: never;
    $unknown?: never;
  }

  /**
   * An AWS RTB Fabric Module fulfillment option for a module that you attach to your AWS RTB Fabric links.
   *
   * @public
   */
  export interface RtbModuleFulfillmentOptionMember {
    amazonMachineImageFulfillmentOption?: never;
    apiFulfillmentOption?: never;
    cloudFormationFulfillmentOption?: never;
    containerFulfillmentOption?: never;
    helmFulfillmentOption?: never;
    eksAddOnFulfillmentOption?: never;
    ec2ImageBuilderComponentFulfillmentOption?: never;
    dataExchangeFulfillmentOption?: never;
    professionalServicesFulfillmentOption?: never;
    saasFulfillmentOption?: never;
    sageMakerAlgorithmFulfillmentOption?: never;
    sageMakerModelFulfillmentOption?: never;
    rtbModuleFulfillmentOption: RtbModuleFulfillmentOption;
    ecrPublicFulfillmentOption?: never;
    dataAsAServiceFulfillmentOption?: never;
    awsVpcSseConnectFulfillmentOption?: never;
    $unknown?: never;
  }

  /**
   * An Amazon ECR Public fulfillment option for container images that you pull from Amazon ECR Public.
   *
   * @public
   */
  export interface EcrPublicFulfillmentOptionMember {
    amazonMachineImageFulfillmentOption?: never;
    apiFulfillmentOption?: never;
    cloudFormationFulfillmentOption?: never;
    containerFulfillmentOption?: never;
    helmFulfillmentOption?: never;
    eksAddOnFulfillmentOption?: never;
    ec2ImageBuilderComponentFulfillmentOption?: never;
    dataExchangeFulfillmentOption?: never;
    professionalServicesFulfillmentOption?: never;
    saasFulfillmentOption?: never;
    sageMakerAlgorithmFulfillmentOption?: never;
    sageMakerModelFulfillmentOption?: never;
    rtbModuleFulfillmentOption?: never;
    ecrPublicFulfillmentOption: EcrPublicFulfillmentOption;
    dataAsAServiceFulfillmentOption?: never;
    awsVpcSseConnectFulfillmentOption?: never;
    $unknown?: never;
  }

  /**
   * A Data as a Service fulfillment option for data that the seller delivers to you as a service.
   *
   * @public
   */
  export interface DataAsAServiceFulfillmentOptionMember {
    amazonMachineImageFulfillmentOption?: never;
    apiFulfillmentOption?: never;
    cloudFormationFulfillmentOption?: never;
    containerFulfillmentOption?: never;
    helmFulfillmentOption?: never;
    eksAddOnFulfillmentOption?: never;
    ec2ImageBuilderComponentFulfillmentOption?: never;
    dataExchangeFulfillmentOption?: never;
    professionalServicesFulfillmentOption?: never;
    saasFulfillmentOption?: never;
    sageMakerAlgorithmFulfillmentOption?: never;
    sageMakerModelFulfillmentOption?: never;
    rtbModuleFulfillmentOption?: never;
    ecrPublicFulfillmentOption?: never;
    dataAsAServiceFulfillmentOption: DataAsAServiceFulfillmentOption;
    awsVpcSseConnectFulfillmentOption?: never;
    $unknown?: never;
  }

  /**
   * An AWS VPC SSE Connect fulfillment option.
   *
   * @public
   */
  export interface AwsVpcSseConnectFulfillmentOptionMember {
    amazonMachineImageFulfillmentOption?: never;
    apiFulfillmentOption?: never;
    cloudFormationFulfillmentOption?: never;
    containerFulfillmentOption?: never;
    helmFulfillmentOption?: never;
    eksAddOnFulfillmentOption?: never;
    ec2ImageBuilderComponentFulfillmentOption?: never;
    dataExchangeFulfillmentOption?: never;
    professionalServicesFulfillmentOption?: never;
    saasFulfillmentOption?: never;
    sageMakerAlgorithmFulfillmentOption?: never;
    sageMakerModelFulfillmentOption?: never;
    rtbModuleFulfillmentOption?: never;
    ecrPublicFulfillmentOption?: never;
    dataAsAServiceFulfillmentOption?: never;
    awsVpcSseConnectFulfillmentOption: AwsVpcSseConnectFulfillmentOption;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    amazonMachineImageFulfillmentOption?: never;
    apiFulfillmentOption?: never;
    cloudFormationFulfillmentOption?: never;
    containerFulfillmentOption?: never;
    helmFulfillmentOption?: never;
    eksAddOnFulfillmentOption?: never;
    ec2ImageBuilderComponentFulfillmentOption?: never;
    dataExchangeFulfillmentOption?: never;
    professionalServicesFulfillmentOption?: never;
    saasFulfillmentOption?: never;
    sageMakerAlgorithmFulfillmentOption?: never;
    sageMakerModelFulfillmentOption?: never;
    rtbModuleFulfillmentOption?: never;
    ecrPublicFulfillmentOption?: never;
    dataAsAServiceFulfillmentOption?: never;
    awsVpcSseConnectFulfillmentOption?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    amazonMachineImageFulfillmentOption: (value: AmazonMachineImageFulfillmentOption) => T;
    apiFulfillmentOption: (value: ApiFulfillmentOption) => T;
    cloudFormationFulfillmentOption: (value: CloudFormationFulfillmentOption) => T;
    containerFulfillmentOption: (value: ContainerFulfillmentOption) => T;
    helmFulfillmentOption: (value: HelmFulfillmentOption) => T;
    eksAddOnFulfillmentOption: (value: EksAddOnFulfillmentOption) => T;
    ec2ImageBuilderComponentFulfillmentOption: (value: Ec2ImageBuilderComponentFulfillmentOption) => T;
    dataExchangeFulfillmentOption: (value: DataExchangeFulfillmentOption) => T;
    professionalServicesFulfillmentOption: (value: ProfessionalServicesFulfillmentOption) => T;
    saasFulfillmentOption: (value: SaasFulfillmentOption) => T;
    sageMakerAlgorithmFulfillmentOption: (value: SageMakerAlgorithmFulfillmentOption) => T;
    sageMakerModelFulfillmentOption: (value: SageMakerModelFulfillmentOption) => T;
    rtbModuleFulfillmentOption: (value: RtbModuleFulfillmentOption) => T;
    ecrPublicFulfillmentOption: (value: EcrPublicFulfillmentOption) => T;
    dataAsAServiceFulfillmentOption: (value: DataAsAServiceFulfillmentOption) => T;
    awsVpcSseConnectFulfillmentOption: (value: AwsVpcSseConnectFulfillmentOption) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface ListFulfillmentOptionsOutput {
  /**
   * A Best Current Practice 47 (BCP 47) language tag or comma-separated priority list of language tags that specifies the preferred locale
   * for response content. The field accepts a maximum of two language tags.
   *
   * The service resolves a locale string to the nearest supported locale. A locale string can contain the following tags:
   *
   * - **Preferred locale** (first tag) – The locale you want the service to return content in.
   * - **Fallback locale** (optional, second tag) – The service default locale (`en-US` or `en`). The service returns content in this locale
   *   when translated content for the preferred locale is unavailable.
   *
   * The field is optional. If you omit this field or set it to null, the service returns content in the default locale (`en-US`).
   *
   * The service supports the following locales:
   *
   * - **en-US**
   *
   *   English (service default, also resolves from `en`)
   *
   * - **fr**
   *
   *   French
   *
   * - **es**
   *
   *   Spanish
   *
   * - **ko**
   *
   *   Korean
   *
   * - **ja**
   *
   *   Japanese
   *
   * The fallback behavior is as follows:
   *
   * - If translated content for the preferred locale is unavailable, the service returns content in the default locale.
   * - If the preferred locale is not supported and you provide no fallback, the service returns a `ValidationException`.
   * - If you provide an unsupported locale with the default locale as fallback (for example, `xx, en-US`), the service returns content in
   *   the default locale.
   *
   * The `locale` field in Get API responses indicates the locale of the returned content. You can use this field to determine whether the
   * response contains content in the requested locale or the default locale.
   *
   * The following examples show how the field works:
   *
   * - **fr**
   *
   *   Request French content. If unavailable, falls back to `en-US`.
   *
   * - **fr, en-US**
   *
   *   Request French content with explicit fallback to English.
   *
   * - **en-US**
   *
   *   Request content in the default locale.
   *
   * @public
   */
  locale?: string | undefined;

  /**
   * The fulfillment options available for the product. Each option describes how you can deploy or access the product.
   *
   * @public
   */
  fulfillmentOptions: FulfillmentOption[] | undefined;

  /**
   * If the service returns `nextToken`, more results are available. The value of `nextToken` is a unique pagination token for each page.
   * Make the call again with the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token
   * expires after 24 hours. An expired pagination token returns a `ValidationException`.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Contains the listing and attribute types to retrieve.
 *
 * @public
 */
export interface ListListingAttributesInput {
  /**
   * The preferred locale for response content, as a Best Current Practice 47 (BCP 47) language tag or a comma-separated priority list of
   * language tags. See `Locale` for supported values, constraints, fallback behavior, and the default locale. If you omit this field, the
   * service returns content in the default locale.
   *
   * @public
   */
  locale?: string | undefined;

  /**
   * The unique identifier of the listing whose attributes are requested.
   *
   * @public
   */
  listingId: string | undefined;

  /**
   * The attribute types to retrieve. Specify one or more of the following values:
   *
   * - **CASE_STUDY**
   *
   *   Case studies associated with the listing.
   *
   * - **SPECIALIZATION_DETAIL**
   *
   *   Specializations earned for the listing.
   *
   * - **TRUST_CENTER_CERTIFICATION**
   *
   *   Trust center certifications associated with the listing.
   *
   * - **TRUST_CENTER_CONTROL**
   *
   *   Trust center controls associated with the listing.
   *
   * - **TRUST_CENTER_DOCUMENT**
   *
   *   Trust center documents associated with the listing.
   *
   * - **TRUST_CENTER_FAQ**
   *
   *   The trust center FAQ associated with the listing.
   *
   * - **TRUST_CENTER_SOURCE**
   *
   *   Trust center sources associated with the listing.
   *
   * - **TRUST_CENTER_UPDATE**
   *
   *   Trust center updates associated with the listing.
   *
   * The order of these values does not control the order of attribute types in the response.
   *
   * @public
   */
  attributeTypes: ListingAttributeType[] | undefined;

  /**
   * The maximum number of attributes to return in each call. If you omit this field, the default is 25. Use `nextToken` to retrieve the
   * next page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * If the service returns `nextToken`, more results are available. The value of `nextToken` is a unique pagination token for each page.
   * Make the call again with the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token
   * expires after 24 hours. An expired pagination token returns a `ValidationException`.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Key implementation dates for a case study.
 *
 * @public
 */
export interface EngagementDates {
  /**
   * The implementation start date.
   *
   * @public
   */
  startDate: Date | undefined;

  /**
   * The implementation completion date. The service omits this field for an engagement in progress.
   *
   * @public
   */
  completionDate?: Date | undefined;
}

/**
 * A resource that a case study cites, such as supporting documentation or a web page.
 *
 * @public
 */
export interface CaseStudyResource {
  /**
   * The format of the resource value.
   *
   * @public
   */
  contentType: ResourceContentType | undefined;

  /**
   * The resource value, such as a URL.
   *
   * @public
   */
  value: string | undefined;

  /**
   * The resource name displayed to you.
   *
   * @public
   */
  displayName?: string | undefined;

  /**
   * The type of case study resource.
   *
   * @public
   */
  resourceType: CaseStudyResourceType | undefined;
}

/**
 * A case study associated with a listing.
 *
 * @public
 */
export interface CaseStudy {
  /**
   * The unique identifier of the case study.
   *
   * @public
   */
  caseStudyId: string | undefined;

  /**
   * The case study name displayed to you.
   *
   * @public
   */
  caseStudyName: string | undefined;

  /**
   * A brief value proposition for the case study.
   *
   * @public
   */
  shortDescription: string | undefined;

  /**
   * The key implementation dates for the engagement.
   *
   * @public
   */
  engagementDates?: EngagementDates | undefined;

  /**
   * The business challenge that the engagement addresses.
   *
   * @public
   */
  challenge?: string | undefined;

  /**
   * How the partner resolved the challenge.
   *
   * @public
   */
  resolution?: string | undefined;

  /**
   * The implementation approach used for the engagement.
   *
   * @public
   */
  implementationApproach?: string | undefined;

  /**
   * The results and outcomes achieved by the engagement.
   *
   * @public
   */
  outcome?: string | undefined;

  /**
   * Resources related to the case study.
   *
   * @public
   */
  resources?: CaseStudyResource[] | undefined;
}

/**
 * Describes a specialization type with its display information.
 *
 * @public
 */
export interface SpecializationTypeDetail {
  /**
   * The specialization type.
   *
   * @public
   */
  specializationType: SpecializationType | undefined;

  /**
   * The name of the specialization type displayed to you.
   *
   * @public
   */
  displayName: string | undefined;
}

/**
 * A specialization earned for the listing, such as an AWS Competency.
 *
 * @public
 */
export interface Specialization {
  /**
   * The unique identifier of the specialization.
   *
   * @public
   */
  specializationId: string | undefined;

  /**
   * The name of the specialization displayed to you.
   *
   * @public
   */
  specializationName: string | undefined;

  /**
   * A description of the specialization displayed to you.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The types that categorize this specialization.
   *
   * @public
   */
  specializationTypes: SpecializationTypeDetail[] | undefined;

  /**
   * The identifiers of the case studies that this specialization cites. Retrieve the case studies with the `CASE_STUDY` attribute type.
   *
   * @public
   */
  caseStudyIds?: string[] | undefined;
}

/**
 * A category under a specialization that the listing earned.
 *
 * @public
 */
export interface SpecializationCategory {
  /**
   * The unique identifier of the category.
   *
   * @public
   */
  specializationCategoryId: string | undefined;

  /**
   * The name of the category displayed to you.
   *
   * @public
   */
  specializationCategoryName: string | undefined;

  /**
   * The identifier of the parent specialization.
   *
   * @public
   */
  parentSpecializationId: string | undefined;
}

/**
 * A specialization result for a listing. Exactly one member is set: a specialization or a category under one.
 *
 * @public
 */
export type SpecializationDetail =
  | SpecializationDetail.SpecializationMember
  | SpecializationDetail.SpecializationCategoryMember
  | SpecializationDetail.$UnknownMember;

/**
 * @public
 */
export namespace SpecializationDetail {
  /**
   * A specialization earned for the listing.
   *
   * @public
   */
  export interface SpecializationMember {
    specialization: Specialization;
    specializationCategory?: never;
    $unknown?: never;
  }

  /**
   * A category under a specialization that the listing earned.
   *
   * @public
   */
  export interface SpecializationCategoryMember {
    specialization?: never;
    specializationCategory: SpecializationCategory;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    specialization?: never;
    specializationCategory?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    specialization: (value: Specialization) => T;
    specializationCategory: (value: SpecializationCategory) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * A trust center certification associated with a listing.
 *
 * @public
 */
export interface TrustCenterCertificationAttribute {
  /**
   * The certification type. The set of values is open and can include provider-defined certifications.
   *
   * @public
   */
  certificationType: string | undefined;

  /**
   * The authoritative certification name displayed to you.
   *
   * @public
   */
  displayName: string | undefined;

  /**
   * The URL of the certification logo.
   *
   * @public
   */
  logoUrl: string | undefined;
}

/**
 * A control that a trust center publishes.
 *
 * @public
 */
export interface TrustCenterControl {
  /**
   * The name of the control.
   *
   * @public
   */
  name: string | undefined;

  /**
   * A description of the control.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The trust center domains to which the control applies.
   *
   * @public
   */
  domains: TrustCenterControlDomain[] | undefined;
}

/**
 * A trust center document associated with a listing.
 *
 * @public
 */
export interface TrustCenterDocumentAttribute {
  /**
   * The format of the document resource value.
   *
   * @public
   */
  contentType: ResourceContentType | undefined;

  /**
   * The URL used to download, view, or request access to the document.
   *
   * @public
   */
  value: string | undefined;

  /**
   * The document name displayed to you.
   *
   * @public
   */
  displayName?: string | undefined;

  /**
   * The subject area of the document.
   *
   * @public
   */
  subjectArea?: string | undefined;

  /**
   * How the document can be accessed.
   *
   * @public
   */
  accessType: TrustCenterDocumentAccessType | undefined;
}

/**
 * A frequently asked question that a trust center publishes.
 *
 * @public
 */
export interface TrustCenterFaqAttribute {
  /**
   * The question.
   *
   * @public
   */
  question: string | undefined;

  /**
   * The answer.
   *
   * @public
   */
  answer: string | undefined;

  /**
   * The subject area of the question.
   *
   * @public
   */
  subjectArea?: string | undefined;
}

/**
 * A source of trust center information.
 *
 * @public
 */
export interface TrustCenterSource {
  /**
   * The format of the trust center source value.
   *
   * @public
   */
  contentType: ResourceContentType | undefined;

  /**
   * The URL of the trust center.
   *
   * @public
   */
  value: string | undefined;

  /**
   * The trust center provider name displayed to you.
   *
   * @public
   */
  displayName?: string | undefined;

  /**
   * The provider hosting the trust center.
   *
   * @public
   */
  provider: TrustCenterProvider | undefined;
}

/**
 * An update that a trust center publishes.
 *
 * @public
 */
export interface TrustCenterUpdateAttribute {
  /**
   * The update title.
   *
   * @public
   */
  title: string | undefined;

  /**
   * The update description.
   *
   * @public
   */
  description: string | undefined;

  /**
   * The time when the update was published.
   *
   * @public
   */
  publishedTime: Date | undefined;
}

/**
 * An attribute associated with a listing. Each entry contains one attribute type.
 *
 * @public
 */
export type ListingAttributeResults =
  | ListingAttributeResults.CaseStudyMember
  | ListingAttributeResults.SpecializationDetailMember
  | ListingAttributeResults.TrustCenterCertificationMember
  | ListingAttributeResults.TrustCenterControlMember
  | ListingAttributeResults.TrustCenterDocumentMember
  | ListingAttributeResults.TrustCenterFaqMember
  | ListingAttributeResults.TrustCenterSourceMember
  | ListingAttributeResults.TrustCenterUpdateMember
  | ListingAttributeResults.$UnknownMember;

/**
 * @public
 */
export namespace ListingAttributeResults {
  /**
   * A case study associated with the listing.
   *
   * @public
   */
  export interface CaseStudyMember {
    caseStudy: CaseStudy;
    specializationDetail?: never;
    trustCenterSource?: never;
    trustCenterCertification?: never;
    trustCenterDocument?: never;
    trustCenterControl?: never;
    trustCenterFaq?: never;
    trustCenterUpdate?: never;
    $unknown?: never;
  }

  /**
   * A specialization earned for the listing. Each result is either a specialization or a category under a specialization.
   *
   * @public
   */
  export interface SpecializationDetailMember {
    caseStudy?: never;
    specializationDetail: SpecializationDetail;
    trustCenterSource?: never;
    trustCenterCertification?: never;
    trustCenterDocument?: never;
    trustCenterControl?: never;
    trustCenterFaq?: never;
    trustCenterUpdate?: never;
    $unknown?: never;
  }

  /**
   * A trust center source associated with the listing.
   *
   * @public
   */
  export interface TrustCenterSourceMember {
    caseStudy?: never;
    specializationDetail?: never;
    trustCenterSource: TrustCenterSource;
    trustCenterCertification?: never;
    trustCenterDocument?: never;
    trustCenterControl?: never;
    trustCenterFaq?: never;
    trustCenterUpdate?: never;
    $unknown?: never;
  }

  /**
   * A trust center certification associated with the listing.
   *
   * @public
   */
  export interface TrustCenterCertificationMember {
    caseStudy?: never;
    specializationDetail?: never;
    trustCenterSource?: never;
    trustCenterCertification: TrustCenterCertificationAttribute;
    trustCenterDocument?: never;
    trustCenterControl?: never;
    trustCenterFaq?: never;
    trustCenterUpdate?: never;
    $unknown?: never;
  }

  /**
   * A trust center document associated with the listing.
   *
   * @public
   */
  export interface TrustCenterDocumentMember {
    caseStudy?: never;
    specializationDetail?: never;
    trustCenterSource?: never;
    trustCenterCertification?: never;
    trustCenterDocument: TrustCenterDocumentAttribute;
    trustCenterControl?: never;
    trustCenterFaq?: never;
    trustCenterUpdate?: never;
    $unknown?: never;
  }

  /**
   * A trust center control associated with the listing.
   *
   * @public
   */
  export interface TrustCenterControlMember {
    caseStudy?: never;
    specializationDetail?: never;
    trustCenterSource?: never;
    trustCenterCertification?: never;
    trustCenterDocument?: never;
    trustCenterControl: TrustCenterControl;
    trustCenterFaq?: never;
    trustCenterUpdate?: never;
    $unknown?: never;
  }

  /**
   * A trust center frequently asked question associated with the listing.
   *
   * @public
   */
  export interface TrustCenterFaqMember {
    caseStudy?: never;
    specializationDetail?: never;
    trustCenterSource?: never;
    trustCenterCertification?: never;
    trustCenterDocument?: never;
    trustCenterControl?: never;
    trustCenterFaq: TrustCenterFaqAttribute;
    trustCenterUpdate?: never;
    $unknown?: never;
  }

  /**
   * A trust center update associated with the listing.
   *
   * @public
   */
  export interface TrustCenterUpdateMember {
    caseStudy?: never;
    specializationDetail?: never;
    trustCenterSource?: never;
    trustCenterCertification?: never;
    trustCenterDocument?: never;
    trustCenterControl?: never;
    trustCenterFaq?: never;
    trustCenterUpdate: TrustCenterUpdateAttribute;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    caseStudy?: never;
    specializationDetail?: never;
    trustCenterSource?: never;
    trustCenterCertification?: never;
    trustCenterDocument?: never;
    trustCenterControl?: never;
    trustCenterFaq?: never;
    trustCenterUpdate?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    caseStudy: (value: CaseStudy) => T;
    specializationDetail: (value: SpecializationDetail) => T;
    trustCenterSource: (value: TrustCenterSource) => T;
    trustCenterCertification: (value: TrustCenterCertificationAttribute) => T;
    trustCenterDocument: (value: TrustCenterDocumentAttribute) => T;
    trustCenterControl: (value: TrustCenterControl) => T;
    trustCenterFaq: (value: TrustCenterFaqAttribute) => T;
    trustCenterUpdate: (value: TrustCenterUpdateAttribute) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Contains the requested listing attributes and pagination information.
 *
 * @public
 */
export interface ListListingAttributesOutput {
  /**
   * The locale of the returned content. See `Locale` for details.
   *
   * @public
   */
  locale?: string | undefined;

  /**
   * The requested attributes. Each entry contains one attribute type.
   *
   * The order of attribute types in this list is not guaranteed.
   *
   * @public
   */
  listingAttributes: ListingAttributeResults[] | undefined;

  /**
   * If the service returns `nextToken`, more results are available. The value of `nextToken` is a unique pagination token for each page.
   * Make the call again with the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token
   * expires after 24 hours. An expired pagination token returns a `ValidationException`.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A filter used to narrow purchase option results by product, seller, type, visibility, or availability.
 *
 * @public
 */
export interface PurchaseOptionFilter {
  /**
   * The type of filter to apply. This field has one of the following values:
   *
   * - **AVAILABILITY_STATUS**
   *
   *   Filters by whether the purchase option is available or expired.
   *
   * - **PRODUCT_ID**
   *
   *   Filters by product.
   *
   * - **PURCHASE_OPTION_TYPE**
   *
   *   Filters by offer, offer set, or principal offer.
   *
   * - **SELLER_OF_RECORD_PROFILE_ID**
   *
   *   Filters by seller.
   *
   * - **VISIBILITY_SCOPE**
   *
   *   Filters by visibility.
   *
   * See `filterValues` for the values that each type accepts.
   *
   * @public
   */
  filterType: PurchaseOptionFilterType | undefined;

  /**
   * The values to filter by. Supported values depend on `filterType`:
   *
   * - **AVAILABILITY_STATUS**
   *
   *   One or more availability statuses to filter by: `AVAILABLE` or `EXPIRED`.
   *
   * - **PRODUCT_ID**
   *
   *   One or more product identifiers to filter by.
   *
   * - **PURCHASE_OPTION_TYPE**
   *
   *   One or more purchase option types to filter by: `OFFER`, `OFFERSET`, or `PRINCIPAL_OFFER`.
   *
   * - **SELLER_OF_RECORD_PROFILE_ID**
   *
   *   One or more seller profile identifiers to filter by.
   *
   * - **VISIBILITY_SCOPE**
   *
   *   The visibility scope to filter by: `PRIVATE`.
   *
   * To retrieve private offers and offer sets visible to you, use `VISIBILITY_SCOPE` with `PRIVATE`. Within one filter, a result matches if
   * it has any of the values.
   *
   * @public
   */
  filterValues: string[] | undefined;
}

/**
 * @public
 */
export interface ListPurchaseOptionsInput {
  /**
   * The preferred locale for response content, as a Best Current Practice 47 (BCP 47) language tag or a comma-separated priority list of
   * language tags. See `Locale` for supported values, constraints, fallback behavior, and the default locale. If you omit this field, the
   * service returns content in the default locale.
   *
   * @public
   */
  locale?: string | undefined;

  /**
   * Filters to narrow the results. A result must match every filter. Within one filter, a result matches if it has any of the values.
   *
   * @public
   */
  filters?: PurchaseOptionFilter[] | undefined;

  /**
   * The maximum number of purchase options to return in each call. If you omit this field, the default is 25. Use `nextToken` to retrieve
   * the next page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * If the service returns `nextToken`, more results are available. The value of `nextToken` is a unique pagination token for each page.
   * Make the call again with the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token
   * expires after 24 hours. An expired pagination token returns a `ValidationException`.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A product, offer, and optional offer set associated with a purchase option.
 *
 * @public
 */
export interface PurchaseOptionAssociatedEntity {
  /**
   * Information about the product associated with the purchase option.
   *
   * @public
   */
  product: ProductInformation | undefined;

  /**
   * Information about the offer associated with the purchase option.
   *
   * @public
   */
  offer: OfferInformation | undefined;

  /**
   * Information about the offer set, if the purchase option is part of a bundled offer set.
   *
   * @public
   */
  offerSet?: OfferSetInformation | undefined;
}

/**
 * Summary information about a purchase option (offer, offer set, or principal offer) available to you, including the seller and badges.
 *
 * @public
 */
export interface PurchaseOptionSummary {
  /**
   * The unique identifier of the purchase option.
   *
   * @public
   */
  purchaseOptionId: string | undefined;

  /**
   * The name of the catalog that the purchase option belongs to.
   *
   * @public
   */
  catalog: string | undefined;

  /**
   * The type of purchase option. This field has one of the following values:
   *
   * - **OFFER**
   *
   *   An offer for a single product.
   *
   * - **OFFERSET**
   *
   *   An offer set that bundles offers for several products.
   *
   * - **PRINCIPAL_OFFER**
   *
   *   An offer whose terms apply across multiple products.
   *
   * @public
   */
  purchaseOptionType: PurchaseOptionType | undefined;

  /**
   * The display name of the purchase option.
   *
   * @public
   */
  purchaseOptionName?: string | undefined;

  /**
   * The date and time when the purchase option became available to you.
   *
   * @public
   */
  availableFromTime?: Date | undefined;

  /**
   * The date and time when the purchase option expires and is no longer available for procurement.
   *
   * @public
   */
  expirationTime?: Date | undefined;

  /**
   * The entity responsible for selling the product under this purchase option.
   *
   * @public
   */
  sellerOfRecord: SellerInformation | undefined;

  /**
   * Badges indicating special attributes of the purchase option, such as private pricing or future-dated.
   *
   * @public
   */
  badges?: PurchaseOptionBadge[] | undefined;

  /**
   * The products, offers, and offer sets associated with this purchase option. For `PRINCIPAL_OFFER` purchase options, this list is empty.
   *
   * @public
   */
  associatedEntities: PurchaseOptionAssociatedEntity[] | undefined;
}

/**
 * @public
 */
export interface ListPurchaseOptionsOutput {
  /**
   * The purchase options available to you. Each option is an offer for a single product, an offer set spanning multiple products, or a
   * principal offer whose terms apply across multiple products.
   *
   * @public
   */
  purchaseOptions?: PurchaseOptionSummary[] | undefined;

  /**
   * If the service returns `nextToken`, more results are available. The value of `nextToken` is a unique pagination token for each page.
   * Make the call again with the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token
   * expires after 24 hours. An expired pagination token returns a `ValidationException`.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A filter used to narrow search results by attribute, such as category, pricing model, or fulfillment type.
 *
 * @public
 */
export interface SearchFilter {
  /**
   * The type of filter to apply. See `filterValues` for the supported types and their values.
   *
   * @public
   */
  filterType: SearchFilterType | undefined;

  /**
   * The values to filter by. Term filters accept multiple values, and a result matches if it has any of them. Range filters accept a single
   * value. For filter types that have a facet type of the same name, use `SearchFacets` to retrieve the available values. The supported
   * values for each `filterType` are as follows:
   *
   * - **CATEGORY**
   *
   *   One or more category identifiers. Matches listings in those categories.
   *
   * - **CERTIFICATES**
   *
   *   One or more certification identifiers, such as `ISO_27001` or `SOC2_TYPE_2`. Matches listings that hold those certifications.
   *
   * - **DEPLOYED_ON_AWS**
   *
   *   The single value `DEPLOYED_ON_AWS`. Matches listings whose products are deployed on AWS infrastructure.
   *
   * - **FULFILLMENT_OPTION_TYPE**
   *
   *   One or more fulfillment option types, such as `SAAS`, `AMAZON_MACHINE_IMAGE`, or `CONTAINER`. Matches listings that you can deploy or
   *   access in those ways.
   *
   * - **MAX_AVERAGE_CUSTOMER_RATING**
   *
   *   A single rating between `0.0` and `5.0`. Matches listings whose average customer rating is at or below that value.
   *
   * - **MIN_AVERAGE_CUSTOMER_RATING**
   *
   *   A single rating between `0.0` and `5.0`. Matches listings whose average customer rating is at or above that value.
   *
   * - **NUMBER_OF_PRODUCTS**
   *
   *   `SINGLE_PRODUCT` or `MULTI_PRODUCT`. Matches single-product listings or multi-product solutions.
   *
   * - **PAYMENT_PROTOCOL**
   *
   *   One or more `PaymentProtocolType` values, such as `X402`. Matches listings that support those payment protocols.
   *
   * - **PRICING_MODEL**
   *
   *   One or more of `BYOL`, `CONTRACT`, `FREE`, and `USAGE`. Matches listings with offers that use those pricing models.
   *
   * - **PRICING_UNIT**
   *
   *   One or more pricing units, such as `USERS`, `HOSTS`, or `REQUESTS`. Matches listings that bill by those units.
   *
   * - **PRODUCT_ID**
   *
   *   One or more product identifiers. Matches listings that contain those products.
   *
   * - **PUBLISHER**
   *
   *   One or more publisher identifiers. Matches listings from those sellers.
   *
   * - **SELLER_ENGAGEMENT**
   *
   *   One or more `SellerEngagementType` values, such as `BUY_NOW` or `REQUEST_FOR_DEMO`. Matches listings that offer those ways to engage
   *   with the seller.
   *
   * - **SPECIALIZATION**
   *
   *   One or more specialization identifiers. Matches listings that earned those specializations.
   *
   * - **SPECIALIZATION_CATEGORY**
   *
   *   One or more specialization category identifiers. Matches listings that earned a category under a specialization.
   *
   * - **TRUST_CENTER**
   *
   *   The single value `HAS_TRUST_CENTER`. Matches listings that have a trust center.
   *
   * @public
   */
  filterValues: string[] | undefined;
}

/**
 * @public
 */
export interface SearchFacetsInput {
  /**
   * The preferred locale for response content, as a Best Current Practice 47 (BCP 47) language tag or a comma-separated priority list of
   * language tags. See `Locale` for supported values, constraints, fallback behavior, and the default locale. If you omit this field, the
   * service returns content in the default locale.
   *
   * @public
   */
  locale?: string | undefined;

  /**
   * The search query text to filter listings before retrieving facets.
   *
   * @public
   */
  searchText?: string | undefined;

  /**
   * Filters to apply before retrieving facets. A result must match every filter. Within one filter, a result matches if it has any of the
   * values.
   *
   * @public
   */
  filters?: SearchFilter[] | undefined;

  /**
   * The facet types to retrieve. If you omit this field or leave it empty, the service returns all available facets. The values for each
   * facet type are as follows:
   *
   * - **AVERAGE_CUSTOMER_RATING**
   *
   *   Average customer ratings. To filter by rating, use `MIN_AVERAGE_CUSTOMER_RATING` and `MAX_AVERAGE_CUSTOMER_RATING`.
   *
   * - **CATEGORY**
   *
   *   Category identifiers.
   *
   * - **CERTIFICATES**
   *
   *   Certification identifiers, such as `ISO_27001` or `SOC2_TYPE_2`.
   *
   * - **DEPLOYED_ON_AWS**
   *
   *   The single value `DEPLOYED_ON_AWS`, for listings whose products are deployed on AWS infrastructure.
   *
   * - **FULFILLMENT_OPTION_TYPE**
   *
   *   Fulfillment option types, such as `SAAS`, `AMAZON_MACHINE_IMAGE`, or `CONTAINER`.
   *
   * - **NUMBER_OF_PRODUCTS**
   *
   *   `SINGLE_PRODUCT` for single-product listings and `MULTI_PRODUCT` for multi-product solutions.
   *
   * - **PAYMENT_PROTOCOL**
   *
   *   `PaymentProtocolType` values, such as `X402`.
   *
   * - **PRICING_MODEL**
   *
   *   Pricing models, such as `BYOL` or `USAGE`.
   *
   * - **PRICING_UNIT**
   *
   *   Pricing units, such as `USERS`, `HOSTS`, or `REQUESTS`.
   *
   * - **PUBLISHER**
   *
   *   Publisher identifiers.
   *
   * - **SELLER_ENGAGEMENT**
   *
   *   `SellerEngagementType` values, such as `BUY_NOW` or `REQUEST_FOR_DEMO`.
   *
   * - **SPECIALIZATION**
   *
   *   Specialization identifiers.
   *
   * - **SPECIALIZATION_CATEGORY**
   *
   *   Specialization category identifiers.
   *
   * - **TRUST_CENTER**
   *
   *   The single value `HAS_TRUST_CENTER`, for listings that have a trust center.
   *
   * @public
   */
  facetTypes?: SearchFacetType[] | undefined;

  /**
   * If the service returns `nextToken`, more results are available. The value of `nextToken` is a unique pagination token for each page.
   * Make the call again with the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token
   * expires after 24 hours. An expired pagination token returns a `ValidationException`.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A facet value with display information and a count of matching listings. Used to build filter and browse experiences.
 *
 * @public
 */
export interface ListingFacet {
  /**
   * The internal value used for filtering when passed back in a search filter.
   *
   * @public
   */
  value: string | undefined;

  /**
   * The human-readable name of the facet value, suitable for display in a user interface.
   *
   * @public
   */
  displayName: string | undefined;

  /**
   * The parent facet value for hierarchical facets, such as subcategories.
   *
   * @public
   */
  parent?: string | undefined;

  /**
   * The number of listings matching this facet value.
   *
   * @public
   */
  count: number | undefined;
}

/**
 * @public
 */
export interface SearchFacetsOutput {
  /**
   * The total number of listings matching the search criteria.
   *
   * @public
   */
  totalResults: number | undefined;

  /**
   * A map of facet types to their corresponding facet values. Each facet value includes a display name, internal value, and count of
   * matching listings.
   *
   * @public
   */
  listingFacets: Partial<Record<SearchFacetType, ListingFacet[]>> | undefined;

  /**
   * If the service returns `nextToken`, more results are available. The value of `nextToken` is a unique pagination token for each page.
   * Make the call again with the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token
   * expires after 24 hours. An expired pagination token returns a `ValidationException`.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface SearchListingsInput {
  /**
   * The preferred locale for response content, as a Best Current Practice 47 (BCP 47) language tag or a comma-separated priority list of
   * language tags. See `Locale` for supported values, constraints, fallback behavior, and the default locale. If you omit this field, the
   * service returns content in the default locale.
   *
   * @public
   */
  locale?: string | undefined;

  /**
   * The search query text to find relevant listings.
   *
   * @public
   */
  searchText?: string | undefined;

  /**
   * Filters to narrow search results. A result must match every filter. Within one filter, a result matches if it has any of the values.
   *
   * @public
   */
  filters?: SearchFilter[] | undefined;

  /**
   * The maximum number of listings to return in each call. If you omit this field, the default is 25. Use `nextToken` to retrieve the next
   * page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The field to sort results by. If you do not specify a value, the service sorts by `RELEVANCE`. This field has one of the following
   * values:
   *
   * - **AVERAGE_CUSTOMER_RATING**
   *
   *   Sorts by average customer rating.
   *
   * - **RELEVANCE**
   *
   *   Sorts by relevance to the search query.
   *
   * @public
   */
  sortBy?: SearchListingsSortBy | undefined;

  /**
   * The sort direction. If you do not specify a value, the service sorts in `DESCENDING` order. This field has one of the following values:
   *
   * - **ASCENDING**
   *
   *   Sorts from lowest to highest.
   *
   * - **DESCENDING**
   *
   *   Sorts from highest to lowest.
   *
   * @public
   */
  sortOrder?: SearchListingsSortOrder | undefined;

  /**
   * If the service returns `nextToken`, more results are available. The value of `nextToken` is a unique pagination token for each page.
   * Make the call again with the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token
   * expires after 24 hours. An expired pagination token returns a `ValidationException`.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A product associated with a listing summary.
 *
 * @public
 */
export interface ListingSummaryAssociatedEntity {
  /**
   * Information about the associated product.
   *
   * @public
   */
  product?: ProductInformation | undefined;
}

/**
 * A summary of the case studies associated with a listing.
 *
 * @public
 */
export interface CaseStudiesSummary {
  /**
   * The total number of case studies associated with the listing.
   *
   * @public
   */
  caseStudyCount: number | undefined;
}

/**
 * A payment protocol that a listing supports.
 *
 * @public
 */
export interface PaymentProtocol {
  /**
   * The machine-readable value of the payment protocol.
   *
   * @public
   */
  paymentProtocolType: PaymentProtocolType | undefined;

  /**
   * The human-readable name of the payment protocol.
   *
   * @public
   */
  displayName: string | undefined;
}

/**
 * Summary information for a certification associated with a listing.
 *
 * @public
 */
export interface TrustCenterCertificationSummary {
  /**
   * The certification type. The set of values is open and can include provider-defined certifications.
   *
   * @public
   */
  certificationType: string | undefined;

  /**
   * The certification name displayed to you.
   *
   * @public
   */
  displayName: string | undefined;

  /**
   * The URL of the certification logo.
   *
   * @public
   */
  logoUrl: string | undefined;
}

/**
 * Summary information for a source of trust center information.
 *
 * @public
 */
export interface TrustCenterSourceSummary {
  /**
   * The format of the trust center source value.
   *
   * @public
   */
  contentType: ResourceContentType | undefined;

  /**
   * The URL of the trust center.
   *
   * @public
   */
  value: string | undefined;

  /**
   * The trust center provider name displayed to you.
   *
   * @public
   */
  displayName?: string | undefined;

  /**
   * The provider hosting the trust center.
   *
   * @public
   */
  provider: TrustCenterProvider | undefined;
}

/**
 * A summary of trust center information associated with a listing.
 *
 * @public
 */
export interface TrustCenterSummary {
  /**
   * Trust center source summaries associated with the listing.
   *
   * @public
   */
  sourceSummaries: TrustCenterSourceSummary[] | undefined;

  /**
   * A subset of certifications associated with the listing, selected by importance.
   *
   * @public
   */
  certificationSummaries: TrustCenterCertificationSummary[] | undefined;

  /**
   * The total number of distinct certifications associated with the listing, including certifications omitted from
   * `certificationSummaries`.
   *
   * @public
   */
  totalCertificationCount: number | undefined;
}

/**
 * The name and identifier of a use case.
 *
 * @public
 */
export interface UseCaseInformation {
  /**
   * The human-readable name of the use case.
   *
   * @public
   */
  displayName: string | undefined;

  /**
   * The machine-readable identifier of the use case.
   *
   * @public
   */
  value: string | undefined;
}

/**
 * A use case entry, as in `GetListing` without the description.
 *
 * @public
 */
export interface UseCaseSummaryEntry {
  /**
   * The name and identifier of the use case.
   *
   * @public
   */
  useCase: UseCaseInformation | undefined;
}

/**
 * The use cases of a listing, in summary form.
 *
 * @public
 */
export interface UseCaseSummary {
  /**
   * The use cases, in the order the seller defined them.
   *
   * @public
   */
  useCases: UseCaseSummaryEntry[] | undefined;
}

/**
 * Summary information about a listing returned by search operations, including the listing name, description, badges, categories, pricing
 * models, reviews, and associated products.
 *
 * @public
 */
export interface ListingSummary {
  /**
   * The unique identifier of the listing.
   *
   * @public
   */
  listingId: string | undefined;

  /**
   * The human-readable display name of the listing.
   *
   * @public
   */
  listingName: string | undefined;

  /**
   * The entity who created and published the listing.
   *
   * @public
   */
  publisher: SellerInformation | undefined;

  /**
   * A summary of fulfillment options available for the listing.
   *
   * @public
   */
  fulfillmentOptionSummaries: FulfillmentOptionSummary[] | undefined;

  /**
   * The name of the catalog that the listing belongs to.
   *
   * @public
   */
  catalog: string | undefined;

  /**
   * A 1–3 sentence summary describing the key aspects of the listing.
   *
   * @public
   */
  shortDescription: string | undefined;

  /**
   * The URL of the logo thumbnail image for the listing.
   *
   * @public
   */
  logoThumbnailUrl: string | undefined;

  /**
   * The categories that classify this listing into logical groups.
   *
   * @public
   */
  categories: Category[] | undefined;

  /**
   * Badges indicating special attributes of the listing.
   *
   * @public
   */
  badges: ListingBadge[] | undefined;

  /**
   * A summary of customer reviews for the listing.
   *
   * @public
   */
  reviewSummary: ReviewSummary | undefined;

  /**
   * The pricing models for offers associated with this listing.
   *
   * @public
   */
  pricingModels: PricingModel[] | undefined;

  /**
   * The pricing units that define the billing dimensions for offers associated with this listing.
   *
   * @public
   */
  pricingUnits: PricingUnit[] | undefined;

  /**
   * The products associated with this listing.
   *
   * @public
   */
  associatedEntities: ListingSummaryAssociatedEntity[] | undefined;

  /**
   * A summary of trust center sources and certifications associated with the listing.
   *
   * @public
   */
  trustCenterSummary?: TrustCenterSummary | undefined;

  /**
   * A summary of the case studies associated with the listing. Retrieve the case studies with `ListListingAttributes`.
   *
   * @public
   */
  caseStudiesSummary?: CaseStudiesSummary | undefined;

  /**
   * A summary of the use cases the listing is written for: the name and identifier of each, without descriptions. The summary is empty when
   * the listing has none.
   *
   * @public
   */
  useCaseSummary?: UseCaseSummary | undefined;

  /**
   * The seller engagement options available for this listing, such as buying now, requesting a private offer, or requesting a demo.
   *
   * @public
   */
  sellerEngagements?: SellerEngagement[] | undefined;

  /**
   * The payment protocols that the listing supports.
   *
   * @public
   */
  paymentProtocols?: PaymentProtocol[] | undefined;
}

/**
 * @public
 */
export interface SearchListingsOutput {
  /**
   * The total number of listings matching the search criteria.
   *
   * @public
   */
  totalResults: number | undefined;

  /**
   * The listing summaries matching the search criteria. Each summary includes the listing name, description, badges, categories, pricing
   * models, reviews, and associated products.
   *
   * @public
   */
  listingSummaries: ListingSummary[] | undefined;

  /**
   * If the service returns `nextToken`, more results are available. The value of `nextToken` is a unique pagination token for each page.
   * Make the call again with the returned token to retrieve the next page. Keep all other arguments unchanged. Each pagination token
   * expires after 24 hours. An expired pagination token returns a `ValidationException`.
   *
   * @public
   */
  nextToken?: string | undefined;
}
