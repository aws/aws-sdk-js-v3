import {
  AccessDeniedException,
  AccessDeniedException$,
  BadRequestException,
  BadRequestException$,
  ConflictException,
  ConflictException$,
  CreateDataSubscription$,
  CreateDataSubscriptionCommand,
  CreateDataSubscriptionInput$,
  CreateDataSubscriptionOutput$,
  DataSubscriptionSummary$,
  DeleteDataSubscription$,
  DeleteDataSubscriptionCommand,
  DeleteDataSubscriptionInput$,
  DeleteDataSubscriptionOutput$,
  DeliveryMethod,
  DeliveryStatus,
  GetBuyerDashboard$,
  GetBuyerDashboardCommand,
  GetBuyerDashboardInput$,
  GetBuyerDashboardOutput$,
  GetDataSubscription$,
  GetDataSubscriptionCommand,
  GetDataSubscriptionInput$,
  GetDataSubscriptionOutput$,
  IdempotentParameterMismatchException,
  IdempotentParameterMismatchException$,
  InternalServerException,
  InternalServerException$,
  KmsKeyAccessException,
  KmsKeyAccessException$,
  ListDataSubscriptions$,
  ListDataSubscriptionsCommand,
  ListDataSubscriptionsInput$,
  ListDataSubscriptionsOutput$,
  ListTagsForResource$,
  ListTagsForResourceCommand,
  ListTagsForResourceInput$,
  ListTagsForResourceOutput$,
  MarketplaceReporting,
  MarketplaceReportingClient,
  MarketplaceReportingServiceException,
  paginateListDataSubscriptions,
  ResourceNotFoundException,
  ResourceNotFoundException$,
  S3AccessException,
  S3AccessException$,
  ServiceQuotaExceededException,
  ServiceQuotaExceededException$,
  TagResource$,
  TagResourceCommand,
  TagResourceInput$,
  TagResourceOutput$,
  ThrottlingException,
  ThrottlingException$,
  UnauthorizedException,
  UnauthorizedException$,
  UntagResource$,
  UntagResourceCommand,
  UntagResourceInput$,
  UntagResourceOutput$,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof MarketplaceReportingClient === "function");
assert(typeof MarketplaceReporting === "function");
// commands
assert(typeof CreateDataSubscriptionCommand === "function");
assert(typeof CreateDataSubscription$ === "object");
assert(typeof DeleteDataSubscriptionCommand === "function");
assert(typeof DeleteDataSubscription$ === "object");
assert(typeof GetBuyerDashboardCommand === "function");
assert(typeof GetBuyerDashboard$ === "object");
assert(typeof GetDataSubscriptionCommand === "function");
assert(typeof GetDataSubscription$ === "object");
assert(typeof ListDataSubscriptionsCommand === "function");
assert(typeof ListDataSubscriptions$ === "object");
assert(typeof ListTagsForResourceCommand === "function");
assert(typeof ListTagsForResource$ === "object");
assert(typeof TagResourceCommand === "function");
assert(typeof TagResource$ === "object");
assert(typeof UntagResourceCommand === "function");
assert(typeof UntagResource$ === "object");
// structural schemas
assert(typeof CreateDataSubscriptionInput$ === "object");
assert(typeof CreateDataSubscriptionOutput$ === "object");
assert(typeof DataSubscriptionSummary$ === "object");
assert(typeof DeleteDataSubscriptionInput$ === "object");
assert(typeof DeleteDataSubscriptionOutput$ === "object");
assert(typeof GetBuyerDashboardInput$ === "object");
assert(typeof GetBuyerDashboardOutput$ === "object");
assert(typeof GetDataSubscriptionInput$ === "object");
assert(typeof GetDataSubscriptionOutput$ === "object");
assert(typeof ListDataSubscriptionsInput$ === "object");
assert(typeof ListDataSubscriptionsOutput$ === "object");
assert(typeof ListTagsForResourceInput$ === "object");
assert(typeof ListTagsForResourceOutput$ === "object");
assert(typeof TagResourceInput$ === "object");
assert(typeof TagResourceOutput$ === "object");
assert(typeof UntagResourceInput$ === "object");
assert(typeof UntagResourceOutput$ === "object");
// enums
assert(typeof DeliveryMethod === "object");
assert(typeof DeliveryStatus === "object");
// errors
assert(AccessDeniedException.prototype instanceof MarketplaceReportingServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(BadRequestException.prototype instanceof MarketplaceReportingServiceException);
assert(typeof BadRequestException$ === "object");
assert(ConflictException.prototype instanceof MarketplaceReportingServiceException);
assert(typeof ConflictException$ === "object");
assert(IdempotentParameterMismatchException.prototype instanceof MarketplaceReportingServiceException);
assert(typeof IdempotentParameterMismatchException$ === "object");
assert(InternalServerException.prototype instanceof MarketplaceReportingServiceException);
assert(typeof InternalServerException$ === "object");
assert(KmsKeyAccessException.prototype instanceof MarketplaceReportingServiceException);
assert(typeof KmsKeyAccessException$ === "object");
assert(ResourceNotFoundException.prototype instanceof MarketplaceReportingServiceException);
assert(typeof ResourceNotFoundException$ === "object");
assert(S3AccessException.prototype instanceof MarketplaceReportingServiceException);
assert(typeof S3AccessException$ === "object");
assert(ServiceQuotaExceededException.prototype instanceof MarketplaceReportingServiceException);
assert(typeof ServiceQuotaExceededException$ === "object");
assert(ThrottlingException.prototype instanceof MarketplaceReportingServiceException);
assert(typeof ThrottlingException$ === "object");
assert(UnauthorizedException.prototype instanceof MarketplaceReportingServiceException);
assert(typeof UnauthorizedException$ === "object");
assert(MarketplaceReportingServiceException.prototype instanceof Error);
// paginators
assert(typeof paginateListDataSubscriptions === "function");
console.log(`MarketplaceReporting index test passed.`);
