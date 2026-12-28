import {
  AccessDeniedException,
  AccessDeniedException$,
  AssignmentCategory,
  AssignmentSummary$,
  AssignmentType,
  BatchDescribeErrorCode,
  BatchDescribeGroups$,
  BatchDescribeGroupsCommand,
  BatchDescribeGroupsError$,
  BatchDescribeGroupsRequest$,
  BatchDescribeGroupsResponse$,
  BatchDescribeUsers$,
  BatchDescribeUsersCommand,
  BatchDescribeUsersError$,
  BatchDescribeUsersRequest$,
  BatchDescribeUsersResponse$,
  ConflictException,
  ConflictException$,
  CreateAssignment$,
  CreateAssignmentCommand,
  CreateAssignmentRequest$,
  CreateAssignmentResponse$,
  CreateProfile$,
  CreateProfileCommand,
  CreateProfileRequest$,
  CreateProfileResponse$,
  CreditPool$,
  CreditPurchase$,
  CreditPurchaseSource,
  CreditPurchaseStatus,
  DeleteAssignment$,
  DeleteAssignmentCommand,
  DeleteAssignmentRequest$,
  DeleteAssignmentResponse$,
  DeleteProfile$,
  DeleteProfileCommand,
  DeleteProfileRequest$,
  DeleteProfileResponse$,
  DeletionMode,
  DeletionScope,
  ExternalIdentityDetails$,
  ExternalIdentitySource$,
  GetPaymentModelEligibility$,
  GetPaymentModelEligibilityCommand,
  GetPaymentModelEligibilityRequest$,
  GetPaymentModelEligibilityResponse$,
  Group$,
  IdentityDetails$,
  IdentitySource$,
  InternalServerException,
  InternalServerException$,
  KiroAdmin,
  KiroAdminClient,
  KiroAdminServiceException,
  ListAssignments$,
  ListAssignmentsCommand,
  ListAssignmentsRequest$,
  ListAssignmentsResponse$,
  ListCreditPurchases$,
  ListCreditPurchasesCommand,
  ListCreditPurchasesRequest$,
  ListCreditPurchasesResponse$,
  ListGroups$,
  ListGroupsCommand,
  ListGroupsRequest$,
  ListGroupsResponse$,
  ListProfiles$,
  ListProfilesCommand,
  ListProfilesRequest$,
  ListProfilesResponse$,
  ListUsageLimits$,
  ListUsageLimitsCommand,
  ListUsageLimitsRequest$,
  ListUsageLimitsResponse$,
  ListUsers$,
  ListUsersCommand,
  ListUsersRequest$,
  ListUsersResponse$,
  Name$,
  OIDCClaimKeys$,
  paginateListAssignments,
  paginateListCreditPurchases,
  paginateListGroups,
  paginateListProfiles,
  paginateListUsageLimits,
  paginateListUsers,
  PaymentModel,
  PrincipalType,
  Profile$,
  ProfileStatus,
  RecommendationsWithReferencesPreference,
  ReferenceTrackerConfiguration$,
  ResourceNotFoundException,
  ResourceNotFoundException$,
  ResourceType,
  SetUsageLimit$,
  SetUsageLimitCommand,
  SetUsageLimitRequest$,
  SetUsageLimitResponse$,
  SSOIdentityDetails$,
  SSOIdentitySource$,
  SubscriptionStartType,
  SubscriptionType,
  Tag$,
  ThrottlingException,
  ThrottlingException$,
  UpdateAssignment$,
  UpdateAssignmentCommand,
  UpdateAssignmentRequest$,
  UpdateAssignmentResponse$,
  UpdateProfile$,
  UpdateProfileCommand,
  UpdateProfileRequest$,
  UpdateProfileResponse$,
  UsageLimitScope,
  UsageLimitSummary$,
  User$,
  ValidationException,
  ValidationException$,
  ValidationExceptionReason,
  waitForProfileActive,
  waitUntilProfileActive,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof KiroAdminClient === "function");
