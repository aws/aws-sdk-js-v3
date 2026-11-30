import {
  AccessDeniedException,
  AccessDeniedException$,
  AccountScope$,
  AccountScopeMode,
  ACM,
  AcmCertificateArnMatch,
  AcmCertificateArnPredicate$,
  AcmCertificateExport,
  AcmCertificateKeyPairOrigin,
  AcmCertificateManagedBy,
  AcmCertificateMetadata$,
  AcmCertificateMetadataFilter$,
  AcmCertificateOptions$,
  AcmCertificateStatus,
  AcmCertificateType,
  ACMClient,
  AcmeAccount$,
  AcmeAccountStatus,
  AcmeAccountSummary$,
  AcmeAuthorizationBehavior,
  AcmeContact,
  AcmeDomainValidation$,
  AcmeDomainValidationFailureReason,
  AcmeDomainValidationStatus,
  AcmeDomainValidationSummary$,
  AcmeEndpoint$,
  AcmeEndpointStatus,
  AcmeEndpointSummary$,
  AcmeExternalAccountBinding$,
  AcmeExternalAccountBindingSummary$,
  AcmFailureReason,
  AcmMetadataCertificate$,
  AcmMetadataCertificateExport,
  AcmMetadataCertificateOptions$,
  AcmMetadataRevocationReason,
  AcmMetadataValidationMethod,
  AcmRenewalEligibility,
  AcmRenewalStatus,
  AcmRenewalSummary$,
  AcmRevocationReason,
  ACMServiceException,
  AcmUpdateStatus,
  AcmUpdateSummary$,
  AcmUpdateType,
  AcmValidationMethod,
  AddTagsToCertificate$,
  AddTagsToCertificateCommand,
  AddTagsToCertificateRequest$,
  AgentAutomationDetail$,
  AgentDiscoveryDetail$,
  AgentUsageDetail$,
  CertificateAuthority$,
  CertificateDetail$,
  CertificateExport,
  CertificateFilter$,
  CertificateFilterStatement$,
  CertificateHealthSeverity,
  CertificateKeyPairOrigin,
  CertificateManagedBy,
  CertificateMetadata$,
  CertificateOptions$,
  CertificateSearchResult$,
  CertificateStatus,
  CertificateSummary$,
  CertificateTransparencyLoggingPreference,
  CertificateType,
  CertificateUsage,
  CommonNameFilter$,
  ComparisonOperator,
  ConflictException,
  ConflictException$,
  CreateAcmeDomainValidation$,
  CreateAcmeDomainValidationCommand,
  CreateAcmeDomainValidationRequest$,
  CreateAcmeDomainValidationResponse$,
  CreateAcmeEndpoint$,
  CreateAcmeEndpointCommand,
  CreateAcmeEndpointRequest$,
  CreateAcmeEndpointResponse$,
  CreateAcmeExternalAccountBinding$,
  CreateAcmeExternalAccountBindingCommand,
  CreateAcmeExternalAccountBindingRequest$,
  CreateAcmeExternalAccountBindingResponse$,
  CustomAttribute$,
  DeleteAcmeDomainValidation$,
  DeleteAcmeDomainValidationCommand,
  DeleteAcmeDomainValidationRequest$,
  DeleteAcmeEndpoint$,
  DeleteAcmeEndpointCommand,
  DeleteAcmeEndpointRequest$,
  DeleteAcmeExternalAccountBinding$,
  DeleteAcmeExternalAccountBindingCommand,
  DeleteAcmeExternalAccountBindingRequest$,
  DeleteCertificate$,
  DeleteCertificateCommand,
  DeleteCertificateRequest$,
  DeleteMemberCertificate$,
  DeleteMemberCertificateAuthority$,
  DeleteMemberCertificateAuthorityCommand,
  DeleteMemberCertificateAuthorityInput$,
  DeleteMemberCertificateAuthorityOutput$,
  DeleteMemberCertificateCommand,
  DeleteMemberCertificateInput$,
  DeleteMemberCertificateOutput$,
  DescribeAcmeAccount$,
  DescribeAcmeAccountCommand,
  DescribeAcmeAccountRequest$,
  DescribeAcmeAccountResponse$,
  DescribeAcmeDomainValidation$,
  DescribeAcmeDomainValidationCommand,
  DescribeAcmeDomainValidationRequest$,
  DescribeAcmeDomainValidationResponse$,
  DescribeAcmeEndpoint$,
  DescribeAcmeEndpointCommand,
  DescribeAcmeEndpointRequest$,
  DescribeAcmeEndpointResponse$,
  DescribeAcmeExternalAccountBinding$,
  DescribeAcmeExternalAccountBindingCommand,
  DescribeAcmeExternalAccountBindingRequest$,
  DescribeAcmeExternalAccountBindingResponse$,
  DescribeCertificate$,
  DescribeCertificateCommand,
  DescribeCertificateRequest$,
  DescribeCertificateResponse$,
  DistinguishedName$,
  DnsNameFilter$,
  DnsPrevalidationDetails$,
  DnsPrevalidationOptions$,
  DnsValidationChallenge$,
  DomainMatch,
  DomainPredicate$,
  DomainScope$,
  DomainScopeOption,
  DomainStatus,
  DomainValidation$,
  DomainValidationMethodUpdateSummary$,
  DomainValidationOption$,
  DomainValidationSummary$,
  EmailValidationChallenge$,
  Expiration$,
  ExpiryEventsConfiguration$,
  ExportCertificate$,
  ExportCertificateCommand,
  ExportCertificateRequest$,
  ExportCertificateResponse$,
  ExtendedKeyUsage$,
  ExtendedKeyUsageName,
  FailureDetails$,
  FailureReason,
  Filters$,
  FindingCounts$,
  FindingReason,
  FindingRuleId,
  FindingScope$,
  FindingSeverity,
  GeneralName$,
  GetAccountConfiguration$,
  GetAccountConfigurationCommand,
  GetAccountConfigurationResponse$,
  GetAcmeExternalAccountBindingCredentials$,
  GetAcmeExternalAccountBindingCredentialsCommand,
  GetAcmeExternalAccountBindingCredentialsRequest$,
  GetAcmeExternalAccountBindingCredentialsResponse$,
  GetCertificate$,
  GetCertificateCommand,
  GetCertificateRequest$,
  GetCertificateResponse$,
  GetInventoryConfiguration$,
  GetInventoryConfigurationCommand,
  GetInventoryConfigurationInput$,
  GetInventoryConfigurationOutput$,
  GetInventoryInsights$,
  GetInventoryInsightsCommand,
  GetInventoryInsightsInput$,
  GetInventoryInsightsOutput$,
  HttpRedirect$,
  ImportCertificate$,
  ImportCertificateCommand,
  ImportCertificateRequest$,
  ImportCertificateResponse$,
  InternalServerException,
  InternalServerException$,
  InvalidArgsException,
  InvalidArgsException$,
  InvalidArnException,
  InvalidArnException$,
  InvalidDomainValidationOptionsException,
  InvalidDomainValidationOptionsException$,
  InvalidParameterException,
  InvalidParameterException$,
  InvalidStateException,
  InvalidStateException$,
  InvalidTagException,
  InvalidTagException$,
  InventoryAggregate,
  InventoryAggregateGroup$,
  InventoryAggregateRequest$,
  InventoryAggregateResult$,
  InventoryAggregateStatus,
  InventoryAssociationStatus,
  InventoryCertificate$,
  InventoryCertificateIdentity$,
  InventoryCertificateType,
  InventoryCertificateTypeGroup$,
  InventoryConfiguration$,
  InventoryExpiryNotification$,
  InventoryExpiryWindowOptions$,
  InventoryFilterPredicate$,
  InventoryFilterStatement$,
  InventoryFinding$,
  InventoryHighestFindingSeverityGroupBy,
  InventoryHighestFindingSeverityOptions$,
  InventoryInUseOptions$,
  InventoryIssuanceTypeOptions$,
  InventoryKeyAlgorithm,
  InventoryKeyAlgorithmOptions$,
  InventoryNotificationChannel,
  InventoryNotificationDeliveryStatus$,
  InventoryNotificationDeliveryStatusCode,
  InventoryNotificationFrequency,
  InventoryRegionOptions$,
  InventoryRelatedResource$,
  InventoryRelatedResourceMetadata$,
  InventorySortOrder,
  InventoryStatus,
  InventoryTier,
  InventoryTierConfiguration$,
  InventoryTierScheduledChange$,
  InventoryTierStatus,
  InventoryTimeRange$,
  InventoryUsage$,
  InventoryUsageStatus,
  InventoryX509Details$,
  IssuanceType,
  KeyAlgorithm,
  KeyUsage$,
  KeyUsageName,
  LifecycleManagement$,
  LifecycleManagementConfiguration$,
  LifecycleManagementStatus,
  LimitExceededException,
  LimitExceededException$,
  ListAcmeAccounts$,
  ListAcmeAccountsCommand,
  ListAcmeAccountsRequest$,
  ListAcmeAccountsResponse$,
  ListAcmeDomainValidations$,
  ListAcmeDomainValidationsCommand,
  ListAcmeDomainValidationsRequest$,
  ListAcmeDomainValidationsResponse$,
  ListAcmeEndpoints$,
  ListAcmeEndpointsCommand,
  ListAcmeEndpointsRequest$,
  ListAcmeEndpointsResponse$,
  ListAcmeExternalAccountBindings$,
  ListAcmeExternalAccountBindingsCommand,
  ListAcmeExternalAccountBindingsRequest$,
  ListAcmeExternalAccountBindingsResponse$,
  ListCertificateDomainValidations$,
  ListCertificateDomainValidationsCommand,
  ListCertificateDomainValidationsRequest$,
  ListCertificateDomainValidationsResponse$,
  ListCertificates$,
  ListCertificatesCommand,
  ListCertificatesRequest$,
  ListCertificatesResponse$,
  ListInventoryFindings$,
  ListInventoryFindingsCommand,
  ListInventoryFindingsInput$,
  ListInventoryFindingsOutput$,
  ListInventoryRelatedResources$,
  ListInventoryRelatedResourcesCommand,
  ListInventoryRelatedResourcesInput$,
  ListInventoryRelatedResourcesOutput$,
  ListInventoryUsages$,
  ListInventoryUsagesCommand,
  ListInventoryUsagesInput$,
  ListInventoryUsagesOutput$,
  ListTagsForCertificate$,
  ListTagsForCertificateCommand,
  ListTagsForCertificateRequest$,
  ListTagsForCertificateResponse$,
  ListTagsForResource$,
  ListTagsForResourceCommand,
  ListTagsForResourceRequest$,
  ListTagsForResourceResponse$,
  MaterialType,
  OtherName$,
  paginateListAcmeAccounts,
  paginateListAcmeDomainValidations,
  paginateListAcmeEndpoints,
  paginateListAcmeExternalAccountBindings,
  paginateListCertificateDomainValidations,
  paginateListCertificates,
  paginateListInventoryFindings,
  paginateListInventoryRelatedResources,
  paginateListInventoryUsages,
  paginateSearchCertificates,
  paginateSearchInventory,
  PrevalidationDetails$,
  PrevalidationOptions$,
  PrevalidationType,
  PrivateCaCertificateAuthorityArnPredicate$,
  PrivateCaCertificateAuthorityRelationship,
  PrivateCaCertificateAuthorityStatus,
  PrivateCaCertificateAuthorityType,
  PrivateCaCertificateAuthorityUsageMode,
  PrivateCaCrlConfiguration$,
  PrivateCaCrlDistributionPointExtensionConfiguration$,
  PrivateCaCrlType,
  PrivateCaKeyStorageSecurityStandard,
  PrivateCaMetadataCertificateAuthority$,
  PrivateCaMetadataCertificateAuthorityStatus,
  PrivateCaOcspConfiguration$,
  PrivateCaRevocationConfiguration$,
  PrivateCaRevocationReason,
  PrivateCaS3ObjectAcl,
  ProvisioningStatus,
  ProvisioningStatusReason$,
  ProvisioningStatusReasonCode,
  PublicCertificateAuthority$,
  PublicKeyAlgorithm,
  PutAccountConfiguration$,
  PutAccountConfigurationCommand,
  PutAccountConfigurationRequest$,
  PutInventoryConfiguration$,
  PutInventoryConfigurationCommand,
  PutInventoryConfigurationInput$,
  PutInventoryConfigurationOutput$,
  RecordType,
  RegionalScope$,
  RegionalScopeMode,
  RelatedResourceType,
  RemoveTagsFromCertificate$,
  RemoveTagsFromCertificateCommand,
  RemoveTagsFromCertificateRequest$,
  RenewalEligibility,
  RenewalStatus,
  RenewalSummary$,
  RenewCertificate$,
  RenewCertificateCommand,
  RenewCertificateRequest$,
  RenewMemberCertificate$,
  RenewMemberCertificateCommand,
  RenewMemberCertificateInput$,
  RenewMemberCertificateOutput$,
  RequestCertificate$,
  RequestCertificateCommand,
  RequestCertificateRequest$,
  RequestCertificateResponse$,
  RequestInProgressException,
  RequestInProgressException$,
  ResendValidationEmail$,
  ResendValidationEmailCommand,
  ResendValidationEmailRequest$,
  ResourceIdentifier$,
  ResourceInUseException,
  ResourceInUseException$,
  ResourceNotFoundException,
  ResourceNotFoundException$,
  ResourceRecord$,
  RestoreMemberCertificateAuthority$,
  RestoreMemberCertificateAuthorityCommand,
  RestoreMemberCertificateAuthorityInput$,
  RestoreMemberCertificateAuthorityOutput$,
  RevocationReason,
  RevokeAcmeAccount$,
  RevokeAcmeAccountCommand,
  RevokeAcmeAccountRequest$,
  RevokeAcmeExternalAccountBinding$,
  RevokeAcmeExternalAccountBindingCommand,
  RevokeAcmeExternalAccountBindingRequest$,
  RevokeCertificate$,
  RevokeCertificateCommand,
  RevokeCertificateRequest$,
  RevokeCertificateResponse$,
  RevokeMemberCertificate$,
  RevokeMemberCertificateCommand,
  RevokeMemberCertificateInput$,
  RevokeMemberCertificateOutput$,
  RevokeMemberIssuedCertificate$,
  RevokeMemberIssuedCertificateCommand,
  RevokeMemberIssuedCertificateInput$,
  RevokeMemberIssuedCertificateOutput$,
  RootHierarchyType,
  SearchCertificates$,
  SearchCertificatesCommand,
  SearchCertificatesRequest$,
  SearchCertificatesResponse$,
  SearchCertificatesSortBy,
  SearchCertificatesSortOrder,
  SearchInventory$,
  SearchInventoryCommand,
  SearchInventoryInput$,
  SearchInventoryOutput$,
  SeriesFindingContext$,
  ServiceQuotaExceededException,
  ServiceQuotaExceededException$,
  SortBy,
  SortField,
  SortOrder,
  SubjectAlternativeNameFilter$,
  SubjectFilter$,
  Tag$,
  TagPolicyException,
  TagPolicyException$,
  TagResource$,
  TagResourceCommand,
  TagResourceRequest$,
  ThrottlingException,
  ThrottlingException$,
  ThrottlingReason$,
  TimestampRange$,
  TimeType,
  TooManyTagsException,
  TooManyTagsException$,
  TotalCountRelation,
  UntagResource$,
  UntagResourceCommand,
  UntagResourceRequest$,
  UpdateAcmeDomainValidation$,
  UpdateAcmeDomainValidationCommand,
  UpdateAcmeDomainValidationRequest$,
  UpdateAcmeEndpoint$,
  UpdateAcmeEndpointCommand,
  UpdateAcmeEndpointRequest$,
  UpdateCertificateOptions$,
  UpdateCertificateOptionsCommand,
  UpdateCertificateOptionsRequest$,
  UpdateMemberCertificateAuthority$,
  UpdateMemberCertificateAuthorityCommand,
  UpdateMemberCertificateAuthorityInput$,
  UpdateMemberCertificateAuthorityOutput$,
  UpdateMemberCertificateOptions$,
  UpdateMemberCertificateOptionsCommand,
  UpdateMemberCertificateOptionsInput$,
  UpdateMemberCertificateOptionsOutput$,
  UpdateStatus,
  UpdateSummary$,
  UpdateType,
  UsageTarget$,
  UsageTargetResourceType,
  ValidationChallenge$,
  ValidationConfiguration$,
  ValidationException,
  ValidationException$,
  ValidationMethod,
  ValidityWindow$,
  waitForAcmeDomainValidationDeleted,
  waitForAcmeDomainValidationValidated,
  waitForAcmeEndpointActive,
  waitForAcmeEndpointDeleted,
  waitForCertificateValidated,
  waitUntilAcmeDomainValidationDeleted,
  waitUntilAcmeDomainValidationValidated,
  waitUntilAcmeEndpointActive,
  waitUntilAcmeEndpointDeleted,
  waitUntilCertificateValidated,
  X509AttributeFilter$,
  X509Attributes$,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof ACMClient === "function");
