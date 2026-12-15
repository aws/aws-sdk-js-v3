import {
  AssociatedRepository$,
  AssociateRepositories$,
  AssociateRepositoriesCommand,
  AssociateRepositoriesRequest$,
  AssociateRepositoriesResponse$,
  AssociationAlreadyExistsException,
  AssociationAlreadyExistsException$,
  AssociationNotFoundException,
  AssociationNotFoundException$,
  AuthorizationData$,
  BatchCheckLayerAvailability$,
  BatchCheckLayerAvailabilityCommand,
  BatchCheckLayerAvailabilityRequest$,
  BatchCheckLayerAvailabilityResponse$,
  BatchDeleteImage$,
  BatchDeleteImageCommand,
  BatchDeleteImageRequest$,
  BatchDeleteImageResponse$,
  CompleteLayerUpload$,
  CompleteLayerUploadCommand,
  CompleteLayerUploadRequest$,
  CompleteLayerUploadResponse$,
  ConflictException,
  ConflictException$,
  ContainerImageDetails$,
  CreatePremiumRepository$,
  CreatePremiumRepositoryCommand,
  CreatePremiumRepositoryRequest$,
  CreatePremiumRepositoryResponse$,
  CreateRepository$,
  CreateRepositoryCommand,
  CreateRepositoryRequest$,
  CreateRepositoryResponse$,
  CvssScore$,
  CvssScoreAdjustment$,
  CvssScoreDetails$,
  DeletePremiumRepository$,
  DeletePremiumRepositoryCommand,
  DeletePremiumRepositoryPolicy$,
  DeletePremiumRepositoryPolicyCommand,
  DeletePremiumRepositoryPolicyRequest$,
  DeletePremiumRepositoryPolicyResponse$,
  DeletePremiumRepositoryRequest$,
  DeletePremiumRepositoryResponse$,
  DeleteRepository$,
  DeleteRepositoryCommand,
  DeleteRepositoryPolicy$,
  DeleteRepositoryPolicyCommand,
  DeleteRepositoryPolicyRequest$,
  DeleteRepositoryPolicyResponse$,
  DeleteRepositoryRequest$,
  DeleteRepositoryResponse$,
  DeletionNotAllowedException,
  DeletionNotAllowedException$,
  DescribeEntitledImages$,
  DescribeEntitledImagesCommand,
  DescribeEntitledImagesRequest$,
  DescribeEntitledImagesResponse$,
  DescribeEntitledImageTags$,
  DescribeEntitledImageTagsCommand,
  DescribeEntitledImageTagsRequest$,
  DescribeEntitledImageTagsResponse$,
  DescribeEntitledRepositories$,
  DescribeEntitledRepositoriesCommand,
  DescribeEntitledRepositoriesRequest$,
  DescribeEntitledRepositoriesResponse$,
  DescribeImages$,
  DescribeImageScanFindings$,
  DescribeImageScanFindingsCommand,
  DescribeImageScanFindingsRequest$,
  DescribeImageScanFindingsResponse$,
  DescribeImagesCommand,
  DescribeImagesRequest$,
  DescribeImagesResponse$,
  DescribeImageTags$,
  DescribeImageTagsCommand,
  DescribeImageTagsRequest$,
  DescribeImageTagsResponse$,
  DescribePremiumRepositories$,
  DescribePremiumRepositoriesCommand,
  DescribePremiumRepositoriesRequest$,
  DescribePremiumRepositoriesResponse$,
  DescribeRegistries$,
  DescribeRegistriesCommand,
  DescribeRegistriesRequest$,
  DescribeRegistriesResponse$,
  DescribeRepositories$,
  DescribeRepositoriesCommand,
  DescribeRepositoriesRequest$,
  DescribeRepositoriesResponse$,
  DisassociateRepositories$,
  DisassociateRepositoriesCommand,
  DisassociateRepositoriesRequest$,
  DisassociateRepositoriesResponse$,
  ECRPUBLIC,
  ECRPUBLICClient,
  ECRPUBLICServiceException,
  EmptyUploadException,
  EmptyUploadException$,
  EntitledImageDetail$,
  EntitledImageTagDetail$,
  EntitledRepository$,
  EntitlementNotFoundException,
  EntitlementNotFoundException$,
  FindingSeverity,
  GetAuthorizationToken$,
  GetAuthorizationTokenCommand,
  GetAuthorizationTokenRequest$,
  GetAuthorizationTokenResponse$,
  GetDownloadUrlForPublisherReport$,
  GetDownloadUrlForPublisherReportCommand,
  GetDownloadUrlForPublisherReportRequest$,
  GetDownloadUrlForPublisherReportResponse$,
  GetPremiumRepositoryCatalogData$,
  GetPremiumRepositoryCatalogDataCommand,
  GetPremiumRepositoryCatalogDataRequest$,
  GetPremiumRepositoryCatalogDataResponse$,
  GetPremiumRepositoryPolicy$,
  GetPremiumRepositoryPolicyCommand,
  GetPremiumRepositoryPolicyRequest$,
  GetPremiumRepositoryPolicyResponse$,
  GetRegistryCatalogData$,
  GetRegistryCatalogDataCommand,
  GetRegistryCatalogDataRequest$,
  GetRegistryCatalogDataResponse$,
  GetRepositoryCatalogData$,
  GetRepositoryCatalogDataCommand,
  GetRepositoryCatalogDataRequest$,
  GetRepositoryCatalogDataResponse$,
  GetRepositoryPolicy$,
  GetRepositoryPolicyCommand,
  GetRepositoryPolicyRequest$,
  GetRepositoryPolicyResponse$,
  Image$,
  ImageAlreadyExistsException,
  ImageAlreadyExistsException$,
  ImageDetail$,
  ImageDigestDoesNotMatchException,
  ImageDigestDoesNotMatchException$,
  ImageFailure$,
  ImageFailureCode,
  ImageIdentifier$,
  ImageNotFoundException,
  ImageNotFoundException$,
  ImageScanFinding$,
  ImageScanFindings$,
  ImageScanStatus$,
  ImageStatus,
  ImageTagAlreadyExistsException,
  ImageTagAlreadyExistsException$,
  ImageTagDetail$,
  InitiateLayerUpload$,
  InitiateLayerUploadCommand,
  InitiateLayerUploadRequest$,
  InitiateLayerUploadResponse$,
  InvalidLayerException,
  InvalidLayerException$,
  InvalidLayerPartException,
  InvalidLayerPartException$,
  InvalidParameterException,
  InvalidParameterException$,
  InvalidTagParameterException,
  InvalidTagParameterException$,
  Layer$,
  LayerAlreadyExistsException,
  LayerAlreadyExistsException$,
  LayerAvailability,
  LayerFailure$,
  LayerFailureCode,
  LayerPartTooSmallException,
  LayerPartTooSmallException$,
  LayersNotFoundException,
  LayersNotFoundException$,
  LimitExceededException,
  LimitExceededException$,
  ListPublisherReports$,
  ListPublisherReportsCommand,
  ListPublisherReportsRequest$,
  ListPublisherReportsResponse$,
  ListTagsForResource$,
  ListTagsForResourceCommand,
  ListTagsForResourceRequest$,
  ListTagsForResourceResponse$,
  PackageVulnerabilityDetails$,
  paginateDescribeEntitledImages,
  paginateDescribeEntitledImageTags,
  paginateDescribeEntitledRepositories,
  paginateDescribeImages,
  paginateDescribeImageScanFindings,
  paginateDescribeImageTags,
  paginateDescribePremiumRepositories,
  paginateDescribeRegistries,
  paginateDescribeRepositories,
  paginateListPublisherReports,
  PremiumRepository$,
  PublisherReport$,
  PublisherReportGranularity,
  PublisherReportNotFoundException,
  PublisherReportNotFoundException$,
  PublisherReportPeriod$,
  PublisherReportType,
  PutImage$,
  PutImageCommand,
  PutImageRequest$,
  PutImageResponse$,
  PutPremiumRepositoryCatalogData$,
  PutPremiumRepositoryCatalogDataCommand,
  PutPremiumRepositoryCatalogDataRequest$,
  PutPremiumRepositoryCatalogDataResponse$,
  PutPremiumRepositoryProducts$,
  PutPremiumRepositoryProductsCommand,
  PutPremiumRepositoryProductsRequest$,
  PutPremiumRepositoryProductsResponse$,
  PutRegistryCatalogData$,
  PutRegistryCatalogDataCommand,
  PutRegistryCatalogDataRequest$,
  PutRegistryCatalogDataResponse$,
  PutRepositoryCatalogData$,
  PutRepositoryCatalogDataCommand,
  PutRepositoryCatalogDataRequest$,
  PutRepositoryCatalogDataResponse$,
  Recommendation$,
  ReferencedImageDetail$,
  ReferencedImagesNotFoundException,
  ReferencedImagesNotFoundException$,
  Registry$,
  RegistryAlias$,
  RegistryAliasStatus,
  RegistryCatalogData$,
  RegistryNotFoundException,
  RegistryNotFoundException$,
  RegistryPremiumStatus,
  Remediation$,
  Repository$,
  RepositoryAlreadyExistsException,
  RepositoryAlreadyExistsException$,
  RepositoryArtifactType,
  RepositoryBadge,
  RepositoryCatalogData$,
  RepositoryCatalogDataInput$,
  RepositoryCatalogDataNotFoundException,
  RepositoryCatalogDataNotFoundException$,
  RepositoryCategory,
  RepositoryNotEmptyException,
  RepositoryNotEmptyException$,
  RepositoryNotFoundException,
  RepositoryNotFoundException$,
  RepositoryPolicyNotFoundException,
  RepositoryPolicyNotFoundException$,
  RepositoryState,
  RepositoryType,
  Resource$,
  ResourceDetails$,
  ScanNotFoundException,
  ScanNotFoundException$,
  ScanStatus,
  ScoreDetails$,
  ServerException,
  ServerException$,
  SetImageStatus$,
  SetImageStatusCommand,
  SetImageStatusRequest$,
  SetImageStatusResponse$,
  SetPremiumRepositoryPolicy$,
  SetPremiumRepositoryPolicyCommand,
  SetPremiumRepositoryPolicyRequest$,
  SetPremiumRepositoryPolicyResponse$,
  SetRepositoryPolicy$,
  SetRepositoryPolicyCommand,
  SetRepositoryPolicyRequest$,
  SetRepositoryPolicyResponse$,
  SetRepositoryState$,
  SetRepositoryStateCommand,
  SetRepositoryStateRequest$,
  SetRepositoryStateResponse$,
  Tag$,
  TagResource$,
  TagResourceCommand,
  TagResourceRequest$,
  TagResourceResponse$,
  TooManyTagsException,
  TooManyTagsException$,
  UnsupportedCommandException,
  UnsupportedCommandException$,
  UntagResource$,
  UntagResourceCommand,
  UntagResourceRequest$,
  UntagResourceResponse$,
  UploadLayerPart$,
  UploadLayerPartCommand,
  UploadLayerPartRequest$,
  UploadLayerPartResponse$,
  UploadNotFoundException,
  UploadNotFoundException$,
  ValidationException,
  ValidationException$,
  VulnerablePackage$,
  waitForImageScanComplete,
  waitUntilImageScanComplete,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof ECRPUBLICClient === "function");