assert(typeof KiroAdmin === "function");
// commands
assert(typeof BatchDescribeGroupsCommand === "function");
assert(typeof BatchDescribeGroups$ === "object");
assert(typeof BatchDescribeUsersCommand === "function");
assert(typeof BatchDescribeUsers$ === "object");
assert(typeof CreateAssignmentCommand === "function");
assert(typeof CreateAssignment$ === "object");
assert(typeof CreateProfileCommand === "function");
assert(typeof CreateProfile$ === "object");
assert(typeof DeleteAssignmentCommand === "function");
assert(typeof DeleteAssignment$ === "object");
assert(typeof DeleteProfileCommand === "function");
assert(typeof DeleteProfile$ === "object");
assert(typeof GetPaymentModelEligibilityCommand === "function");
assert(typeof GetPaymentModelEligibility$ === "object");
assert(typeof ListAssignmentsCommand === "function");
assert(typeof ListAssignments$ === "object");
assert(typeof ListCreditPurchasesCommand === "function");
assert(typeof ListCreditPurchases$ === "object");
assert(typeof ListGroupsCommand === "function");
assert(typeof ListGroups$ === "object");
assert(typeof ListProfilesCommand === "function");
assert(typeof ListProfiles$ === "object");
assert(typeof ListUsageLimitsCommand === "function");
assert(typeof ListUsageLimits$ === "object");
assert(typeof ListUsersCommand === "function");
assert(typeof ListUsers$ === "object");
assert(typeof SetUsageLimitCommand === "function");
assert(typeof SetUsageLimit$ === "object");
assert(typeof UpdateAssignmentCommand === "function");
assert(typeof UpdateAssignment$ === "object");
assert(typeof UpdateProfileCommand === "function");
assert(typeof UpdateProfile$ === "object");
// structural schemas
assert(typeof AssignmentSummary$ === "object");
assert(typeof BatchDescribeGroupsError$ === "object");
assert(typeof BatchDescribeGroupsRequest$ === "object");
assert(typeof BatchDescribeGroupsResponse$ === "object");
assert(typeof BatchDescribeUsersError$ === "object");
assert(typeof BatchDescribeUsersRequest$ === "object");
assert(typeof BatchDescribeUsersResponse$ === "object");
assert(typeof CreateAssignmentRequest$ === "object");
assert(typeof CreateAssignmentResponse$ === "object");
assert(typeof CreateProfileRequest$ === "object");
assert(typeof CreateProfileResponse$ === "object");
assert(typeof CreditPool$ === "object");
assert(typeof CreditPurchase$ === "object");
assert(typeof DeleteAssignmentRequest$ === "object");
assert(typeof DeleteAssignmentResponse$ === "object");
assert(typeof DeleteProfileRequest$ === "object");
assert(typeof DeleteProfileResponse$ === "object");
assert(typeof ExternalIdentityDetails$ === "object");
assert(typeof ExternalIdentitySource$ === "object");
assert(typeof GetPaymentModelEligibilityRequest$ === "object");
assert(typeof GetPaymentModelEligibilityResponse$ === "object");
assert(typeof Group$ === "object");
assert(typeof IdentityDetails$ === "object");
assert(typeof IdentitySource$ === "object");
assert(typeof ListAssignmentsRequest$ === "object");
assert(typeof ListAssignmentsResponse$ === "object");
assert(typeof ListCreditPurchasesRequest$ === "object");
assert(typeof ListCreditPurchasesResponse$ === "object");
assert(typeof ListGroupsRequest$ === "object");
assert(typeof ListGroupsResponse$ === "object");
assert(typeof ListProfilesRequest$ === "object");
assert(typeof ListProfilesResponse$ === "object");
assert(typeof ListUsageLimitsRequest$ === "object");
assert(typeof ListUsageLimitsResponse$ === "object");
assert(typeof ListUsersRequest$ === "object");
assert(typeof ListUsersResponse$ === "object");
assert(typeof Name$ === "object");
assert(typeof OIDCClaimKeys$ === "object");
assert(typeof Profile$ === "object");
assert(typeof ReferenceTrackerConfiguration$ === "object");
assert(typeof SetUsageLimitRequest$ === "object");
assert(typeof SetUsageLimitResponse$ === "object");
assert(typeof SSOIdentityDetails$ === "object");
assert(typeof SSOIdentitySource$ === "object");
assert(typeof Tag$ === "object");
assert(typeof UpdateAssignmentRequest$ === "object");
assert(typeof UpdateAssignmentResponse$ === "object");
assert(typeof UpdateProfileRequest$ === "object");
assert(typeof UpdateProfileResponse$ === "object");
assert(typeof UsageLimitSummary$ === "object");
assert(typeof User$ === "object");
// enums
assert(typeof AssignmentCategory === "object");
assert(typeof AssignmentType === "object");
assert(typeof BatchDescribeErrorCode === "object");
assert(typeof CreditPurchaseSource === "object");
assert(typeof CreditPurchaseStatus === "object");
assert(typeof DeletionMode === "object");
assert(typeof DeletionScope === "object");
assert(typeof PaymentModel === "object");
assert(typeof PrincipalType === "object");
assert(typeof ProfileStatus === "object");
assert(typeof RecommendationsWithReferencesPreference === "object");
assert(typeof ResourceType === "object");
assert(typeof SubscriptionStartType === "object");
assert(typeof SubscriptionType === "object");
assert(typeof UsageLimitScope === "object");
assert(typeof ValidationExceptionReason === "object");
// errors
assert(AccessDeniedException.prototype instanceof KiroAdminServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(ConflictException.prototype instanceof KiroAdminServiceException);
assert(typeof ConflictException$ === "object");
assert(InternalServerException.prototype instanceof KiroAdminServiceException);
assert(typeof InternalServerException$ === "object");
assert(ResourceNotFoundException.prototype instanceof KiroAdminServiceException);
assert(typeof ResourceNotFoundException$ === "object");
assert(ThrottlingException.prototype instanceof KiroAdminServiceException);
assert(typeof ThrottlingException$ === "object");
assert(ValidationException.prototype instanceof KiroAdminServiceException);
assert(typeof ValidationException$ === "object");
assert(KiroAdminServiceException.prototype instanceof Error);
// waiters
assert(typeof waitForProfileActive === "function");
assert(typeof waitUntilProfileActive === "function");
// paginators
assert(typeof paginateListAssignments === "function");
assert(typeof paginateListCreditPurchases === "function");
assert(typeof paginateListGroups === "function");
assert(typeof paginateListProfiles === "function");
assert(typeof paginateListUsageLimits === "function");
assert(typeof paginateListUsers === "function");
console.log(`KiroAdmin index test passed.`);
