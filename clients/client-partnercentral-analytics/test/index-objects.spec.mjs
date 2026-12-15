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
  DeliveryState,
  DeliveryStatus,
  GetDataSubscription$,
  GetDataSubscriptionCommand,
  GetDataSubscriptionInput$,
  GetDataSubscriptionOutput$,
  IdempotentParameterMismatchException,
  IdempotentParameterMismatchException$,
  InitialDeliveryProgress$,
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
  paginateListDataSubscriptions,
  PartnerCentralAnalytics,
  PartnerCentralAnalyticsClient,
  PartnerCentralAnalyticsServiceException,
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
  TooManyRequestsException,
  TooManyRequestsException$,
  UntagResource$,
  UntagResourceCommand,
  UntagResourceInput$,
  UntagResourceOutput$,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof PartnerCentralAnalyticsClient === "function");
assert(typeof PartnerCentralAnalytics === "function");
// commands
assert(typeof CreateDataSubscriptionCommand === "function");
assert(typeof CreateDataSubscription$ === "object");
assert(typeof DeleteDataSubscriptionCommand === "function");
assert(typeof DeleteDataSubscription$ === "object");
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
assert(typeof GetDataSubscriptionInput$ === "object");
assert(typeof GetDataSubscriptionOutput$ === "object");
assert(typeof InitialDeliveryProgress$ === "object");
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
assert(typeof DeliveryState === "object");
assert(typeof DeliveryStatus === "object");
// errors
assert(AccessDeniedException.prototype instanceof PartnerCentralAnalyticsServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(BadRequestException.prototype instanceof PartnerCentralAnalyticsServiceException);
assert(typeof BadRequestException$ === "object");
assert(ConflictException.prototype instanceof PartnerCentralAnalyticsServiceException);
assert(typeof ConflictException$ === "object");
assert(IdempotentParameterMismatchException.prototype instanceof PartnerCentralAnalyticsServiceException);
assert(typeof IdempotentParameterMismatchException$ === "object");
assert(InternalServerException.prototype instanceof PartnerCentralAnalyticsServiceException);
assert(typeof InternalServerException$ === "object");
assert(KmsKeyAccessException.prototype instanceof PartnerCentralAnalyticsServiceException);
assert(typeof KmsKeyAccessException$ === "object");
assert(ResourceNotFoundException.prototype instanceof PartnerCentralAnalyticsServiceException);
assert(typeof ResourceNotFoundException$ === "object");
assert(S3AccessException.prototype instanceof PartnerCentralAnalyticsServiceException);
assert(typeof S3AccessException$ === "object");
assert(ServiceQuotaExceededException.prototype instanceof PartnerCentralAnalyticsServiceException);
assert(typeof ServiceQuotaExceededException$ === "object");
assert(TooManyRequestsException.prototype instanceof PartnerCentralAnalyticsServiceException);
assert(typeof TooManyRequestsException$ === "object");
assert(PartnerCentralAnalyticsServiceException.prototype instanceof Error);
// paginators
assert(typeof paginateListDataSubscriptions === "function");
console.log(`PartnerCentralAnalytics index test passed.`);