assert(typeof ECRPUBLIC === "function");
// commands
assert(typeof AssociateRepositoriesCommand === "function");
assert(typeof AssociateRepositories$ === "object");
assert(typeof BatchCheckLayerAvailabilityCommand === "function");
assert(typeof BatchCheckLayerAvailability$ === "object");
assert(typeof BatchDeleteImageCommand === "function");
assert(typeof BatchDeleteImage$ === "object");
assert(typeof CompleteLayerUploadCommand === "function");
assert(typeof CompleteLayerUpload$ === "object");
assert(typeof CreatePremiumRepositoryCommand === "function");
assert(typeof CreatePremiumRepository$ === "object");
assert(typeof CreateRepositoryCommand === "function");
assert(typeof CreateRepository$ === "object");
assert(typeof DeletePremiumRepositoryCommand === "function");
assert(typeof DeletePremiumRepository$ === "object");
assert(typeof DeletePremiumRepositoryPolicyCommand === "function");
assert(typeof DeletePremiumRepositoryPolicy$ === "object");
assert(typeof DeleteRepositoryCommand === "function");
assert(typeof DeleteRepository$ === "object");
assert(typeof DeleteRepositoryPolicyCommand === "function");
assert(typeof DeleteRepositoryPolicy$ === "object");
assert(typeof DescribeEntitledImagesCommand === "function");
assert(typeof DescribeEntitledImages$ === "object");
assert(typeof DescribeEntitledImageTagsCommand === "function");
assert(typeof DescribeEntitledImageTags$ === "object");
assert(typeof DescribeEntitledRepositoriesCommand === "function");
assert(typeof DescribeEntitledRepositories$ === "object");
assert(typeof DescribeImagesCommand === "function");
assert(typeof DescribeImages$ === "object");
assert(typeof DescribeImageScanFindingsCommand === "function");
assert(typeof DescribeImageScanFindings$ === "object");
assert(typeof DescribeImageTagsCommand === "function");
assert(typeof DescribeImageTags$ === "object");
assert(typeof DescribePremiumRepositoriesCommand === "function");
assert(typeof DescribePremiumRepositories$ === "object");
assert(typeof DescribeRegistriesCommand === "function");
assert(typeof DescribeRegistries$ === "object");
assert(typeof DescribeRepositoriesCommand === "function");
assert(typeof DescribeRepositories$ === "object");
assert(typeof DisassociateRepositoriesCommand === "function");
assert(typeof DisassociateRepositories$ === "object");
assert(typeof GetAuthorizationTokenCommand === "function");
assert(typeof GetAuthorizationToken$ === "object");
assert(typeof GetDownloadUrlForPublisherReportCommand === "function");
assert(typeof GetDownloadUrlForPublisherReport$ === "object");
assert(typeof GetPremiumRepositoryCatalogDataCommand === "function");
assert(typeof GetPremiumRepositoryCatalogData$ === "object");
assert(typeof GetPremiumRepositoryPolicyCommand === "function");
assert(typeof GetPremiumRepositoryPolicy$ === "object");
assert(typeof GetRegistryCatalogDataCommand === "function");
assert(typeof GetRegistryCatalogData$ === "object");
assert(typeof GetRepositoryCatalogDataCommand === "function");
assert(typeof GetRepositoryCatalogData$ === "object");
assert(typeof GetRepositoryPolicyCommand === "function");
assert(typeof GetRepositoryPolicy$ === "object");
assert(typeof InitiateLayerUploadCommand === "function");
assert(typeof InitiateLayerUpload$ === "object");
assert(typeof ListPublisherReportsCommand === "function");
assert(typeof ListPublisherReports$ === "object");
assert(typeof ListTagsForResourceCommand === "function");
assert(typeof ListTagsForResource$ === "object");
assert(typeof PutImageCommand === "function");
assert(typeof PutImage$ === "object");
assert(typeof PutPremiumRepositoryCatalogDataCommand === "function");
assert(typeof PutPremiumRepositoryCatalogData$ === "object");
assert(typeof PutPremiumRepositoryProductsCommand === "function");
assert(typeof PutPremiumRepositoryProducts$ === "object");
assert(typeof PutRegistryCatalogDataCommand === "function");
assert(typeof PutRegistryCatalogData$ === "object");
assert(typeof PutRepositoryCatalogDataCommand === "function");
assert(typeof PutRepositoryCatalogData$ === "object");
assert(typeof SetImageStatusCommand === "function");
assert(typeof SetImageStatus$ === "object");
assert(typeof SetPremiumRepositoryPolicyCommand === "function");
assert(typeof SetPremiumRepositoryPolicy$ === "object");
assert(typeof SetRepositoryPolicyCommand === "function");
assert(typeof SetRepositoryPolicy$ === "object");
assert(typeof SetRepositoryStateCommand === "function");
assert(typeof SetRepositoryState$ === "object");
assert(typeof TagResourceCommand === "function");
assert(typeof TagResource$ === "object");
assert(typeof UntagResourceCommand === "function");
assert(typeof UntagResource$ === "object");
assert(typeof UploadLayerPartCommand === "function");
assert(typeof UploadLayerPart$ === "object");
// structural schemas
assert(typeof AssociatedRepository$ === "object");
assert(typeof AssociateRepositoriesRequest$ === "object");
assert(typeof AssociateRepositoriesResponse$ === "object");
assert(typeof AuthorizationData$ === "object");
assert(typeof BatchCheckLayerAvailabilityRequest$ === "object");
assert(typeof BatchCheckLayerAvailabilityResponse$ === "object");
assert(typeof BatchDeleteImageRequest$ === "object");
assert(typeof BatchDeleteImageResponse$ === "object");
assert(typeof CompleteLayerUploadRequest$ === "object");
assert(typeof CompleteLayerUploadResponse$ === "object");
assert(typeof ContainerImageDetails$ === "object");
assert(typeof CreatePremiumRepositoryRequest$ === "object");
assert(typeof CreatePremiumRepositoryResponse$ === "object");
assert(typeof CreateRepositoryRequest$ === "object");
assert(typeof CreateRepositoryResponse$ === "object");
assert(typeof CvssScore$ === "object");
assert(typeof CvssScoreAdjustment$ === "object");
assert(typeof CvssScoreDetails$ === "object");
assert(typeof DeletePremiumRepositoryPolicyRequest$ === "object");
assert(typeof DeletePremiumRepositoryPolicyResponse$ === "object");
assert(typeof DeletePremiumRepositoryRequest$ === "object");
assert(typeof DeletePremiumRepositoryResponse$ === "object");
assert(typeof DeleteRepositoryPolicyRequest$ === "object");
assert(typeof DeleteRepositoryPolicyResponse$ === "object");
assert(typeof DeleteRepositoryRequest$ === "object");
assert(typeof DeleteRepositoryResponse$ === "object");
assert(typeof DescribeEntitledImagesRequest$ === "object");
assert(typeof DescribeEntitledImagesResponse$ === "object");
assert(typeof DescribeEntitledImageTagsRequest$ === "object");
assert(typeof DescribeEntitledImageTagsResponse$ === "object");
assert(typeof DescribeEntitledRepositoriesRequest$ === "object");
assert(typeof DescribeEntitledRepositoriesResponse$ === "object");
assert(typeof DescribeImageScanFindingsRequest$ === "object");
assert(typeof DescribeImageScanFindingsResponse$ === "object");
assert(typeof DescribeImagesRequest$ === "object");
assert(typeof DescribeImagesResponse$ === "object");
assert(typeof DescribeImageTagsRequest$ === "object");
assert(typeof DescribeImageTagsResponse$ === "object");
assert(typeof DescribePremiumRepositoriesRequest$ === "object");
assert(typeof DescribePremiumRepositoriesResponse$ === "object");
assert(typeof DescribeRegistriesRequest$ === "object");
assert(typeof DescribeRegistriesResponse$ === "object");
assert(typeof DescribeRepositoriesRequest$ === "object");
assert(typeof DescribeRepositoriesResponse$ === "object");
assert(typeof DisassociateRepositoriesRequest$ === "object");
assert(typeof DisassociateRepositoriesResponse$ === "object");
assert(typeof EntitledImageDetail$ === "object");
assert(typeof EntitledImageTagDetail$ === "object");
assert(typeof EntitledRepository$ === "object");
assert(typeof GetAuthorizationTokenRequest$ === "object");
assert(typeof GetAuthorizationTokenResponse$ === "object");
assert(typeof GetDownloadUrlForPublisherReportRequest$ === "object");
assert(typeof GetDownloadUrlForPublisherReportResponse$ === "object");
assert(typeof GetPremiumRepositoryCatalogDataRequest$ === "object");
assert(typeof GetPremiumRepositoryCatalogDataResponse$ === "object");
assert(typeof GetPremiumRepositoryPolicyRequest$ === "object");
assert(typeof GetPremiumRepositoryPolicyResponse$ === "object");
assert(typeof GetRegistryCatalogDataRequest$ === "object");
assert(typeof GetRegistryCatalogDataResponse$ === "object");
assert(typeof GetRepositoryCatalogDataRequest$ === "object");
assert(typeof GetRepositoryCatalogDataResponse$ === "object");
assert(typeof GetRepositoryPolicyRequest$ === "object");
assert(typeof GetRepositoryPolicyResponse$ === "object");
assert(typeof Image$ === "object");
assert(typeof ImageDetail$ === "object");
assert(typeof ImageFailure$ === "object");
assert(typeof ImageIdentifier$ === "object");
assert(typeof ImageScanFinding$ === "object");
assert(typeof ImageScanFindings$ === "object");
assert(typeof ImageScanStatus$ === "object");
assert(typeof ImageTagDetail$ === "object");
assert(typeof InitiateLayerUploadRequest$ === "object");
assert(typeof InitiateLayerUploadResponse$ === "object");
assert(typeof Layer$ === "object");
assert(typeof LayerFailure$ === "object");
assert(typeof ListPublisherReportsRequest$ === "object");
assert(typeof ListPublisherReportsResponse$ === "object");
assert(typeof ListTagsForResourceRequest$ === "object");
assert(typeof ListTagsForResourceResponse$ === "object");
assert(typeof PackageVulnerabilityDetails$ === "object");
assert(typeof PremiumRepository$ === "object");
assert(typeof PublisherReport$ === "object");
assert(typeof PublisherReportPeriod$ === "object");
assert(typeof PutImageRequest$ === "object");
assert(typeof PutImageResponse$ === "object");
assert(typeof PutPremiumRepositoryCatalogDataRequest$ === "object");
assert(typeof PutPremiumRepositoryCatalogDataResponse$ === "object");
assert(typeof PutPremiumRepositoryProductsRequest$ === "object");
assert(typeof PutPremiumRepositoryProductsResponse$ === "object");
assert(typeof PutRegistryCatalogDataRequest$ === "object");
assert(typeof PutRegistryCatalogDataResponse$ === "object");
assert(typeof PutRepositoryCatalogDataRequest$ === "object");
assert(typeof PutRepositoryCatalogDataResponse$ === "object");
assert(typeof Recommendation$ === "object");
assert(typeof ReferencedImageDetail$ === "object");
assert(typeof Registry$ === "object");
assert(typeof RegistryAlias$ === "object");
assert(typeof RegistryCatalogData$ === "object");
assert(typeof Remediation$ === "object");
assert(typeof Repository$ === "object");
assert(typeof RepositoryCatalogData$ === "object");
assert(typeof RepositoryCatalogDataInput$ === "object");
assert(typeof Resource$ === "object");
assert(typeof ResourceDetails$ === "object");
assert(typeof ScoreDetails$ === "object");
assert(typeof SetImageStatusRequest$ === "object");
assert(typeof SetImageStatusResponse$ === "object");
assert(typeof SetPremiumRepositoryPolicyRequest$ === "object");
assert(typeof SetPremiumRepositoryPolicyResponse$ === "object");
assert(typeof SetRepositoryPolicyRequest$ === "object");
assert(typeof SetRepositoryPolicyResponse$ === "object");
assert(typeof SetRepositoryStateRequest$ === "object");
assert(typeof SetRepositoryStateResponse$ === "object");
assert(typeof Tag$ === "object");
assert(typeof TagResourceRequest$ === "object");
assert(typeof TagResourceResponse$ === "object");
assert(typeof UntagResourceRequest$ === "object");
assert(typeof UntagResourceResponse$ === "object");
assert(typeof UploadLayerPartRequest$ === "object");
assert(typeof UploadLayerPartResponse$ === "object");
assert(typeof VulnerablePackage$ === "object");
// enums
assert(typeof FindingSeverity === "object");
assert(typeof ImageFailureCode === "object");
assert(typeof ImageStatus === "object");
assert(typeof LayerAvailability === "object");
assert(typeof LayerFailureCode === "object");
assert(typeof PublisherReportGranularity === "object");
assert(typeof PublisherReportType === "object");
assert(typeof RegistryAliasStatus === "object");
assert(typeof RegistryPremiumStatus === "object");
assert(typeof RepositoryArtifactType === "object");
assert(typeof RepositoryBadge === "object");
assert(typeof RepositoryCategory === "object");
assert(typeof RepositoryState === "object");
assert(typeof RepositoryType === "object");
assert(typeof ScanStatus === "object");
// errors
assert(AssociationAlreadyExistsException.prototype instanceof ECRPUBLICServiceException);
assert(typeof AssociationAlreadyExistsException$ === "object");
assert(AssociationNotFoundException.prototype instanceof ECRPUBLICServiceException);
assert(typeof AssociationNotFoundException$ === "object");
assert(ConflictException.prototype instanceof ECRPUBLICServiceException);
assert(typeof ConflictException$ === "object");
assert(DeletionNotAllowedException.prototype instanceof ECRPUBLICServiceException);
assert(typeof DeletionNotAllowedException$ === "object");
assert(EmptyUploadException.prototype instanceof ECRPUBLICServiceException);
assert(typeof EmptyUploadException$ === "object");
assert(EntitlementNotFoundException.prototype instanceof ECRPUBLICServiceException);
assert(typeof EntitlementNotFoundException$ === "object");
assert(ImageAlreadyExistsException.prototype instanceof ECRPUBLICServiceException);
assert(typeof ImageAlreadyExistsException$ === "object");
assert(ImageDigestDoesNotMatchException.prototype instanceof ECRPUBLICServiceException);
assert(typeof ImageDigestDoesNotMatchException$ === "object");
assert(ImageNotFoundException.prototype instanceof ECRPUBLICServiceException);
assert(typeof ImageNotFoundException$ === "object");
assert(ImageTagAlreadyExistsException.prototype instanceof ECRPUBLICServiceException);
assert(typeof ImageTagAlreadyExistsException$ === "object");
assert(InvalidLayerException.prototype instanceof ECRPUBLICServiceException);
assert(typeof InvalidLayerException$ === "object");
assert(InvalidLayerPartException.prototype instanceof ECRPUBLICServiceException);
assert(typeof InvalidLayerPartException$ === "object");
assert(InvalidParameterException.prototype instanceof ECRPUBLICServiceException);
assert(typeof InvalidParameterException$ === "object");
assert(InvalidTagParameterException.prototype instanceof ECRPUBLICServiceException);
assert(typeof InvalidTagParameterException$ === "object");
assert(LayerAlreadyExistsException.prototype instanceof ECRPUBLICServiceException);
assert(typeof LayerAlreadyExistsException$ === "object");
assert(LayerPartTooSmallException.prototype instanceof ECRPUBLICServiceException);
assert(typeof LayerPartTooSmallException$ === "object");
assert(LayersNotFoundException.prototype instanceof ECRPUBLICServiceException);
assert(typeof LayersNotFoundException$ === "object");
assert(LimitExceededException.prototype instanceof ECRPUBLICServiceException);
assert(typeof LimitExceededException$ === "object");
assert(PublisherReportNotFoundException.prototype instanceof ECRPUBLICServiceException);
assert(typeof PublisherReportNotFoundException$ === "object");
assert(ReferencedImagesNotFoundException.prototype instanceof ECRPUBLICServiceException);
assert(typeof ReferencedImagesNotFoundException$ === "object");
assert(RegistryNotFoundException.prototype instanceof ECRPUBLICServiceException);
assert(typeof RegistryNotFoundException$ === "object");
assert(RepositoryAlreadyExistsException.prototype instanceof ECRPUBLICServiceException);
assert(typeof RepositoryAlreadyExistsException$ === "object");
assert(RepositoryCatalogDataNotFoundException.prototype instanceof ECRPUBLICServiceException);
assert(typeof RepositoryCatalogDataNotFoundException$ === "object");
assert(RepositoryNotEmptyException.prototype instanceof ECRPUBLICServiceException);
assert(typeof RepositoryNotEmptyException$ === "object");
assert(RepositoryNotFoundException.prototype instanceof ECRPUBLICServiceException);
assert(typeof RepositoryNotFoundException$ === "object");
assert(RepositoryPolicyNotFoundException.prototype instanceof ECRPUBLICServiceException);
assert(typeof RepositoryPolicyNotFoundException$ === "object");
assert(ScanNotFoundException.prototype instanceof ECRPUBLICServiceException);
assert(typeof ScanNotFoundException$ === "object");
assert(ServerException.prototype instanceof ECRPUBLICServiceException);
assert(typeof ServerException$ === "object");
assert(TooManyTagsException.prototype instanceof ECRPUBLICServiceException);
assert(typeof TooManyTagsException$ === "object");
assert(UnsupportedCommandException.prototype instanceof ECRPUBLICServiceException);
assert(typeof UnsupportedCommandException$ === "object");
assert(UploadNotFoundException.prototype instanceof ECRPUBLICServiceException);
assert(typeof UploadNotFoundException$ === "object");
assert(ValidationException.prototype instanceof ECRPUBLICServiceException);
assert(typeof ValidationException$ === "object");
assert(ECRPUBLICServiceException.prototype instanceof Error);
// waiters
assert(typeof waitForImageScanComplete === "function");
assert(typeof waitUntilImageScanComplete === "function");
// paginators
assert(typeof paginateDescribeEntitledImageTags === "function");
assert(typeof paginateDescribeEntitledImages === "function");
assert(typeof paginateDescribeEntitledRepositories === "function");
assert(typeof paginateDescribeImageScanFindings === "function");
assert(typeof paginateDescribeImageTags === "function");
assert(typeof paginateDescribeImages === "function");
assert(typeof paginateDescribePremiumRepositories === "function");
assert(typeof paginateDescribeRegistries === "function");
assert(typeof paginateDescribeRepositories === "function");
assert(typeof paginateListPublisherReports === "function");
console.log(`ECRPUBLIC index test passed.`);