assert(typeof ACM === "function");
// commands
assert(typeof AddTagsToCertificateCommand === "function");
assert(typeof AddTagsToCertificate$ === "object");
assert(typeof CreateAcmeDomainValidationCommand === "function");
assert(typeof CreateAcmeDomainValidation$ === "object");
assert(typeof CreateAcmeEndpointCommand === "function");
assert(typeof CreateAcmeEndpoint$ === "object");
assert(typeof CreateAcmeExternalAccountBindingCommand === "function");
assert(typeof CreateAcmeExternalAccountBinding$ === "object");
assert(typeof DeleteAcmeDomainValidationCommand === "function");
assert(typeof DeleteAcmeDomainValidation$ === "object");
assert(typeof DeleteAcmeEndpointCommand === "function");
assert(typeof DeleteAcmeEndpoint$ === "object");
assert(typeof DeleteAcmeExternalAccountBindingCommand === "function");
assert(typeof DeleteAcmeExternalAccountBinding$ === "object");
assert(typeof DeleteCertificateCommand === "function");
assert(typeof DeleteCertificate$ === "object");
assert(typeof DeleteMemberCertificateCommand === "function");
assert(typeof DeleteMemberCertificate$ === "object");
assert(typeof DeleteMemberCertificateAuthorityCommand === "function");
assert(typeof DeleteMemberCertificateAuthority$ === "object");
assert(typeof DescribeAcmeAccountCommand === "function");
assert(typeof DescribeAcmeAccount$ === "object");
assert(typeof DescribeAcmeDomainValidationCommand === "function");
assert(typeof DescribeAcmeDomainValidation$ === "object");
assert(typeof DescribeAcmeEndpointCommand === "function");
assert(typeof DescribeAcmeEndpoint$ === "object");
assert(typeof DescribeAcmeExternalAccountBindingCommand === "function");
assert(typeof DescribeAcmeExternalAccountBinding$ === "object");
assert(typeof DescribeCertificateCommand === "function");
assert(typeof DescribeCertificate$ === "object");
assert(typeof ExportCertificateCommand === "function");
assert(typeof ExportCertificate$ === "object");
assert(typeof GetAccountConfigurationCommand === "function");
assert(typeof GetAccountConfiguration$ === "object");
assert(typeof GetAcmeExternalAccountBindingCredentialsCommand === "function");
assert(typeof GetAcmeExternalAccountBindingCredentials$ === "object");
assert(typeof GetCertificateCommand === "function");
assert(typeof GetCertificate$ === "object");
assert(typeof GetInventoryConfigurationCommand === "function");
assert(typeof GetInventoryConfiguration$ === "object");
assert(typeof GetInventoryInsightsCommand === "function");
assert(typeof GetInventoryInsights$ === "object");
assert(typeof ImportCertificateCommand === "function");
assert(typeof ImportCertificate$ === "object");
assert(typeof ListAcmeAccountsCommand === "function");
assert(typeof ListAcmeAccounts$ === "object");
assert(typeof ListAcmeDomainValidationsCommand === "function");
assert(typeof ListAcmeDomainValidations$ === "object");
assert(typeof ListAcmeEndpointsCommand === "function");
assert(typeof ListAcmeEndpoints$ === "object");
assert(typeof ListAcmeExternalAccountBindingsCommand === "function");
assert(typeof ListAcmeExternalAccountBindings$ === "object");
assert(typeof ListCertificateDomainValidationsCommand === "function");
assert(typeof ListCertificateDomainValidations$ === "object");
assert(typeof ListCertificatesCommand === "function");
assert(typeof ListCertificates$ === "object");
assert(typeof ListInventoryFindingsCommand === "function");
assert(typeof ListInventoryFindings$ === "object");
assert(typeof ListInventoryRelatedResourcesCommand === "function");
assert(typeof ListInventoryRelatedResources$ === "object");
assert(typeof ListInventoryUsagesCommand === "function");
assert(typeof ListInventoryUsages$ === "object");
assert(typeof ListTagsForCertificateCommand === "function");
assert(typeof ListTagsForCertificate$ === "object");
assert(typeof ListTagsForResourceCommand === "function");
assert(typeof ListTagsForResource$ === "object");
assert(typeof PutAccountConfigurationCommand === "function");
assert(typeof PutAccountConfiguration$ === "object");
assert(typeof PutInventoryConfigurationCommand === "function");
assert(typeof PutInventoryConfiguration$ === "object");
assert(typeof RemoveTagsFromCertificateCommand === "function");
assert(typeof RemoveTagsFromCertificate$ === "object");
assert(typeof RenewCertificateCommand === "function");
assert(typeof RenewCertificate$ === "object");
assert(typeof RenewMemberCertificateCommand === "function");
assert(typeof RenewMemberCertificate$ === "object");
assert(typeof RequestCertificateCommand === "function");
assert(typeof RequestCertificate$ === "object");
assert(typeof ResendValidationEmailCommand === "function");
assert(typeof ResendValidationEmail$ === "object");
assert(typeof RestoreMemberCertificateAuthorityCommand === "function");
assert(typeof RestoreMemberCertificateAuthority$ === "object");
assert(typeof RevokeAcmeAccountCommand === "function");
assert(typeof RevokeAcmeAccount$ === "object");
assert(typeof RevokeAcmeExternalAccountBindingCommand === "function");
assert(typeof RevokeAcmeExternalAccountBinding$ === "object");
assert(typeof RevokeCertificateCommand === "function");
assert(typeof RevokeCertificate$ === "object");
assert(typeof RevokeMemberCertificateCommand === "function");
assert(typeof RevokeMemberCertificate$ === "object");
assert(typeof RevokeMemberIssuedCertificateCommand === "function");
assert(typeof RevokeMemberIssuedCertificate$ === "object");
assert(typeof SearchCertificatesCommand === "function");
assert(typeof SearchCertificates$ === "object");
assert(typeof SearchInventoryCommand === "function");
assert(typeof SearchInventory$ === "object");
assert(typeof TagResourceCommand === "function");
assert(typeof TagResource$ === "object");
assert(typeof UntagResourceCommand === "function");
assert(typeof UntagResource$ === "object");
assert(typeof UpdateAcmeDomainValidationCommand === "function");
assert(typeof UpdateAcmeDomainValidation$ === "object");
assert(typeof UpdateAcmeEndpointCommand === "function");
assert(typeof UpdateAcmeEndpoint$ === "object");
assert(typeof UpdateCertificateOptionsCommand === "function");
assert(typeof UpdateCertificateOptions$ === "object");
assert(typeof UpdateMemberCertificateAuthorityCommand === "function");
assert(typeof UpdateMemberCertificateAuthority$ === "object");
assert(typeof UpdateMemberCertificateOptionsCommand === "function");
assert(typeof UpdateMemberCertificateOptions$ === "object");
// structural schemas
assert(typeof AccountScope$ === "object");
assert(typeof AcmCertificateArnPredicate$ === "object");
assert(typeof AcmCertificateMetadata$ === "object");
assert(typeof AcmCertificateMetadataFilter$ === "object");
assert(typeof AcmCertificateOptions$ === "object");
assert(typeof AcmeAccount$ === "object");
assert(typeof AcmeAccountSummary$ === "object");
assert(typeof AcmeDomainValidation$ === "object");
assert(typeof AcmeDomainValidationSummary$ === "object");
assert(typeof AcmeEndpoint$ === "object");
assert(typeof AcmeEndpointSummary$ === "object");
assert(typeof AcmeExternalAccountBinding$ === "object");
assert(typeof AcmeExternalAccountBindingSummary$ === "object");
assert(typeof AcmMetadataCertificate$ === "object");
assert(typeof AcmMetadataCertificateOptions$ === "object");
assert(typeof AcmRenewalSummary$ === "object");
assert(typeof AcmUpdateSummary$ === "object");
assert(typeof AddTagsToCertificateRequest$ === "object");
assert(typeof AgentAutomationDetail$ === "object");
assert(typeof AgentDiscoveryDetail$ === "object");
assert(typeof AgentUsageDetail$ === "object");
assert(typeof CertificateAuthority$ === "object");
assert(typeof CertificateDetail$ === "object");
assert(typeof CertificateFilter$ === "object");
assert(typeof CertificateFilterStatement$ === "object");
assert(typeof CertificateMetadata$ === "object");
assert(typeof CertificateOptions$ === "object");
assert(typeof CertificateSearchResult$ === "object");
assert(typeof CertificateSummary$ === "object");
assert(typeof CommonNameFilter$ === "object");
assert(typeof CreateAcmeDomainValidationRequest$ === "object");
assert(typeof CreateAcmeDomainValidationResponse$ === "object");
assert(typeof CreateAcmeEndpointRequest$ === "object");
assert(typeof CreateAcmeEndpointResponse$ === "object");
assert(typeof CreateAcmeExternalAccountBindingRequest$ === "object");
assert(typeof CreateAcmeExternalAccountBindingResponse$ === "object");
assert(typeof CustomAttribute$ === "object");
assert(typeof DeleteAcmeDomainValidationRequest$ === "object");
assert(typeof DeleteAcmeEndpointRequest$ === "object");
assert(typeof DeleteAcmeExternalAccountBindingRequest$ === "object");
assert(typeof DeleteCertificateRequest$ === "object");
assert(typeof DeleteMemberCertificateAuthorityInput$ === "object");
assert(typeof DeleteMemberCertificateAuthorityOutput$ === "object");
assert(typeof DeleteMemberCertificateInput$ === "object");
assert(typeof DeleteMemberCertificateOutput$ === "object");
assert(typeof DescribeAcmeAccountRequest$ === "object");
assert(typeof DescribeAcmeAccountResponse$ === "object");
assert(typeof DescribeAcmeDomainValidationRequest$ === "object");
assert(typeof DescribeAcmeDomainValidationResponse$ === "object");
assert(typeof DescribeAcmeEndpointRequest$ === "object");
assert(typeof DescribeAcmeEndpointResponse$ === "object");
assert(typeof DescribeAcmeExternalAccountBindingRequest$ === "object");
assert(typeof DescribeAcmeExternalAccountBindingResponse$ === "object");
assert(typeof DescribeCertificateRequest$ === "object");
assert(typeof DescribeCertificateResponse$ === "object");
assert(typeof DistinguishedName$ === "object");
assert(typeof DnsNameFilter$ === "object");
assert(typeof DnsPrevalidationDetails$ === "object");
assert(typeof DnsPrevalidationOptions$ === "object");
assert(typeof DnsValidationChallenge$ === "object");
assert(typeof DomainPredicate$ === "object");
assert(typeof DomainScope$ === "object");
assert(typeof DomainValidation$ === "object");
assert(typeof DomainValidationMethodUpdateSummary$ === "object");
assert(typeof DomainValidationOption$ === "object");
assert(typeof DomainValidationSummary$ === "object");
assert(typeof EmailValidationChallenge$ === "object");
assert(typeof Expiration$ === "object");
assert(typeof ExpiryEventsConfiguration$ === "object");
assert(typeof ExportCertificateRequest$ === "object");
assert(typeof ExportCertificateResponse$ === "object");
assert(typeof ExtendedKeyUsage$ === "object");
assert(typeof FailureDetails$ === "object");
assert(typeof Filters$ === "object");
assert(typeof FindingCounts$ === "object");
assert(typeof FindingScope$ === "object");
assert(typeof GeneralName$ === "object");
assert(typeof GetAccountConfigurationResponse$ === "object");
assert(typeof GetAcmeExternalAccountBindingCredentialsRequest$ === "object");
assert(typeof GetAcmeExternalAccountBindingCredentialsResponse$ === "object");
assert(typeof GetCertificateRequest$ === "object");
assert(typeof GetCertificateResponse$ === "object");
assert(typeof GetInventoryConfigurationInput$ === "object");
assert(typeof GetInventoryConfigurationOutput$ === "object");
assert(typeof GetInventoryInsightsInput$ === "object");
assert(typeof GetInventoryInsightsOutput$ === "object");
assert(typeof HttpRedirect$ === "object");
assert(typeof ImportCertificateRequest$ === "object");
assert(typeof ImportCertificateResponse$ === "object");
assert(typeof InventoryAggregateGroup$ === "object");
assert(typeof InventoryAggregateRequest$ === "object");
assert(typeof InventoryAggregateResult$ === "object");
assert(typeof InventoryCertificate$ === "object");
assert(typeof InventoryCertificateIdentity$ === "object");
assert(typeof InventoryCertificateTypeGroup$ === "object");
assert(typeof InventoryConfiguration$ === "object");
assert(typeof InventoryExpiryNotification$ === "object");
assert(typeof InventoryExpiryWindowOptions$ === "object");
assert(typeof InventoryFilterPredicate$ === "object");
assert(typeof InventoryFilterStatement$ === "object");
assert(typeof InventoryFinding$ === "object");
assert(typeof InventoryHighestFindingSeverityOptions$ === "object");
assert(typeof InventoryInUseOptions$ === "object");
assert(typeof InventoryIssuanceTypeOptions$ === "object");
assert(typeof InventoryKeyAlgorithmOptions$ === "object");
assert(typeof InventoryNotificationDeliveryStatus$ === "object");
assert(typeof InventoryRegionOptions$ === "object");
assert(typeof InventoryRelatedResource$ === "object");
assert(typeof InventoryRelatedResourceMetadata$ === "object");
assert(typeof InventoryTierConfiguration$ === "object");
assert(typeof InventoryTierScheduledChange$ === "object");
assert(typeof InventoryTimeRange$ === "object");
assert(typeof InventoryUsage$ === "object");
assert(typeof InventoryX509Details$ === "object");
assert(typeof KeyUsage$ === "object");
assert(typeof LifecycleManagement$ === "object");
assert(typeof LifecycleManagementConfiguration$ === "object");
assert(typeof ListAcmeAccountsRequest$ === "object");
assert(typeof ListAcmeAccountsResponse$ === "object");
assert(typeof ListAcmeDomainValidationsRequest$ === "object");
assert(typeof ListAcmeDomainValidationsResponse$ === "object");
assert(typeof ListAcmeEndpointsRequest$ === "object");
assert(typeof ListAcmeEndpointsResponse$ === "object");
assert(typeof ListAcmeExternalAccountBindingsRequest$ === "object");
assert(typeof ListAcmeExternalAccountBindingsResponse$ === "object");
assert(typeof ListCertificateDomainValidationsRequest$ === "object");
assert(typeof ListCertificateDomainValidationsResponse$ === "object");
assert(typeof ListCertificatesRequest$ === "object");
assert(typeof ListCertificatesResponse$ === "object");
assert(typeof ListInventoryFindingsInput$ === "object");
assert(typeof ListInventoryFindingsOutput$ === "object");
assert(typeof ListInventoryRelatedResourcesInput$ === "object");
assert(typeof ListInventoryRelatedResourcesOutput$ === "object");
assert(typeof ListInventoryUsagesInput$ === "object");
assert(typeof ListInventoryUsagesOutput$ === "object");
assert(typeof ListTagsForCertificateRequest$ === "object");
assert(typeof ListTagsForCertificateResponse$ === "object");
assert(typeof ListTagsForResourceRequest$ === "object");
assert(typeof ListTagsForResourceResponse$ === "object");
assert(typeof OtherName$ === "object");
assert(typeof PrevalidationDetails$ === "object");
assert(typeof PrevalidationOptions$ === "object");
assert(typeof PrivateCaCertificateAuthorityArnPredicate$ === "object");
assert(typeof PrivateCaCrlConfiguration$ === "object");
assert(typeof PrivateCaCrlDistributionPointExtensionConfiguration$ === "object");
assert(typeof PrivateCaMetadataCertificateAuthority$ === "object");
assert(typeof PrivateCaOcspConfiguration$ === "object");
assert(typeof PrivateCaRevocationConfiguration$ === "object");
assert(typeof ProvisioningStatusReason$ === "object");
assert(typeof PublicCertificateAuthority$ === "object");
assert(typeof PutAccountConfigurationRequest$ === "object");
assert(typeof PutInventoryConfigurationInput$ === "object");
assert(typeof PutInventoryConfigurationOutput$ === "object");
assert(typeof RegionalScope$ === "object");
assert(typeof RemoveTagsFromCertificateRequest$ === "object");
assert(typeof RenewalSummary$ === "object");
assert(typeof RenewCertificateRequest$ === "object");
assert(typeof RenewMemberCertificateInput$ === "object");
assert(typeof RenewMemberCertificateOutput$ === "object");
assert(typeof RequestCertificateRequest$ === "object");
assert(typeof RequestCertificateResponse$ === "object");
assert(typeof ResendValidationEmailRequest$ === "object");
assert(typeof ResourceIdentifier$ === "object");
assert(typeof ResourceRecord$ === "object");
assert(typeof RestoreMemberCertificateAuthorityInput$ === "object");
assert(typeof RestoreMemberCertificateAuthorityOutput$ === "object");
assert(typeof RevokeAcmeAccountRequest$ === "object");
assert(typeof RevokeAcmeExternalAccountBindingRequest$ === "object");
assert(typeof RevokeCertificateRequest$ === "object");
assert(typeof RevokeCertificateResponse$ === "object");
assert(typeof RevokeMemberCertificateInput$ === "object");
assert(typeof RevokeMemberCertificateOutput$ === "object");
assert(typeof RevokeMemberIssuedCertificateInput$ === "object");
assert(typeof RevokeMemberIssuedCertificateOutput$ === "object");
assert(typeof SearchCertificatesRequest$ === "object");
assert(typeof SearchCertificatesResponse$ === "object");
assert(typeof SearchInventoryInput$ === "object");
assert(typeof SearchInventoryOutput$ === "object");
assert(typeof SeriesFindingContext$ === "object");
assert(typeof SubjectAlternativeNameFilter$ === "object");
assert(typeof SubjectFilter$ === "object");
assert(typeof Tag$ === "object");
assert(typeof TagResourceRequest$ === "object");
assert(typeof ThrottlingReason$ === "object");
assert(typeof TimestampRange$ === "object");
assert(typeof UntagResourceRequest$ === "object");
assert(typeof UpdateAcmeDomainValidationRequest$ === "object");
assert(typeof UpdateAcmeEndpointRequest$ === "object");
assert(typeof UpdateCertificateOptionsRequest$ === "object");
assert(typeof UpdateMemberCertificateAuthorityInput$ === "object");
assert(typeof UpdateMemberCertificateAuthorityOutput$ === "object");
assert(typeof UpdateMemberCertificateOptionsInput$ === "object");
assert(typeof UpdateMemberCertificateOptionsOutput$ === "object");
assert(typeof UpdateSummary$ === "object");
assert(typeof UsageTarget$ === "object");
assert(typeof ValidationChallenge$ === "object");
assert(typeof ValidationConfiguration$ === "object");
assert(typeof ValidityWindow$ === "object");
assert(typeof X509AttributeFilter$ === "object");
assert(typeof X509Attributes$ === "object");
// enums
assert(typeof AccountScopeMode === "object");
assert(typeof AcmCertificateArnMatch === "object");
assert(typeof AcmCertificateExport === "object");
assert(typeof AcmCertificateKeyPairOrigin === "object");
assert(typeof AcmCertificateManagedBy === "object");
assert(typeof AcmCertificateStatus === "object");
assert(typeof AcmCertificateType === "object");
assert(typeof AcmeAccountStatus === "object");
assert(typeof AcmeAuthorizationBehavior === "object");
assert(typeof AcmeContact === "object");
assert(typeof AcmeDomainValidationFailureReason === "object");
assert(typeof AcmeDomainValidationStatus === "object");
assert(typeof AcmeEndpointStatus === "object");
assert(typeof AcmFailureReason === "object");
assert(typeof AcmMetadataCertificateExport === "object");
assert(typeof AcmMetadataRevocationReason === "object");
assert(typeof AcmMetadataValidationMethod === "object");
assert(typeof AcmRenewalEligibility === "object");
assert(typeof AcmRenewalStatus === "object");
assert(typeof AcmRevocationReason === "object");
assert(typeof AcmUpdateStatus === "object");
assert(typeof AcmUpdateType === "object");
assert(typeof AcmValidationMethod === "object");
assert(typeof CertificateExport === "object");
assert(typeof CertificateHealthSeverity === "object");
assert(typeof CertificateKeyPairOrigin === "object");
assert(typeof CertificateManagedBy === "object");
assert(typeof CertificateStatus === "object");
assert(typeof CertificateTransparencyLoggingPreference === "object");
assert(typeof CertificateType === "object");
assert(typeof CertificateUsage === "object");
assert(typeof ComparisonOperator === "object");
assert(typeof DomainMatch === "object");
assert(typeof DomainScopeOption === "object");
assert(typeof DomainStatus === "object");
assert(typeof ExtendedKeyUsageName === "object");
assert(typeof FailureReason === "object");
assert(typeof FindingReason === "object");
assert(typeof FindingRuleId === "object");
assert(typeof FindingSeverity === "object");
assert(typeof InventoryAggregate === "object");
assert(typeof InventoryAggregateStatus === "object");
assert(typeof InventoryAssociationStatus === "object");
assert(typeof InventoryCertificateType === "object");
assert(typeof InventoryHighestFindingSeverityGroupBy === "object");
assert(typeof InventoryKeyAlgorithm === "object");
assert(typeof InventoryNotificationChannel === "object");
assert(typeof InventoryNotificationDeliveryStatusCode === "object");
assert(typeof InventoryNotificationFrequency === "object");
assert(typeof InventorySortOrder === "object");
assert(typeof InventoryStatus === "object");
assert(typeof InventoryTier === "object");
assert(typeof InventoryTierStatus === "object");
assert(typeof InventoryUsageStatus === "object");
assert(typeof IssuanceType === "object");
assert(typeof KeyAlgorithm === "object");
assert(typeof KeyUsageName === "object");
assert(typeof LifecycleManagementStatus === "object");
assert(typeof MaterialType === "object");
assert(typeof PrevalidationType === "object");
assert(typeof PrivateCaCertificateAuthorityRelationship === "object");
assert(typeof PrivateCaCertificateAuthorityStatus === "object");
assert(typeof PrivateCaCertificateAuthorityType === "object");
assert(typeof PrivateCaCertificateAuthorityUsageMode === "object");
assert(typeof PrivateCaCrlType === "object");
assert(typeof PrivateCaKeyStorageSecurityStandard === "object");
assert(typeof PrivateCaMetadataCertificateAuthorityStatus === "object");
assert(typeof PrivateCaRevocationReason === "object");
assert(typeof PrivateCaS3ObjectAcl === "object");
assert(typeof ProvisioningStatus === "object");
assert(typeof ProvisioningStatusReasonCode === "object");
assert(typeof PublicKeyAlgorithm === "object");
assert(typeof RecordType === "object");
assert(typeof RegionalScopeMode === "object");
assert(typeof RelatedResourceType === "object");
assert(typeof RenewalEligibility === "object");
assert(typeof RenewalStatus === "object");
assert(typeof RevocationReason === "object");
assert(typeof RootHierarchyType === "object");
assert(typeof SearchCertificatesSortBy === "object");
assert(typeof SearchCertificatesSortOrder === "object");
assert(typeof SortBy === "object");
assert(typeof SortField === "object");
assert(typeof SortOrder === "object");
assert(typeof TimeType === "object");
assert(typeof TotalCountRelation === "object");
assert(typeof UpdateStatus === "object");
assert(typeof UpdateType === "object");
assert(typeof UsageTargetResourceType === "object");
assert(typeof ValidationMethod === "object");
// errors
assert(AccessDeniedException.prototype instanceof ACMServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(ConflictException.prototype instanceof ACMServiceException);
assert(typeof ConflictException$ === "object");
assert(InternalServerException.prototype instanceof ACMServiceException);
assert(typeof InternalServerException$ === "object");
assert(InvalidArgsException.prototype instanceof ACMServiceException);
assert(typeof InvalidArgsException$ === "object");
assert(InvalidArnException.prototype instanceof ACMServiceException);
assert(typeof InvalidArnException$ === "object");
assert(InvalidDomainValidationOptionsException.prototype instanceof ACMServiceException);
assert(typeof InvalidDomainValidationOptionsException$ === "object");
assert(InvalidParameterException.prototype instanceof ACMServiceException);
assert(typeof InvalidParameterException$ === "object");
assert(InvalidStateException.prototype instanceof ACMServiceException);
assert(typeof InvalidStateException$ === "object");
assert(InvalidTagException.prototype instanceof ACMServiceException);
assert(typeof InvalidTagException$ === "object");
assert(LimitExceededException.prototype instanceof ACMServiceException);
assert(typeof LimitExceededException$ === "object");
assert(RequestInProgressException.prototype instanceof ACMServiceException);
assert(typeof RequestInProgressException$ === "object");
assert(ResourceInUseException.prototype instanceof ACMServiceException);
assert(typeof ResourceInUseException$ === "object");
assert(ResourceNotFoundException.prototype instanceof ACMServiceException);
assert(typeof ResourceNotFoundException$ === "object");
assert(ServiceQuotaExceededException.prototype instanceof ACMServiceException);
assert(typeof ServiceQuotaExceededException$ === "object");
assert(TagPolicyException.prototype instanceof ACMServiceException);
assert(typeof TagPolicyException$ === "object");
assert(ThrottlingException.prototype instanceof ACMServiceException);
assert(typeof ThrottlingException$ === "object");
assert(TooManyTagsException.prototype instanceof ACMServiceException);
assert(typeof TooManyTagsException$ === "object");
assert(ValidationException.prototype instanceof ACMServiceException);
assert(typeof ValidationException$ === "object");
assert(ACMServiceException.prototype instanceof Error);
// waiters
assert(typeof waitForAcmeDomainValidationDeleted === "function");
assert(typeof waitForAcmeDomainValidationValidated === "function");
assert(typeof waitForAcmeEndpointActive === "function");
assert(typeof waitForAcmeEndpointDeleted === "function");
assert(typeof waitForCertificateValidated === "function");
assert(typeof waitUntilAcmeDomainValidationDeleted === "function");
assert(typeof waitUntilAcmeDomainValidationValidated === "function");
assert(typeof waitUntilAcmeEndpointActive === "function");
assert(typeof waitUntilAcmeEndpointDeleted === "function");
assert(typeof waitUntilCertificateValidated === "function");
// paginators
assert(typeof paginateListAcmeAccounts === "function");
assert(typeof paginateListAcmeDomainValidations === "function");
assert(typeof paginateListAcmeEndpoints === "function");
assert(typeof paginateListAcmeExternalAccountBindings === "function");
assert(typeof paginateListCertificateDomainValidations === "function");
assert(typeof paginateListCertificates === "function");
assert(typeof paginateListInventoryFindings === "function");
assert(typeof paginateListInventoryRelatedResources === "function");
assert(typeof paginateListInventoryUsages === "function");
assert(typeof paginateSearchCertificates === "function");
assert(typeof paginateSearchInventory === "function");
console.log(`ACM index test passed.`);
