import {
  AccessDeniedException,
  AccessDeniedException$,
  AmazonMachineImageEbsVolume$,
  AmazonMachineImageFulfillmentOption$,
  AmazonMachineImageOperatingSystem$,
  AmazonMachineImageRecommendation$,
  AmazonMachineImageSecurityGroup$,
  ApiAccessConfiguration$,
  ApiAgenticCommerceConfiguration$,
  ApiAuthorizationType,
  ApiEndpoint$,
  ApiEndpointSchema$,
  ApiEndpointSchemaType,
  ApiEndpointType,
  ApiEndpointUrlParameter$,
  ApiFulfillmentOption$,
  ApiIntegrationProtocol$,
  ApiIntegrationProtocolType,
  ApiJwksKeySource$,
  ApiKmsKeySource$,
  ApiPaymentProtocol,
  ApiPublicKeySource$,
  ApiQuickLaunchStatus,
  ApiRegistrationWithSellerConfiguration$,
  ApiType,
  AwsSupportedService$,
  AwsVpcSseConnectFulfillmentOption$,
  BatchGetError$,
  BatchGetErrorCode,
  BatchGetOffer$,
  BatchGetOfferCommand,
  BatchGetOfferInput$,
  BatchGetOfferOutput$,
  BatchGetOfferRequestEntry$,
  BatchGetProduct$,
  BatchGetProductCommand,
  BatchGetProductInput$,
  BatchGetProductOutput$,
  BatchGetProductRequestEntry$,
  BillingPeriodType,
  ByolPricingTerm$,
  CaseStudiesSummary$,
  CaseStudy$,
  CaseStudyResource$,
  CaseStudyResourceType,
  Category$,
  CloudFormationFulfillmentOption$,
  CommitmentTerm$,
  ConfigurableUpfrontPricingTerm$,
  ConfigurableUpfrontRateCardItem$,
  Constraints$,
  ContainerFulfillmentOption$,
  ContainerOperatingSystem$,
  DataArtifact$,
  DataAsAServiceFulfillmentOption$,
  DataExchangeFulfillmentOption$,
  DeployedOnAwsStatus,
  DimensionDiscount$,
  DimensionLabel$,
  DimensionLabelType,
  DiscountAppliesTo$,
  DiscountPricingTerm$,
  DiscountProduct$,
  DiscountRule$,
  DocumentItem$,
  Ec2ImageBuilderComponentFulfillmentOption$,
  EcrPublicFulfillmentOption$,
  EksAddOnFulfillmentOption$,
  EksAddOnOperatingSystem$,
  EngagementDates$,
  FixedPercentage$,
  FixedUpfrontPricingTerm$,
  FreeTrialPricingTerm$,
  FulfillmentOption$,
  FulfillmentOptionSummary$,
  FulfillmentOptionType,
  GetListing$,
  GetListingCommand,
  GetListingInput$,
  GetListingOutput$,
  GetOffer$,
  GetOfferCommand,
  GetOfferInput$,
  GetOfferOutput$,
  GetOfferResult$,
  GetOfferSet$,
  GetOfferSetCommand,
  GetOfferSetInput$,
  GetOfferSetOutput$,
  GetOfferTerms$,
  GetOfferTermsCommand,
  GetOfferTermsInput$,
  GetOfferTermsOutput$,
  GetPrincipalOffer$,
  GetPrincipalOfferCommand,
  GetPrincipalOfferInput$,
  GetPrincipalOfferOutput$,
  GetPrincipalOfferTerms$,
  GetPrincipalOfferTermsCommand,
  GetPrincipalOfferTermsInput$,
  GetPrincipalOfferTermsOutput$,
  GetProduct$,
  GetProductCommand,
  GetProductInput$,
  GetProductOutput$,
  GetProductResult$,
  GrantItem$,
  HelmFulfillmentOption$,
  HelmOperatingSystem$,
  InternalServerException,
  InternalServerException$,
  LegalDocumentType,
  LegalTerm$,
  ListFulfillmentOptions$,
  ListFulfillmentOptionsCommand,
  ListFulfillmentOptionsInput$,
  ListFulfillmentOptionsOutput$,
  ListingAssociatedEntity$,
  ListingAttributeResults$,
  ListingAttributeType,
  ListingBadge$,
  ListingBadgeType,
  ListingFacet$,
  ListingSummary$,
  ListingSummaryAssociatedEntity$,
  ListListingAttributes$,
  ListListingAttributesCommand,
  ListListingAttributesInput$,
  ListListingAttributesOutput$,
  ListPurchaseOptions$,
  ListPurchaseOptionsCommand,
  ListPurchaseOptionsInput$,
  ListPurchaseOptionsOutput$,
  MarketplaceDiscovery,
  MarketplaceDiscoveryClient,
  MarketplaceDiscoveryServiceException,
  NetPaymentTerm$,
  OfferAssociatedEntity$,
  OfferInformation$,
  OfferSetAssociatedEntity$,
  OfferSetInformation$,
  OfferTerm$,
  paginateGetOfferTerms,
  paginateGetPrincipalOfferTerms,
  paginateListFulfillmentOptions,
  paginateListListingAttributes,
  paginateListPurchaseOptions,
  paginateSearchFacets,
  paginateSearchListings,
  PaymentProtocol$,
  PaymentProtocolType,
  PaymentScheduleEntry$,
  PaymentScheduleTerm$,
  PaymentScheduleTermTemplate$,
  PercentageRange$,
  PriceIncrease$,
  PriceProtection,
  PricingModel$,
  PricingModelType,
  PricingUnit$,
  PricingUnitType,
  PrincipalOfferTerm$,
  ProductInformation$,
  ProfessionalServicesFulfillmentOption$,
  PromotionalEmbeddedImage$,
  PromotionalEmbeddedVideo$,
  PromotionalMedia$,
  PurchaseIndicator$,
  PurchaseIndicatorType,
  PurchaseOptionAssociatedEntity$,
  PurchaseOptionBadge$,
  PurchaseOptionBadgeType,
  PurchaseOptionFilter$,
  PurchaseOptionFilterType,
  PurchaseOptionSummary$,
  PurchaseOptionType,
  RateCardConstraintType,
  RateCardItem$,
  RecurringPaymentTerm$,
  RegionalPrice$,
  RenewalTerm$,
  Resource$,
  ResourceContentType,
  ResourceNotFoundException,
  ResourceNotFoundException$,
  ResourceType,
  ReviewSourceId,
  ReviewSourceSummary$,
  ReviewSummary$,
  RtbModuleFulfillmentOption$,
  SaasCloudFormationDeploymentTemplate$,
  SaasDeploymentTemplate$,
  SaasFulfillmentOption$,
  SaasQuickLaunchStatus,
  SageMakerAlgorithmFulfillmentOption$,
  SageMakerAlgorithmRecommendation$,
  SageMakerModelFulfillmentOption$,
  SageMakerModelRecommendation$,
  ScheduleItem$,
  SearchFacets$,
  SearchFacetsCommand,
  SearchFacetsInput$,
  SearchFacetsOutput$,
  SearchFacetType,
  SearchFilter$,
  SearchFilterType,
  SearchListings$,
  SearchListingsCommand,
  SearchListingsInput$,
  SearchListingsOutput$,
  SearchListingsSortBy,
  SearchListingsSortOrder,
  Selector$,
  SelectorType,
  SellerComplianceDocument$,
  SellerComplianceDocumentType,
  SellerEngagement$,
  SellerEngagementContentType,
  SellerEngagementType,
  SellerInformation$,
  Specialization$,
  SpecializationCategory$,
  SpecializationDetail$,
  SpecializationType,
  SpecializationTypeDetail$,
  SupportTerm$,
  TermTemplate$,
  TermType,
  ThrottlingException,
  ThrottlingException$,
  TrustCenterCertificationAttribute$,
  TrustCenterCertificationSummary$,
  TrustCenterControl$,
  TrustCenterControlDomain,
  TrustCenterDocumentAccessType,
  TrustCenterDocumentAttribute$,
  TrustCenterFaqAttribute$,
  TrustCenterProvider,
  TrustCenterSource$,
  TrustCenterSourceSummary$,
  TrustCenterSummary$,
  TrustCenterUpdateAttribute$,
  UsageBasedPricingTerm$,
  UsageBasedRateCardItem$,
  UseCase$,
  UseCaseEntry$,
  UseCaseInformation$,
  UseCaseSummary$,
  UseCaseSummaryEntry$,
  ValidationException,
  ValidationException$,
  ValidationExceptionReason,
  ValidityTerm$,
  VariablePaymentRequestApprovalStrategy,
  VariablePaymentTerm$,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof MarketplaceDiscoveryClient === "function");
assert(typeof MarketplaceDiscovery === "function");
// commands
assert(typeof BatchGetOfferCommand === "function");
assert(typeof BatchGetOffer$ === "object");
assert(typeof BatchGetProductCommand === "function");
assert(typeof BatchGetProduct$ === "object");
assert(typeof GetListingCommand === "function");
assert(typeof GetListing$ === "object");
assert(typeof GetOfferCommand === "function");
assert(typeof GetOffer$ === "object");
assert(typeof GetOfferSetCommand === "function");
assert(typeof GetOfferSet$ === "object");
assert(typeof GetOfferTermsCommand === "function");
assert(typeof GetOfferTerms$ === "object");
assert(typeof GetPrincipalOfferCommand === "function");
assert(typeof GetPrincipalOffer$ === "object");
assert(typeof GetPrincipalOfferTermsCommand === "function");
assert(typeof GetPrincipalOfferTerms$ === "object");
assert(typeof GetProductCommand === "function");
assert(typeof GetProduct$ === "object");
assert(typeof ListFulfillmentOptionsCommand === "function");
assert(typeof ListFulfillmentOptions$ === "object");
assert(typeof ListListingAttributesCommand === "function");
assert(typeof ListListingAttributes$ === "object");
assert(typeof ListPurchaseOptionsCommand === "function");
assert(typeof ListPurchaseOptions$ === "object");
assert(typeof SearchFacetsCommand === "function");
assert(typeof SearchFacets$ === "object");
assert(typeof SearchListingsCommand === "function");
assert(typeof SearchListings$ === "object");
// structural schemas
assert(typeof AmazonMachineImageEbsVolume$ === "object");
assert(typeof AmazonMachineImageFulfillmentOption$ === "object");
assert(typeof AmazonMachineImageOperatingSystem$ === "object");
assert(typeof AmazonMachineImageRecommendation$ === "object");
assert(typeof AmazonMachineImageSecurityGroup$ === "object");
assert(typeof ApiAccessConfiguration$ === "object");
assert(typeof ApiAgenticCommerceConfiguration$ === "object");
assert(typeof ApiEndpoint$ === "object");
assert(typeof ApiEndpointSchema$ === "object");
assert(typeof ApiEndpointUrlParameter$ === "object");
assert(typeof ApiFulfillmentOption$ === "object");
assert(typeof ApiIntegrationProtocol$ === "object");
assert(typeof ApiJwksKeySource$ === "object");
assert(typeof ApiKmsKeySource$ === "object");
assert(typeof ApiPublicKeySource$ === "object");
assert(typeof ApiRegistrationWithSellerConfiguration$ === "object");
assert(typeof AwsSupportedService$ === "object");
assert(typeof AwsVpcSseConnectFulfillmentOption$ === "object");
assert(typeof BatchGetError$ === "object");
assert(typeof BatchGetOfferInput$ === "object");
assert(typeof BatchGetOfferOutput$ === "object");
assert(typeof BatchGetOfferRequestEntry$ === "object");
assert(typeof BatchGetProductInput$ === "object");
assert(typeof BatchGetProductOutput$ === "object");
assert(typeof BatchGetProductRequestEntry$ === "object");
assert(typeof ByolPricingTerm$ === "object");
assert(typeof CaseStudiesSummary$ === "object");
assert(typeof CaseStudy$ === "object");
assert(typeof CaseStudyResource$ === "object");
assert(typeof Category$ === "object");
assert(typeof CloudFormationFulfillmentOption$ === "object");
assert(typeof CommitmentTerm$ === "object");
assert(typeof ConfigurableUpfrontPricingTerm$ === "object");
assert(typeof ConfigurableUpfrontRateCardItem$ === "object");
assert(typeof Constraints$ === "object");
assert(typeof ContainerFulfillmentOption$ === "object");
assert(typeof ContainerOperatingSystem$ === "object");
assert(typeof DataArtifact$ === "object");
assert(typeof DataAsAServiceFulfillmentOption$ === "object");
assert(typeof DataExchangeFulfillmentOption$ === "object");
assert(typeof DimensionDiscount$ === "object");
assert(typeof DimensionLabel$ === "object");
assert(typeof DiscountAppliesTo$ === "object");
assert(typeof DiscountPricingTerm$ === "object");
assert(typeof DiscountProduct$ === "object");
assert(typeof DiscountRule$ === "object");
assert(typeof DocumentItem$ === "object");
assert(typeof Ec2ImageBuilderComponentFulfillmentOption$ === "object");
assert(typeof EcrPublicFulfillmentOption$ === "object");
assert(typeof EksAddOnFulfillmentOption$ === "object");
assert(typeof EksAddOnOperatingSystem$ === "object");
assert(typeof EngagementDates$ === "object");
assert(typeof FixedPercentage$ === "object");
assert(typeof FixedUpfrontPricingTerm$ === "object");
assert(typeof FreeTrialPricingTerm$ === "object");
assert(typeof FulfillmentOption$ === "object");
assert(typeof FulfillmentOptionSummary$ === "object");
assert(typeof GetListingInput$ === "object");
assert(typeof GetListingOutput$ === "object");
assert(typeof GetOfferInput$ === "object");
assert(typeof GetOfferOutput$ === "object");
assert(typeof GetOfferResult$ === "object");
assert(typeof GetOfferSetInput$ === "object");
assert(typeof GetOfferSetOutput$ === "object");
assert(typeof GetOfferTermsInput$ === "object");
assert(typeof GetOfferTermsOutput$ === "object");
assert(typeof GetPrincipalOfferInput$ === "object");
assert(typeof GetPrincipalOfferOutput$ === "object");
assert(typeof GetPrincipalOfferTermsInput$ === "object");
assert(typeof GetPrincipalOfferTermsOutput$ === "object");
assert(typeof GetProductInput$ === "object");
assert(typeof GetProductOutput$ === "object");
assert(typeof GetProductResult$ === "object");
assert(typeof GrantItem$ === "object");
assert(typeof HelmFulfillmentOption$ === "object");
assert(typeof HelmOperatingSystem$ === "object");
assert(typeof LegalTerm$ === "object");
assert(typeof ListFulfillmentOptionsInput$ === "object");
assert(typeof ListFulfillmentOptionsOutput$ === "object");
assert(typeof ListingAssociatedEntity$ === "object");
assert(typeof ListingAttributeResults$ === "object");
assert(typeof ListingBadge$ === "object");
assert(typeof ListingFacet$ === "object");
assert(typeof ListingSummary$ === "object");
assert(typeof ListingSummaryAssociatedEntity$ === "object");
assert(typeof ListListingAttributesInput$ === "object");
assert(typeof ListListingAttributesOutput$ === "object");
assert(typeof ListPurchaseOptionsInput$ === "object");
assert(typeof ListPurchaseOptionsOutput$ === "object");
assert(typeof NetPaymentTerm$ === "object");
assert(typeof OfferAssociatedEntity$ === "object");
assert(typeof OfferInformation$ === "object");
assert(typeof OfferSetAssociatedEntity$ === "object");
assert(typeof OfferSetInformation$ === "object");
assert(typeof OfferTerm$ === "object");
assert(typeof PaymentProtocol$ === "object");
assert(typeof PaymentScheduleEntry$ === "object");
assert(typeof PaymentScheduleTerm$ === "object");
assert(typeof PaymentScheduleTermTemplate$ === "object");
assert(typeof PercentageRange$ === "object");
assert(typeof PriceIncrease$ === "object");
assert(typeof PricingModel$ === "object");
assert(typeof PricingUnit$ === "object");
assert(typeof PrincipalOfferTerm$ === "object");
assert(typeof ProductInformation$ === "object");
assert(typeof ProfessionalServicesFulfillmentOption$ === "object");
assert(typeof PromotionalEmbeddedImage$ === "object");
assert(typeof PromotionalEmbeddedVideo$ === "object");
assert(typeof PromotionalMedia$ === "object");
assert(typeof PurchaseIndicator$ === "object");
assert(typeof PurchaseOptionAssociatedEntity$ === "object");
assert(typeof PurchaseOptionBadge$ === "object");
assert(typeof PurchaseOptionFilter$ === "object");
assert(typeof PurchaseOptionSummary$ === "object");
assert(typeof RateCardItem$ === "object");
assert(typeof RecurringPaymentTerm$ === "object");
assert(typeof RegionalPrice$ === "object");
assert(typeof RenewalTerm$ === "object");
assert(typeof Resource$ === "object");
assert(typeof ReviewSourceSummary$ === "object");
assert(typeof ReviewSummary$ === "object");
assert(typeof RtbModuleFulfillmentOption$ === "object");
assert(typeof SaasCloudFormationDeploymentTemplate$ === "object");
assert(typeof SaasDeploymentTemplate$ === "object");
assert(typeof SaasFulfillmentOption$ === "object");
assert(typeof SageMakerAlgorithmFulfillmentOption$ === "object");
assert(typeof SageMakerAlgorithmRecommendation$ === "object");
assert(typeof SageMakerModelFulfillmentOption$ === "object");
assert(typeof SageMakerModelRecommendation$ === "object");
assert(typeof ScheduleItem$ === "object");
assert(typeof SearchFacetsInput$ === "object");
assert(typeof SearchFacetsOutput$ === "object");
assert(typeof SearchFilter$ === "object");
assert(typeof SearchListingsInput$ === "object");
assert(typeof SearchListingsOutput$ === "object");
assert(typeof Selector$ === "object");
assert(typeof SellerComplianceDocument$ === "object");
assert(typeof SellerEngagement$ === "object");
assert(typeof SellerInformation$ === "object");
assert(typeof Specialization$ === "object");
assert(typeof SpecializationCategory$ === "object");
assert(typeof SpecializationDetail$ === "object");
assert(typeof SpecializationTypeDetail$ === "object");
assert(typeof SupportTerm$ === "object");
assert(typeof TermTemplate$ === "object");
assert(typeof TrustCenterCertificationAttribute$ === "object");
assert(typeof TrustCenterCertificationSummary$ === "object");
assert(typeof TrustCenterControl$ === "object");
assert(typeof TrustCenterDocumentAttribute$ === "object");
assert(typeof TrustCenterFaqAttribute$ === "object");
assert(typeof TrustCenterSource$ === "object");
assert(typeof TrustCenterSourceSummary$ === "object");
assert(typeof TrustCenterSummary$ === "object");
assert(typeof TrustCenterUpdateAttribute$ === "object");
assert(typeof UsageBasedPricingTerm$ === "object");
assert(typeof UsageBasedRateCardItem$ === "object");
assert(typeof UseCase$ === "object");
assert(typeof UseCaseEntry$ === "object");
assert(typeof UseCaseInformation$ === "object");
assert(typeof UseCaseSummary$ === "object");
assert(typeof UseCaseSummaryEntry$ === "object");
assert(typeof ValidityTerm$ === "object");
assert(typeof VariablePaymentTerm$ === "object");
// enums
assert(typeof ApiAuthorizationType === "object");
assert(typeof ApiEndpointSchemaType === "object");
assert(typeof ApiEndpointType === "object");
assert(typeof ApiIntegrationProtocolType === "object");
assert(typeof ApiPaymentProtocol === "object");
assert(typeof ApiQuickLaunchStatus === "object");
assert(typeof ApiType === "object");
assert(typeof BatchGetErrorCode === "object");
assert(typeof BillingPeriodType === "object");
assert(typeof CaseStudyResourceType === "object");
assert(typeof DeployedOnAwsStatus === "object");
assert(typeof DimensionLabelType === "object");
assert(typeof FulfillmentOptionType === "object");
assert(typeof LegalDocumentType === "object");
assert(typeof ListingAttributeType === "object");
assert(typeof ListingBadgeType === "object");
assert(typeof PaymentProtocolType === "object");
assert(typeof PriceProtection === "object");
assert(typeof PricingModelType === "object");
assert(typeof PricingUnitType === "object");
assert(typeof PurchaseIndicatorType === "object");
assert(typeof PurchaseOptionBadgeType === "object");
assert(typeof PurchaseOptionFilterType === "object");
assert(typeof PurchaseOptionType === "object");
assert(typeof RateCardConstraintType === "object");
assert(typeof ResourceContentType === "object");
assert(typeof ResourceType === "object");
assert(typeof ReviewSourceId === "object");
assert(typeof SaasQuickLaunchStatus === "object");
assert(typeof SearchFacetType === "object");
assert(typeof SearchFilterType === "object");
assert(typeof SearchListingsSortBy === "object");
assert(typeof SearchListingsSortOrder === "object");
assert(typeof SelectorType === "object");
assert(typeof SellerComplianceDocumentType === "object");
assert(typeof SellerEngagementContentType === "object");
assert(typeof SellerEngagementType === "object");
assert(typeof SpecializationType === "object");
assert(typeof TermType === "object");
assert(typeof TrustCenterControlDomain === "object");
assert(typeof TrustCenterDocumentAccessType === "object");
assert(typeof TrustCenterProvider === "object");
assert(typeof ValidationExceptionReason === "object");
assert(typeof VariablePaymentRequestApprovalStrategy === "object");
// errors
assert(AccessDeniedException.prototype instanceof MarketplaceDiscoveryServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(InternalServerException.prototype instanceof MarketplaceDiscoveryServiceException);
assert(typeof InternalServerException$ === "object");
assert(ResourceNotFoundException.prototype instanceof MarketplaceDiscoveryServiceException);
assert(typeof ResourceNotFoundException$ === "object");
assert(ThrottlingException.prototype instanceof MarketplaceDiscoveryServiceException);
assert(typeof ThrottlingException$ === "object");
assert(ValidationException.prototype instanceof MarketplaceDiscoveryServiceException);
assert(typeof ValidationException$ === "object");
assert(MarketplaceDiscoveryServiceException.prototype instanceof Error);
// paginators
assert(typeof paginateGetOfferTerms === "function");
assert(typeof paginateGetPrincipalOfferTerms === "function");
assert(typeof paginateListFulfillmentOptions === "function");
assert(typeof paginateListListingAttributes === "function");
assert(typeof paginateListPurchaseOptions === "function");
assert(typeof paginateSearchFacets === "function");
assert(typeof paginateSearchListings === "function");
console.log(`MarketplaceDiscovery index test passed.`);
