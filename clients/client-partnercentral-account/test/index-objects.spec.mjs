import {
  AcceptConnectionInvitation$,
  AcceptConnectionInvitationCommand,
  AcceptConnectionInvitationRequest$,
  AcceptConnectionInvitationResponse$,
  AccessDeniedException,
  AccessDeniedException$,
  AccessDeniedExceptionReason,
  AccessType,
  AccountSummary$,
  AllianceLeadContact$,
  AssociateAwsTrainingCertificationEmailDomain$,
  AssociateAwsTrainingCertificationEmailDomainCommand,
  AssociateAwsTrainingCertificationEmailDomainRequest$,
  AssociateAwsTrainingCertificationEmailDomainResponse$,
  AssociateBusinessPlan$,
  AssociateBusinessPlanCommand,
  AssociateBusinessPlanRequest$,
  AssociateBusinessPlanResponse$,
  AssociationSummary$,
  AttachmentDetail$,
  AttachmentSource,
  AttachmentSummary$,
  AwsEngagement,
  BusinessPlanAttachmentImportTask$,
  BusinessPlanAttachmentImportTaskStatus,
  BusinessPlanErrorDetail$,
  BusinessPlanHistoryAction,
  BusinessPlanHistoryAttributeChange$,
  BusinessPlanHistoryChangeActor,
  BusinessPlanHistoryEntry$,
  BusinessPlanHistoryScope,
  BusinessPlanItemStage,
  BusinessPlanItemStatus,
  BusinessPlanItemSummary$,
  BusinessPlanItemType,
  BusinessPlanLocation,
  BusinessPlanStatus,
  BusinessPlanSubmissionTask$,
  BusinessPlanSubmissionTaskStatus,
  BusinessPlanSummary$,
  BusinessValidationCode,
  BusinessValidationError$,
  BusinessVerificationDetails$,
  BusinessVerificationResponse$,
  CancelBusinessPlan$,
  CancelBusinessPlanCommand,
  CancelBusinessPlanRequest$,
  CancelBusinessPlanResponse$,
  CancelBusinessPlanSubmissionTask$,
  CancelBusinessPlanSubmissionTaskCommand,
  CancelBusinessPlanSubmissionTaskRequest$,
  CancelBusinessPlanSubmissionTaskResponse$,
  CancelConnection$,
  CancelConnectionCommand,
  CancelConnectionInvitation$,
  CancelConnectionInvitationCommand,
  CancelConnectionInvitationRequest$,
  CancelConnectionInvitationResponse$,
  CancelConnectionRequest$,
  CancelConnectionResponse$,
  CancelProfileUpdateTask$,
  CancelProfileUpdateTaskCommand,
  CancelProfileUpdateTaskRequest$,
  CancelProfileUpdateTaskResponse$,
  CompletionStatus,
  ConflictException,
  ConflictException$,
  ConflictExceptionReason,
  Connection$,
  ConnectionInvitationSummary$,
  ConnectionSummary$,
  ConnectionType,
  ConnectionTypeDetail$,
  ConnectionTypeStatus,
  ConnectionTypeSummary$,
  CreateBusinessPlan$,
  CreateBusinessPlanCommand,
  CreateBusinessPlanItem$,
  CreateBusinessPlanItemCommand,
  CreateBusinessPlanItemRequest$,
  CreateBusinessPlanItemResponse$,
  CreateBusinessPlanRequest$,
  CreateBusinessPlanResponse$,
  CreateConnectionInvitation$,
  CreateConnectionInvitationCommand,
  CreateConnectionInvitationRequest$,
  CreateConnectionInvitationResponse$,
  CreatePartner$,
  CreatePartnerCommand,
  CreatePartnerRequest$,
  CreatePartnerResponse$,
  DeleteBusinessPlanAttachment$,
  DeleteBusinessPlanAttachmentCommand,
  DeleteBusinessPlanAttachmentRequest$,
  DeleteBusinessPlanAttachmentResponse$,
  DeleteBusinessPlanItem$,
  DeleteBusinessPlanItemCommand,
  DeleteBusinessPlanItemRequest$,
  DeleteBusinessPlanItemResponse$,
  DisassociateAwsTrainingCertificationEmailDomain$,
  DisassociateAwsTrainingCertificationEmailDomainCommand,
  DisassociateAwsTrainingCertificationEmailDomainRequest$,
  DisassociateAwsTrainingCertificationEmailDomainResponse$,
  DisassociateBusinessPlan$,
  DisassociateBusinessPlanCommand,
  DisassociateBusinessPlanRequest$,
  DisassociateBusinessPlanResponse$,
  ErrorDetail$,
  FieldValidationCode,
  FieldValidationError$,
  GetAllianceLeadContact$,
  GetAllianceLeadContactCommand,
  GetAllianceLeadContactRequest$,
  GetAllianceLeadContactResponse$,
  GetBusinessPlan$,
  GetBusinessPlanAttachment$,
  GetBusinessPlanAttachmentCommand,
  GetBusinessPlanAttachmentImportTask$,
  GetBusinessPlanAttachmentImportTaskCommand,
  GetBusinessPlanAttachmentImportTaskRequest$,
  GetBusinessPlanAttachmentImportTaskResponse$,
  GetBusinessPlanAttachmentRequest$,
  GetBusinessPlanAttachmentResponse$,
  GetBusinessPlanCommand,
  GetBusinessPlanItem$,
  GetBusinessPlanItemCommand,
  GetBusinessPlanItemRequest$,
  GetBusinessPlanItemResponse$,
  GetBusinessPlanItemSchema$,
  GetBusinessPlanItemSchemaCommand,
  GetBusinessPlanItemSchemaRequest$,
  GetBusinessPlanItemSchemaResponse$,
  GetBusinessPlanRequest$,
  GetBusinessPlanResponse$,
  GetBusinessPlanSettings$,
  GetBusinessPlanSettingsCommand,
  GetBusinessPlanSettingsRequest$,
  GetBusinessPlanSettingsResponse$,
  GetBusinessPlanSubmissionTask$,
  GetBusinessPlanSubmissionTaskCommand,
  GetBusinessPlanSubmissionTaskRequest$,
  GetBusinessPlanSubmissionTaskResponse$,
  GetConnection$,
  GetConnectionCommand,
  GetConnectionInvitation$,
  GetConnectionInvitationCommand,
  GetConnectionInvitationRequest$,
  GetConnectionInvitationResponse$,
  GetConnectionPreferences$,
  GetConnectionPreferencesCommand,
  GetConnectionPreferencesRequest$,
  GetConnectionPreferencesResponse$,
  GetConnectionRequest$,
  GetConnectionResponse$,
  GetPartner$,
  GetPartnerCommand,
  GetPartnerRequest$,
  GetPartnerResponse$,
  GetProfileUpdateTask$,
  GetProfileUpdateTaskCommand,
  GetProfileUpdateTaskRequest$,
  GetProfileUpdateTaskResponse$,
  GetProfileVisibility$,
  GetProfileVisibilityCommand,
  GetProfileVisibilityRequest$,
  GetProfileVisibilityResponse$,
  GetQualificationsAssociationDetails$,
  GetQualificationsAssociationDetailsCommand,
  GetQualificationsAssociationDetailsRequest$,
  GetQualificationsAssociationDetailsResponse$,
  GetQualificationsAssociationTask$,
  GetQualificationsAssociationTaskCommand,
  GetQualificationsAssociationTaskRequest$,
  GetQualificationsAssociationTaskResponse$,
  GetQualificationsDisassociationTask$,
  GetQualificationsDisassociationTaskCommand,
  GetQualificationsDisassociationTaskRequest$,
  GetQualificationsDisassociationTaskResponse$,
  GetVerification$,
  GetVerificationCommand,
  GetVerificationRequest$,
  GetVerificationResponse$,
  Headquarters$,
  IndustrySegment,
  InternalServerException,
  InternalServerException$,
  InvitationStatus,
  ListBusinessPlanAssociations$,
  ListBusinessPlanAssociationsCommand,
  ListBusinessPlanAssociationsRequest$,
  ListBusinessPlanAssociationsResponse$,
  ListBusinessPlanAttachmentImportTasks$,
  ListBusinessPlanAttachmentImportTasksCommand,
  ListBusinessPlanAttachmentImportTasksRequest$,
  ListBusinessPlanAttachmentImportTasksResponse$,
  ListBusinessPlanAttachments$,
  ListBusinessPlanAttachmentsCommand,
  ListBusinessPlanAttachmentsRequest$,
  ListBusinessPlanAttachmentsResponse$,
  ListBusinessPlanHistory$,
  ListBusinessPlanHistoryCommand,
  ListBusinessPlanHistoryRequest$,
  ListBusinessPlanHistoryResponse$,
  ListBusinessPlanItems$,
  ListBusinessPlanItemsCommand,
  ListBusinessPlanItemsRequest$,
  ListBusinessPlanItemsResponse$,
  ListBusinessPlans$,
  ListBusinessPlansCommand,
  ListBusinessPlansRequest$,
  ListBusinessPlansResponse$,
  ListBusinessPlanSubmissionTasks$,
  ListBusinessPlanSubmissionTasksCommand,
  ListBusinessPlanSubmissionTasksRequest$,
  ListBusinessPlanSubmissionTasksResponse$,
  ListConnectionInvitations$,
  ListConnectionInvitationsCommand,
  ListConnectionInvitationsRequest$,
  ListConnectionInvitationsResponse$,
  ListConnections$,
  ListConnectionsCommand,
  ListConnectionsRequest$,
  ListConnectionsResponse$,
  ListPartners$,
  ListPartnersCommand,
  ListPartnersRequest$,
  ListPartnersResponse$,
  ListTagsForResource$,
  ListTagsForResourceCommand,
  ListTagsForResourceRequest$,
  ListTagsForResourceResponse$,
  LocalizedContent$,
  paginateListBusinessPlanAssociations,
  paginateListBusinessPlanAttachmentImportTasks,
  paginateListBusinessPlanAttachments,
  paginateListBusinessPlanHistory,
  paginateListBusinessPlanItems,
  paginateListBusinessPlans,
  paginateListBusinessPlanSubmissionTasks,
  paginateListConnectionInvitations,
  paginateListConnections,
  paginateListPartners,
  Participant$,
  ParticipantType,
  PartnerCentralAccount,
  PartnerCentralAccountClient,
  PartnerCentralAccountServiceException,
  PartnerDomain$,
  PartnerProfile$,
  PartnerProfileSummary$,
  PartnerSummary$,
  PrimarySolutionType,
  ProfileTaskStatus,
  ProfileValidationErrorReason,
  ProfileVisibility,
  PutAllianceLeadContact$,
  PutAllianceLeadContactCommand,
  PutAllianceLeadContactRequest$,
  PutAllianceLeadContactResponse$,
  PutBusinessPlanSettings$,
  PutBusinessPlanSettingsCommand,
  PutBusinessPlanSettingsRequest$,
  PutBusinessPlanSettingsResponse$,
  PutProfileVisibility$,
  PutProfileVisibilityCommand,
  PutProfileVisibilityRequest$,
  PutProfileVisibilityResponse$,
  QualificationsAssociationPartner$,
  QualificationsAssociationStatus,
  QualificationsAssociationTaskStatus,
  QualificationsDisassociationTaskStatus,
  RegistrantVerificationDetails$,
  RegistrantVerificationResponse$,
  RejectConnectionInvitation$,
  RejectConnectionInvitationCommand,
  RejectConnectionInvitationRequest$,
  RejectConnectionInvitationResponse$,
  ResourceNotFoundException,
  ResourceNotFoundException$,
  ResourceNotFoundExceptionReason,
  SellerProfileSummary$,
  SendEmailVerificationCode$,
  SendEmailVerificationCodeCommand,
  SendEmailVerificationCodeRequest$,
  SendEmailVerificationCodeResponse$,
  ServiceQuotaExceededException,
  ServiceQuotaExceededException$,
  ServiceQuotaExceededExceptionReason,
  StartBusinessPlanAttachmentImportTask$,
  StartBusinessPlanAttachmentImportTaskCommand,
  StartBusinessPlanAttachmentImportTaskRequest$,
  StartBusinessPlanAttachmentImportTaskResponse$,
  StartBusinessPlanSubmissionTask$,
  StartBusinessPlanSubmissionTaskCommand,
  StartBusinessPlanSubmissionTaskRequest$,
  StartBusinessPlanSubmissionTaskResponse$,
  StartProfileUpdateTask$,
  StartProfileUpdateTaskCommand,
  StartProfileUpdateTaskRequest$,
  StartProfileUpdateTaskResponse$,
  StartQualificationsAssociationTask$,
  StartQualificationsAssociationTaskCommand,
  StartQualificationsAssociationTaskRequest$,
  StartQualificationsAssociationTaskResponse$,
  StartQualificationsDisassociationTask$,
  StartQualificationsDisassociationTaskCommand,
  StartQualificationsDisassociationTaskRequest$,
  StartQualificationsDisassociationTaskResponse$,
  StartVerification$,
  StartVerificationCommand,
  StartVerificationRequest$,
  StartVerificationResponse$,
  Tag$,
  TagResource$,
  TagResourceCommand,
  TagResourceRequest$,
  TagResourceResponse$,
  TaskDetails$,
  ThrottlingException,
  ThrottlingException$,
  UntagResource$,
  UntagResourceCommand,
  UntagResourceRequest$,
  UntagResourceResponse$,
  UpdateBusinessPlan$,
  UpdateBusinessPlanCommand,
  UpdateBusinessPlanItem$,
  UpdateBusinessPlanItemCommand,
  UpdateBusinessPlanItemRequest$,
  UpdateBusinessPlanItemResponse$,
  UpdateBusinessPlanRequest$,
  UpdateBusinessPlanResponse$,
  UpdateConnectionPreferences$,
  UpdateConnectionPreferencesCommand,
  UpdateConnectionPreferencesRequest$,
  UpdateConnectionPreferencesResponse$,
  ValidationError$,
  ValidationException,
  ValidationException$,
  ValidationExceptionReason,
  VerificationDetails$,
  VerificationResponseDetails$,
  VerificationStatus,
  VerificationType,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof PartnerCentralAccountClient === "function");
assert(typeof PartnerCentralAccount === "function");
// commands
assert(typeof AcceptConnectionInvitationCommand === "function");
assert(typeof AcceptConnectionInvitation$ === "object");
assert(typeof AssociateAwsTrainingCertificationEmailDomainCommand === "function");
assert(typeof AssociateAwsTrainingCertificationEmailDomain$ === "object");
assert(typeof AssociateBusinessPlanCommand === "function");
assert(typeof AssociateBusinessPlan$ === "object");
assert(typeof CancelBusinessPlanCommand === "function");
assert(typeof CancelBusinessPlan$ === "object");
assert(typeof CancelBusinessPlanSubmissionTaskCommand === "function");
assert(typeof CancelBusinessPlanSubmissionTask$ === "object");
assert(typeof CancelConnectionCommand === "function");
assert(typeof CancelConnection$ === "object");
assert(typeof CancelConnectionInvitationCommand === "function");
assert(typeof CancelConnectionInvitation$ === "object");
assert(typeof CancelProfileUpdateTaskCommand === "function");
assert(typeof CancelProfileUpdateTask$ === "object");
assert(typeof CreateBusinessPlanCommand === "function");
assert(typeof CreateBusinessPlan$ === "object");
assert(typeof CreateBusinessPlanItemCommand === "function");
assert(typeof CreateBusinessPlanItem$ === "object");
assert(typeof CreateConnectionInvitationCommand === "function");
assert(typeof CreateConnectionInvitation$ === "object");
assert(typeof CreatePartnerCommand === "function");
assert(typeof CreatePartner$ === "object");
assert(typeof DeleteBusinessPlanAttachmentCommand === "function");
assert(typeof DeleteBusinessPlanAttachment$ === "object");
assert(typeof DeleteBusinessPlanItemCommand === "function");
assert(typeof DeleteBusinessPlanItem$ === "object");
assert(typeof DisassociateAwsTrainingCertificationEmailDomainCommand === "function");
assert(typeof DisassociateAwsTrainingCertificationEmailDomain$ === "object");
assert(typeof DisassociateBusinessPlanCommand === "function");
assert(typeof DisassociateBusinessPlan$ === "object");
assert(typeof GetAllianceLeadContactCommand === "function");
assert(typeof GetAllianceLeadContact$ === "object");
assert(typeof GetBusinessPlanCommand === "function");
assert(typeof GetBusinessPlan$ === "object");
assert(typeof GetBusinessPlanAttachmentCommand === "function");
assert(typeof GetBusinessPlanAttachment$ === "object");
assert(typeof GetBusinessPlanAttachmentImportTaskCommand === "function");
assert(typeof GetBusinessPlanAttachmentImportTask$ === "object");
assert(typeof GetBusinessPlanItemCommand === "function");
assert(typeof GetBusinessPlanItem$ === "object");
assert(typeof GetBusinessPlanItemSchemaCommand === "function");
assert(typeof GetBusinessPlanItemSchema$ === "object");
assert(typeof GetBusinessPlanSettingsCommand === "function");
assert(typeof GetBusinessPlanSettings$ === "object");
assert(typeof GetBusinessPlanSubmissionTaskCommand === "function");
assert(typeof GetBusinessPlanSubmissionTask$ === "object");
assert(typeof GetConnectionCommand === "function");
assert(typeof GetConnection$ === "object");
assert(typeof GetConnectionInvitationCommand === "function");
assert(typeof GetConnectionInvitation$ === "object");
assert(typeof GetConnectionPreferencesCommand === "function");
assert(typeof GetConnectionPreferences$ === "object");
assert(typeof GetPartnerCommand === "function");
assert(typeof GetPartner$ === "object");
assert(typeof GetProfileUpdateTaskCommand === "function");
assert(typeof GetProfileUpdateTask$ === "object");
assert(typeof GetProfileVisibilityCommand === "function");
assert(typeof GetProfileVisibility$ === "object");
assert(typeof GetQualificationsAssociationDetailsCommand === "function");
assert(typeof GetQualificationsAssociationDetails$ === "object");
assert(typeof GetQualificationsAssociationTaskCommand === "function");
assert(typeof GetQualificationsAssociationTask$ === "object");
assert(typeof GetQualificationsDisassociationTaskCommand === "function");
assert(typeof GetQualificationsDisassociationTask$ === "object");
assert(typeof GetVerificationCommand === "function");
assert(typeof GetVerification$ === "object");
assert(typeof ListBusinessPlanAssociationsCommand === "function");
assert(typeof ListBusinessPlanAssociations$ === "object");
assert(typeof ListBusinessPlanAttachmentImportTasksCommand === "function");
assert(typeof ListBusinessPlanAttachmentImportTasks$ === "object");
assert(typeof ListBusinessPlanAttachmentsCommand === "function");
assert(typeof ListBusinessPlanAttachments$ === "object");
assert(typeof ListBusinessPlanHistoryCommand === "function");
assert(typeof ListBusinessPlanHistory$ === "object");
assert(typeof ListBusinessPlanItemsCommand === "function");
assert(typeof ListBusinessPlanItems$ === "object");
assert(typeof ListBusinessPlansCommand === "function");
assert(typeof ListBusinessPlans$ === "object");
assert(typeof ListBusinessPlanSubmissionTasksCommand === "function");
assert(typeof ListBusinessPlanSubmissionTasks$ === "object");
assert(typeof ListConnectionInvitationsCommand === "function");
assert(typeof ListConnectionInvitations$ === "object");
assert(typeof ListConnectionsCommand === "function");
assert(typeof ListConnections$ === "object");
assert(typeof ListPartnersCommand === "function");
assert(typeof ListPartners$ === "object");
assert(typeof ListTagsForResourceCommand === "function");
assert(typeof ListTagsForResource$ === "object");
assert(typeof PutAllianceLeadContactCommand === "function");
assert(typeof PutAllianceLeadContact$ === "object");
assert(typeof PutBusinessPlanSettingsCommand === "function");
assert(typeof PutBusinessPlanSettings$ === "object");
assert(typeof PutProfileVisibilityCommand === "function");
assert(typeof PutProfileVisibility$ === "object");
assert(typeof RejectConnectionInvitationCommand === "function");
assert(typeof RejectConnectionInvitation$ === "object");
assert(typeof SendEmailVerificationCodeCommand === "function");
assert(typeof SendEmailVerificationCode$ === "object");
assert(typeof StartBusinessPlanAttachmentImportTaskCommand === "function");
assert(typeof StartBusinessPlanAttachmentImportTask$ === "object");
assert(typeof StartBusinessPlanSubmissionTaskCommand === "function");
assert(typeof StartBusinessPlanSubmissionTask$ === "object");
assert(typeof StartProfileUpdateTaskCommand === "function");
assert(typeof StartProfileUpdateTask$ === "object");
assert(typeof StartQualificationsAssociationTaskCommand === "function");
assert(typeof StartQualificationsAssociationTask$ === "object");
assert(typeof StartQualificationsDisassociationTaskCommand === "function");
assert(typeof StartQualificationsDisassociationTask$ === "object");
assert(typeof StartVerificationCommand === "function");
assert(typeof StartVerification$ === "object");
assert(typeof TagResourceCommand === "function");
assert(typeof TagResource$ === "object");
assert(typeof UntagResourceCommand === "function");
assert(typeof UntagResource$ === "object");
assert(typeof UpdateBusinessPlanCommand === "function");
assert(typeof UpdateBusinessPlan$ === "object");
assert(typeof UpdateBusinessPlanItemCommand === "function");
assert(typeof UpdateBusinessPlanItem$ === "object");
assert(typeof UpdateConnectionPreferencesCommand === "function");
assert(typeof UpdateConnectionPreferences$ === "object");
// structural schemas
assert(typeof AcceptConnectionInvitationRequest$ === "object");
assert(typeof AcceptConnectionInvitationResponse$ === "object");
assert(typeof AccountSummary$ === "object");
assert(typeof AllianceLeadContact$ === "object");
assert(typeof AssociateAwsTrainingCertificationEmailDomainRequest$ === "object");
assert(typeof AssociateAwsTrainingCertificationEmailDomainResponse$ === "object");
assert(typeof AssociateBusinessPlanRequest$ === "object");
assert(typeof AssociateBusinessPlanResponse$ === "object");
assert(typeof AssociationSummary$ === "object");
assert(typeof AttachmentDetail$ === "object");
assert(typeof AttachmentSummary$ === "object");
assert(typeof BusinessPlanAttachmentImportTask$ === "object");
assert(typeof BusinessPlanErrorDetail$ === "object");
assert(typeof BusinessPlanHistoryAttributeChange$ === "object");
assert(typeof BusinessPlanHistoryEntry$ === "object");
assert(typeof BusinessPlanItemSummary$ === "object");
assert(typeof BusinessPlanSubmissionTask$ === "object");
assert(typeof BusinessPlanSummary$ === "object");
assert(typeof BusinessValidationError$ === "object");
assert(typeof BusinessVerificationDetails$ === "object");
assert(typeof BusinessVerificationResponse$ === "object");
assert(typeof CancelBusinessPlanRequest$ === "object");
assert(typeof CancelBusinessPlanResponse$ === "object");
assert(typeof CancelBusinessPlanSubmissionTaskRequest$ === "object");
assert(typeof CancelBusinessPlanSubmissionTaskResponse$ === "object");
assert(typeof CancelConnectionInvitationRequest$ === "object");
assert(typeof CancelConnectionInvitationResponse$ === "object");
assert(typeof CancelConnectionRequest$ === "object");
assert(typeof CancelConnectionResponse$ === "object");
assert(typeof CancelProfileUpdateTaskRequest$ === "object");
assert(typeof CancelProfileUpdateTaskResponse$ === "object");
assert(typeof Connection$ === "object");
assert(typeof ConnectionInvitationSummary$ === "object");
assert(typeof ConnectionSummary$ === "object");
assert(typeof ConnectionTypeDetail$ === "object");
assert(typeof ConnectionTypeSummary$ === "object");
assert(typeof CreateBusinessPlanItemRequest$ === "object");
assert(typeof CreateBusinessPlanItemResponse$ === "object");
assert(typeof CreateBusinessPlanRequest$ === "object");
assert(typeof CreateBusinessPlanResponse$ === "object");
assert(typeof CreateConnectionInvitationRequest$ === "object");
assert(typeof CreateConnectionInvitationResponse$ === "object");
assert(typeof CreatePartnerRequest$ === "object");
assert(typeof CreatePartnerResponse$ === "object");
assert(typeof DeleteBusinessPlanAttachmentRequest$ === "object");
assert(typeof DeleteBusinessPlanAttachmentResponse$ === "object");
assert(typeof DeleteBusinessPlanItemRequest$ === "object");
assert(typeof DeleteBusinessPlanItemResponse$ === "object");
assert(typeof DisassociateAwsTrainingCertificationEmailDomainRequest$ === "object");
assert(typeof DisassociateAwsTrainingCertificationEmailDomainResponse$ === "object");
assert(typeof DisassociateBusinessPlanRequest$ === "object");
assert(typeof DisassociateBusinessPlanResponse$ === "object");
assert(typeof ErrorDetail$ === "object");
assert(typeof FieldValidationError$ === "object");
assert(typeof GetAllianceLeadContactRequest$ === "object");
assert(typeof GetAllianceLeadContactResponse$ === "object");
assert(typeof GetBusinessPlanAttachmentImportTaskRequest$ === "object");
assert(typeof GetBusinessPlanAttachmentImportTaskResponse$ === "object");
assert(typeof GetBusinessPlanAttachmentRequest$ === "object");
assert(typeof GetBusinessPlanAttachmentResponse$ === "object");
assert(typeof GetBusinessPlanItemRequest$ === "object");
assert(typeof GetBusinessPlanItemResponse$ === "object");
assert(typeof GetBusinessPlanItemSchemaRequest$ === "object");
assert(typeof GetBusinessPlanItemSchemaResponse$ === "object");
assert(typeof GetBusinessPlanRequest$ === "object");
assert(typeof GetBusinessPlanResponse$ === "object");
assert(typeof GetBusinessPlanSettingsRequest$ === "object");
assert(typeof GetBusinessPlanSettingsResponse$ === "object");
assert(typeof GetBusinessPlanSubmissionTaskRequest$ === "object");
assert(typeof GetBusinessPlanSubmissionTaskResponse$ === "object");
assert(typeof GetConnectionInvitationRequest$ === "object");
assert(typeof GetConnectionInvitationResponse$ === "object");
assert(typeof GetConnectionPreferencesRequest$ === "object");
assert(typeof GetConnectionPreferencesResponse$ === "object");
assert(typeof GetConnectionRequest$ === "object");
assert(typeof GetConnectionResponse$ === "object");
assert(typeof GetPartnerRequest$ === "object");
assert(typeof GetPartnerResponse$ === "object");
assert(typeof GetProfileUpdateTaskRequest$ === "object");
assert(typeof GetProfileUpdateTaskResponse$ === "object");
assert(typeof GetProfileVisibilityRequest$ === "object");
assert(typeof GetProfileVisibilityResponse$ === "object");
assert(typeof GetQualificationsAssociationDetailsRequest$ === "object");
assert(typeof GetQualificationsAssociationDetailsResponse$ === "object");
assert(typeof GetQualificationsAssociationTaskRequest$ === "object");
assert(typeof GetQualificationsAssociationTaskResponse$ === "object");
assert(typeof GetQualificationsDisassociationTaskRequest$ === "object");
assert(typeof GetQualificationsDisassociationTaskResponse$ === "object");
assert(typeof GetVerificationRequest$ === "object");
assert(typeof GetVerificationResponse$ === "object");
assert(typeof Headquarters$ === "object");
assert(typeof ListBusinessPlanAssociationsRequest$ === "object");
assert(typeof ListBusinessPlanAssociationsResponse$ === "object");
assert(typeof ListBusinessPlanAttachmentImportTasksRequest$ === "object");
assert(typeof ListBusinessPlanAttachmentImportTasksResponse$ === "object");
assert(typeof ListBusinessPlanAttachmentsRequest$ === "object");
assert(typeof ListBusinessPlanAttachmentsResponse$ === "object");
assert(typeof ListBusinessPlanHistoryRequest$ === "object");
assert(typeof ListBusinessPlanHistoryResponse$ === "object");
assert(typeof ListBusinessPlanItemsRequest$ === "object");
assert(typeof ListBusinessPlanItemsResponse$ === "object");
assert(typeof ListBusinessPlansRequest$ === "object");
assert(typeof ListBusinessPlansResponse$ === "object");
assert(typeof ListBusinessPlanSubmissionTasksRequest$ === "object");
assert(typeof ListBusinessPlanSubmissionTasksResponse$ === "object");
assert(typeof ListConnectionInvitationsRequest$ === "object");
assert(typeof ListConnectionInvitationsResponse$ === "object");
assert(typeof ListConnectionsRequest$ === "object");
assert(typeof ListConnectionsResponse$ === "object");
assert(typeof ListPartnersRequest$ === "object");
assert(typeof ListPartnersResponse$ === "object");
assert(typeof ListTagsForResourceRequest$ === "object");
assert(typeof ListTagsForResourceResponse$ === "object");
assert(typeof LocalizedContent$ === "object");
assert(typeof Participant$ === "object");
assert(typeof PartnerDomain$ === "object");
assert(typeof PartnerProfile$ === "object");
assert(typeof PartnerProfileSummary$ === "object");
assert(typeof PartnerSummary$ === "object");
assert(typeof PutAllianceLeadContactRequest$ === "object");
assert(typeof PutAllianceLeadContactResponse$ === "object");
assert(typeof PutBusinessPlanSettingsRequest$ === "object");
assert(typeof PutBusinessPlanSettingsResponse$ === "object");
assert(typeof PutProfileVisibilityRequest$ === "object");
assert(typeof PutProfileVisibilityResponse$ === "object");
assert(typeof QualificationsAssociationPartner$ === "object");
assert(typeof RegistrantVerificationDetails$ === "object");
assert(typeof RegistrantVerificationResponse$ === "object");
assert(typeof RejectConnectionInvitationRequest$ === "object");
assert(typeof RejectConnectionInvitationResponse$ === "object");
assert(typeof SellerProfileSummary$ === "object");
assert(typeof SendEmailVerificationCodeRequest$ === "object");
assert(typeof SendEmailVerificationCodeResponse$ === "object");
assert(typeof StartBusinessPlanAttachmentImportTaskRequest$ === "object");
assert(typeof StartBusinessPlanAttachmentImportTaskResponse$ === "object");
assert(typeof StartBusinessPlanSubmissionTaskRequest$ === "object");
assert(typeof StartBusinessPlanSubmissionTaskResponse$ === "object");
assert(typeof StartProfileUpdateTaskRequest$ === "object");
assert(typeof StartProfileUpdateTaskResponse$ === "object");
assert(typeof StartQualificationsAssociationTaskRequest$ === "object");
assert(typeof StartQualificationsAssociationTaskResponse$ === "object");
assert(typeof StartQualificationsDisassociationTaskRequest$ === "object");
assert(typeof StartQualificationsDisassociationTaskResponse$ === "object");
assert(typeof StartVerificationRequest$ === "object");
assert(typeof StartVerificationResponse$ === "object");
assert(typeof Tag$ === "object");
assert(typeof TagResourceRequest$ === "object");
assert(typeof TagResourceResponse$ === "object");
assert(typeof TaskDetails$ === "object");
assert(typeof UntagResourceRequest$ === "object");
assert(typeof UntagResourceResponse$ === "object");
assert(typeof UpdateBusinessPlanItemRequest$ === "object");
assert(typeof UpdateBusinessPlanItemResponse$ === "object");
assert(typeof UpdateBusinessPlanRequest$ === "object");
assert(typeof UpdateBusinessPlanResponse$ === "object");
assert(typeof UpdateConnectionPreferencesRequest$ === "object");
assert(typeof UpdateConnectionPreferencesResponse$ === "object");
assert(typeof ValidationError$ === "object");
assert(typeof VerificationDetails$ === "object");
assert(typeof VerificationResponseDetails$ === "object");
// enums
assert(typeof AccessDeniedExceptionReason === "object");
assert(typeof AccessType === "object");
assert(typeof AttachmentSource === "object");
assert(typeof AwsEngagement === "object");
assert(typeof BusinessPlanAttachmentImportTaskStatus === "object");
assert(typeof BusinessPlanHistoryAction === "object");
assert(typeof BusinessPlanHistoryChangeActor === "object");
assert(typeof BusinessPlanHistoryScope === "object");
assert(typeof BusinessPlanItemStage === "object");
assert(typeof BusinessPlanItemStatus === "object");
assert(typeof BusinessPlanItemType === "object");
assert(typeof BusinessPlanLocation === "object");
assert(typeof BusinessPlanStatus === "object");
assert(typeof BusinessPlanSubmissionTaskStatus === "object");
assert(typeof BusinessValidationCode === "object");
assert(typeof CompletionStatus === "object");
assert(typeof ConflictExceptionReason === "object");
assert(typeof ConnectionType === "object");
assert(typeof ConnectionTypeStatus === "object");
assert(typeof FieldValidationCode === "object");
assert(typeof IndustrySegment === "object");
assert(typeof InvitationStatus === "object");
assert(typeof ParticipantType === "object");
assert(typeof PrimarySolutionType === "object");
assert(typeof ProfileTaskStatus === "object");
assert(typeof ProfileValidationErrorReason === "object");
assert(typeof ProfileVisibility === "object");
assert(typeof QualificationsAssociationStatus === "object");
assert(typeof QualificationsAssociationTaskStatus === "object");
assert(typeof QualificationsDisassociationTaskStatus === "object");
assert(typeof ResourceNotFoundExceptionReason === "object");
assert(typeof ServiceQuotaExceededExceptionReason === "object");
assert(typeof ValidationExceptionReason === "object");
assert(typeof VerificationStatus === "object");
assert(typeof VerificationType === "object");
// errors
assert(AccessDeniedException.prototype instanceof PartnerCentralAccountServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(ConflictException.prototype instanceof PartnerCentralAccountServiceException);
assert(typeof ConflictException$ === "object");
assert(InternalServerException.prototype instanceof PartnerCentralAccountServiceException);
assert(typeof InternalServerException$ === "object");
assert(ResourceNotFoundException.prototype instanceof PartnerCentralAccountServiceException);
assert(typeof ResourceNotFoundException$ === "object");
assert(ServiceQuotaExceededException.prototype instanceof PartnerCentralAccountServiceException);
assert(typeof ServiceQuotaExceededException$ === "object");
assert(ThrottlingException.prototype instanceof PartnerCentralAccountServiceException);
assert(typeof ThrottlingException$ === "object");
assert(ValidationException.prototype instanceof PartnerCentralAccountServiceException);
assert(typeof ValidationException$ === "object");
assert(PartnerCentralAccountServiceException.prototype instanceof Error);
// paginators
assert(typeof paginateListBusinessPlanAssociations === "function");
assert(typeof paginateListBusinessPlanAttachmentImportTasks === "function");
assert(typeof paginateListBusinessPlanAttachments === "function");
assert(typeof paginateListBusinessPlanHistory === "function");
assert(typeof paginateListBusinessPlanItems === "function");
assert(typeof paginateListBusinessPlanSubmissionTasks === "function");
assert(typeof paginateListBusinessPlans === "function");
assert(typeof paginateListConnectionInvitations === "function");
assert(typeof paginateListConnections === "function");
assert(typeof paginateListPartners === "function");
console.log(`PartnerCentralAccount index test passed.`);
