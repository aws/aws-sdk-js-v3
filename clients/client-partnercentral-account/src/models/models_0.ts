// smithy-typescript generated code
import type { DocumentType as __DocumentType } from "@smithy/types";

import type {
  AccessType,
  AttachmentSource,
  AwsEngagement,
  BusinessPlanAttachmentImportTaskStatus,
  BusinessPlanHistoryAction,
  BusinessPlanHistoryChangeActor,
  BusinessPlanHistoryScope,
  BusinessPlanItemStage,
  BusinessPlanItemStatus,
  BusinessPlanItemType,
  BusinessPlanLocation,
  BusinessPlanStatus,
  BusinessPlanSubmissionTaskStatus,
  BusinessValidationCode,
  CompletionStatus,
  ConnectionType,
  ConnectionTypeStatus,
  FieldValidationCode,
  IndustrySegment,
  InvitationStatus,
  ParticipantType,
  PrimarySolutionType,
  ProfileTaskStatus,
  ProfileValidationErrorReason,
  ProfileVisibility,
  QualificationsAssociationStatus,
  QualificationsAssociationTaskStatus,
  QualificationsDisassociationTaskStatus,
  VerificationStatus,
  VerificationType,
} from "./enums";

/**
 * @public
 */
export interface AcceptConnectionInvitationRequest {
  /**
   * <p>The catalog identifier where the connection invitation exists.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of the connection invitation to accept.</p>
   * @public
   */
  Identifier: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * <p>Summary information about an AWS account.</p>
 * @public
 */
export interface AccountSummary {
  /**
   * <p>The name associated with the AWS account.</p>
   * @public
   */
  Name: string | undefined;
}

/**
 * <p>A summary view of a partner profile containing basic identifying information.</p>
 * @public
 */
export interface PartnerProfileSummary {
  /**
   * <p>The unique identifier of the partner profile.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The display name of the partner.</p>
   * @public
   */
  Name: string | undefined;
}

/**
 * <p>A summary view of a seller profile containing basic identifying information.</p>
 * @public
 */
export interface SellerProfileSummary {
  /**
   * <p>The unique identifier of the seller profile.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The display name of the seller.</p>
   * @public
   */
  Name: string | undefined;
}

/**
 * <p>Represents a participant in a partner connection, containing their profile and account information.</p>
 * @public
 */
export type Participant =
  | Participant.AccountMember
  | Participant.PartnerProfileMember
  | Participant.SellerProfileMember
  | Participant.$UnknownMember;

/**
 * @public
 */
export namespace Participant {
  /**
   * <p>The partner profile information for the participant.</p>
   * @public
   */
  export interface PartnerProfileMember {
    PartnerProfile: PartnerProfileSummary;
    SellerProfile?: never;
    Account?: never;
    $unknown?: never;
  }

  /**
   * <p>The seller profile information for the participant.</p>
   * @public
   */
  export interface SellerProfileMember {
    PartnerProfile?: never;
    SellerProfile: SellerProfileSummary;
    Account?: never;
    $unknown?: never;
  }

  /**
   * <p>The AWS account information for the participant.</p>
   * @public
   */
  export interface AccountMember {
    PartnerProfile?: never;
    SellerProfile?: never;
    Account: AccountSummary;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    PartnerProfile?: never;
    SellerProfile?: never;
    Account?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    PartnerProfile: (value: PartnerProfileSummary) => T;
    SellerProfile: (value: SellerProfileSummary) => T;
    Account: (value: AccountSummary) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Detailed information about a specific connection type within a connection.</p>
 * @public
 */
export interface ConnectionTypeDetail {
  /**
   * <p>The timestamp when this connection type was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The email address of the person who initiated this connection type.</p>
   * @public
   */
  InviterEmail: string | undefined;

  /**
   * <p>The name of the person who initiated this connection type.</p>
   * @public
   */
  InviterName: string | undefined;

  /**
   * <p>The current status of this connection type.</p>
   * @public
   */
  Status: ConnectionTypeStatus | undefined;

  /**
   * <p>The timestamp when this connection type was cancelled, if applicable.</p>
   * @public
   */
  CanceledAt?: Date | undefined;

  /**
   * <p>The AWS account ID of the participant who cancelled this connection type.</p>
   * @public
   */
  CanceledBy?: string | undefined;

  /**
   * <p>Information about the other participant in this connection type.</p>
   * @public
   */
  OtherParticipant: Participant | undefined;
}

/**
 * <p>Base structure containing common connection properties.</p>
 * @public
 */
export interface Connection {
  /**
   * <p>The catalog identifier that the connection belongs to.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of the connection.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The AWS Resource Name (ARN) of the connection.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The AWS account ID of the other participant in the connection.</p>
   * @public
   */
  OtherParticipantAccountId: string | undefined;

  /**
   * <p>The timestamp when the connection was last updated.</p>
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * <p>The type of connection.</p>
   * @public
   */
  ConnectionTypes: Partial<Record<ConnectionType, ConnectionTypeDetail>> | undefined;
}

/**
 * @public
 */
export interface AcceptConnectionInvitationResponse {
  /**
   * <p>The details of the accepted connection between the two partners.</p>
   * @public
   */
  Connection: Connection | undefined;
}

/**
 * <p>Contains information about a business rule validation error that occurred during an operation.</p>
 * @public
 */
export interface BusinessValidationError {
  /**
   * <p>A description of the business validation error.</p>
   * @public
   */
  Message: string | undefined;

  /**
   * <p>A code identifying the specific business validation error.</p>
   * @public
   */
  Code: BusinessValidationCode | undefined;
}

/**
 * <p>Contains information about a field-level validation error that occurred during an operation.</p>
 * @public
 */
export interface FieldValidationError {
  /**
   * <p>The name of the field that failed validation.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>A description of the field validation error.</p>
   * @public
   */
  Message: string | undefined;

  /**
   * <p>A code identifying the specific field validation error.</p>
   * @public
   */
  Code: FieldValidationCode | undefined;
}

/**
 * <p>Contains information about a validation error, which can be either a field-level or business rule validation error.</p>
 * @public
 */
export type ValidationError =
  | ValidationError.BusinessValidationErrorMember
  | ValidationError.FieldValidationErrorMember
  | ValidationError.$UnknownMember;

/**
 * @public
 */
export namespace ValidationError {
  /**
   * <p>Details about a field-level validation error, if applicable.</p>
   * @public
   */
  export interface FieldValidationErrorMember {
    FieldValidationError: FieldValidationError;
    BusinessValidationError?: never;
    $unknown?: never;
  }

  /**
   * <p>Details about a business rule validation error, if applicable.</p>
   * @public
   */
  export interface BusinessValidationErrorMember {
    FieldValidationError?: never;
    BusinessValidationError: BusinessValidationError;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    FieldValidationError?: never;
    BusinessValidationError?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    FieldValidationError: (value: FieldValidationError) => T;
    BusinessValidationError: (value: BusinessValidationError) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Contains contact information for the primary alliance lead responsible for partnership activities.</p>
 * @public
 */
export interface AllianceLeadContact {
  /**
   * <p>The first name of the alliance lead contact person.</p>
   * @public
   */
  FirstName: string | undefined;

  /**
   * <p>The last name of the alliance lead contact person.</p>
   * @public
   */
  LastName: string | undefined;

  /**
   * <p>The email address of the alliance lead contact person.</p>
   * @public
   */
  Email: string | undefined;

  /**
   * <p>The business title or role of the alliance lead contact person.</p>
   * @public
   */
  BusinessTitle: string | undefined;
}

/**
 * @public
 */
export interface AssociateAwsTrainingCertificationEmailDomainRequest {
  /**
   * <p>The catalog identifier for the partner account.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of the partner account.</p>
   * @public
   */
  Identifier: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The email address used to verify domain ownership for AWS training and certification association.</p>
   * @public
   */
  Email: string | undefined;

  /**
   * <p>The verification code sent to the email address to confirm domain ownership.</p>
   * @public
   */
  EmailVerificationCode: string | undefined;
}

/**
 * @public
 */
export interface AssociateAwsTrainingCertificationEmailDomainResponse {}

/**
 * @public
 */
export interface AssociateBusinessPlanRequest {
  /**
   * <p>The catalog of the business plan. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The business plan. Specify one of the following:</p> <ul> <li> <p>The plan ID, for example <code>bp-a1b2c3d4e5f6g</code>.</p> </li> <li> <p>The plan's Amazon Resource Name (ARN). Its catalog must match <code>Catalog</code>.</p> </li> </ul>
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * <p>The ID of the business plan item to link.</p>
   * @public
   */
  PlanItemId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the opportunity or campaign to link to the item. Its catalog must match <code>Catalog</code>.</p>
   * @public
   */
  AssociationResourceIdentifier: string | undefined;
}

/**
 * @public
 */
export interface AssociateBusinessPlanResponse {}

/**
 * <p>Identifies a partner in a qualifications association group. Contains the partner's profile identifier and AWS account identifier. In requests, provide at least one of <code>ProfileId</code> or <code>AccountId</code>. In responses, both fields are populated.</p>
 * @public
 */
export interface QualificationsAssociationPartner {
  /**
   * <p>The unique identifier for the partner profile, in the format <code>pprofile-*</code>. Required in requests if <code>AccountId</code> is not provided.</p>
   * @public
   */
  ProfileId?: string | undefined;

  /**
   * <p>The 12-digit AWS account ID linked to the partner profile. Required in requests if <code>ProfileId</code> is not provided.</p>
   * @public
   */
  AccountId?: string | undefined;
}

/**
 * <p>Contains information about an association between a business plan item and an opportunity or a campaign.</p>
 * @public
 */
export interface AssociationSummary {
  /**
   * <p>The catalog of the business plan: <code>AWS</code> for production or <code>Sandbox</code> for testing.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The ID of the business plan that contains the item.</p>
   * @public
   */
  PlanId: string | undefined;

  /**
   * <p>The ID of the business plan item that the association links.</p>
   * @public
   */
  PlanItemId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the associated opportunity or campaign.</p>
   * @public
   */
  AssociationResourceArn: string | undefined;

  /**
   * <p>The date and time of the first association between the item and the resource, in ISO 8601 format (UTC). Associating them again doesn't change this value.</p>
   * @public
   */
  AssociatedAt: Date | undefined;
}

/**
 * <p>Contains information about an attachment in a business plan.</p>
 * @public
 */
export interface AttachmentDetail {
  /**
   * <p>The file name of the attachment, which identifies it in the plan.</p>
   * @public
   */
  FileName: string | undefined;

  /**
   * <p>Indicates who added the attachment: you (<code>PARTNER</code>) or AWS (<code>AWS</code>).</p>
   * @public
   */
  Source: AttachmentSource | undefined;

  /**
   * <p>The ID of the business plan item that the attachment relates to. The response doesn't include this field if the attachment relates to the whole plan.</p>
   * @public
   */
  PlanItemId?: string | undefined;

  /**
   * <p>The size of the file, in bytes.</p>
   * @public
   */
  SizeBytes?: number | undefined;

  /**
   * <p>The media type of the file, detected when the file was scanned.</p>
   * @public
   */
  ContentType?: string | undefined;

  /**
   * <p>The date and time when the attachment was added or last replaced, in ISO 8601 format (UTC).</p>
   * @public
   */
  CreatedAt: Date | undefined;
}

/**
 * <p>Contains summary information about an attachment in a business plan. When you list attachments, each summary includes the ID, ARN, and catalog of the business plan. When you delete an attachment, the summary omits them.</p>
 * @public
 */
export interface AttachmentSummary {
  /**
   * <p>The ID of the business plan that contains the attachment.</p>
   * @public
   */
  PlanId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the business plan that contains the attachment.</p>
   * @public
   */
  PlanArn?: string | undefined;

  /**
   * <p>The catalog of the business plan: <code>AWS</code> for production or <code>Sandbox</code> for testing.</p>
   * @public
   */
  Catalog?: string | undefined;

  /**
   * <p>The file name of the attachment, which identifies it in the plan.</p>
   * @public
   */
  FileName: string | undefined;

  /**
   * <p>Indicates who added the attachment: you (<code>PARTNER</code>) or AWS (<code>AWS</code>).</p>
   * @public
   */
  Source: AttachmentSource | undefined;

  /**
   * <p>The ID of the business plan item that the attachment relates to. The response doesn't include this field if the attachment relates to the whole plan.</p>
   * @public
   */
  PlanItemId?: string | undefined;

  /**
   * <p>The size of the file, in bytes.</p>
   * @public
   */
  SizeBytes?: number | undefined;

  /**
   * <p>The media type of the file, detected when the file was scanned.</p>
   * @public
   */
  ContentType?: string | undefined;

  /**
   * <p>The date and time when the attachment was added or last replaced, in ISO 8601 format (UTC).</p>
   * @public
   */
  CreatedAt: Date | undefined;
}

/**
 * @public
 */
export interface CancelBusinessPlanRequest {
  /**
   * <p>The catalog of the business plan. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The business plan. Specify one of the following:</p> <ul> <li> <p>The plan ID, for example <code>bp-a1b2c3d4e5f6g</code>.</p> </li> <li> <p>The plan's Amazon Resource Name (ARN). Its catalog must match <code>Catalog</code>.</p> </li> </ul>
   * @public
   */
  Identifier: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a request with the same token and the same parameters, the operation doesn't make the change again and returns the result of the first request. If you use the same token with different parameters, the operation returns a <code>ConflictException</code>. If you use an AWS SDK and don't provide a token, the SDK generates one.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface CancelBusinessPlanResponse {
  /**
   * <p>The ID of the business plan.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the business plan.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The catalog of the business plan: <code>AWS</code> for production or <code>Sandbox</code> for testing.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The name of the business plan.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The end date of the business plan. Its UTC calendar year is the plan year.</p>
   * @public
   */
  EndedAt: Date | undefined;

  /**
   * <p>The location that the business plan covers. Locations have four levels: <code>GLOBAL</code>, a geographic region such as <code>NORTH_AMERICA</code>, a sub-region such as <code>CANADA_SUB_REGION</code>, and a country, as an ISO 3166-1 alpha-2 code such as <code>CA</code>. Each level contains the levels below it.</p>
   * @public
   */
  Location: BusinessPlanLocation | undefined;

  /**
   * <p>The narrative of the business plan, as Markdown text.</p>
   * @public
   */
  AnalysisDocument: string | undefined;

  /**
   * <p>The status of the business plan. A plan has one of the following statuses:</p> <ul> <li> <p> <code>DRAFT</code> - A new plan, or a plan that AWS asked you to change.</p> </li> <li> <p> <code>IN_REVIEW</code> - You submitted the plan, and AWS is reviewing it.</p> </li> <li> <p> <code>ACTIVE</code> - AWS approved the plan.</p> </li> <li> <p> <code>CANCELED</code> - You or AWS canceled the plan. This status is final.</p> </li> <li> <p> <code>COMPLETED</code> - The plan's end date passed while the plan was <code>ACTIVE</code>. This status is final.</p> </li> </ul>
   * @public
   */
  Status: BusinessPlanStatus | undefined;

  /**
   * <p>The date and time when the business plan was created, in ISO 8601 format (UTC).</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The date and time when the business plan was last updated, in ISO 8601 format (UTC).</p>
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface CancelBusinessPlanSubmissionTaskRequest {
  /**
   * <p>The catalog of the business plan. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The business plan. Specify one of the following:</p> <ul> <li> <p>The plan ID, for example <code>bp-a1b2c3d4e5f6g</code>.</p> </li> <li> <p>The plan's Amazon Resource Name (ARN). Its catalog must match <code>Catalog</code>.</p> </li> </ul>
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a request with the same token and the same parameters, the operation doesn't make the change again and returns the result of the first request. If you use the same token with different parameters, the operation returns a <code>ConflictException</code>. If you use an AWS SDK and don't provide a token, the SDK generates one.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The ID of the submission task to cancel. It must be the plan's most recent submission task, and its status must be <code>IN_PROGRESS</code>.</p>
   * @public
   */
  TaskId: string | undefined;
}

/**
 * <p>Contains information about why a task failed.</p>
 * @public
 */
export interface BusinessPlanErrorDetail {
  /**
   * <p>The reason code for the failure.</p>
   * @public
   */
  Reason: BusinessValidationCode | undefined;

  /**
   * <p>The name of the request field that caused the failure, such as <code>FileUrl</code>. The response doesn't include this field if the failure isn't about one field.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>A description of the failure.</p>
   * @public
   */
  Message: string | undefined;
}

/**
 * @public
 */
export interface CancelBusinessPlanSubmissionTaskResponse {
  /**
   * <p>The ID of the business plan that the task submitted. The task's own ID is <code>TaskId</code>.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the business plan. Tasks don't have ARNs.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The catalog of the business plan: <code>AWS</code> for production or <code>Sandbox</code> for testing.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The ID of the submission task.</p>
   * @public
   */
  TaskId: string | undefined;

  /**
   * <p>The status of the submission task, which is separate from the plan's status. A submission task has one of the following statuses:</p> <ul> <li> <p> <code>IN_PROGRESS</code> - AWS is reviewing the plan.</p> </li> <li> <p> <code>SUCCEEDED</code> - AWS approved the plan, and the plan is <code>ACTIVE</code>.</p> </li> <li> <p> <code>FAILED</code> - AWS asked for changes, or AWS Partner Central couldn't process the submission. The plan is back in <code>DRAFT</code> status.</p> </li> <li> <p> <code>CANCELED</code> - <code>CancelBusinessPlanSubmissionTask</code> or <code>CancelBusinessPlan</code> canceled the submission.</p> </li> </ul>
   * @public
   */
  Status: BusinessPlanSubmissionTaskStatus | undefined;

  /**
   * <p>The date and time when the plan was submitted, in ISO 8601 format (UTC).</p>
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * <p>The date and time when the task finished, in ISO 8601 format (UTC). The response doesn't include this field while the task is <code>IN_PROGRESS</code>.</p>
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * <p>The reason that the task failed. The response includes this field only when <code>Status</code> is <code>FAILED</code>. If the reason is <code>REWORK_NEEDED</code>, AWS asked for changes: update the plan and submit it again. If the reason is <code>INTERNAL_PROCESSING_ERROR</code>, AWS Partner Central couldn't process the submission: submit the plan again.</p>
   * @public
   */
  ErrorDetailList?: BusinessPlanErrorDetail[] | undefined;
}

/**
 * <p>A key-value pair used to associate metadata with AWS Partner Central Account resources.</p>
 * @public
 */
export interface Tag {
  /**
   * <p>The key name of the tag. Tag keys are case-sensitive.</p>
   * @public
   */
  Key: string | undefined;

  /**
   * <p>The value associated with the tag key. Tag values are case-sensitive.</p>
   * @public
   */
  Value: string | undefined;
}

/**
 * @public
 */
export interface CreateBusinessPlanRequest {
  /**
   * <p>The catalog to create the business plan in. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a request with the same token and the same parameters, the operation doesn't make the change again and returns the result of the first request. If you use the same token with different parameters, the operation returns a <code>ConflictException</code>. If you use an AWS SDK and don't provide a token, the SDK generates one.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The name of the business plan. It must be unique among your business plans in the catalog, including canceled and completed plans.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The end date of the business plan. You must provide this value. Its UTC calendar year is the plan year, which must be the current year or the next year.</p>
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * <p>The location that the business plan covers. Locations have four levels: <code>GLOBAL</code>, a geographic region such as <code>NORTH_AMERICA</code>, a sub-region such as <code>CANADA_SUB_REGION</code>, and a country, as an ISO 3166-1 alpha-2 code such as <code>CA</code>. Each level contains the levels below it.</p>
   * @public
   */
  Location: BusinessPlanLocation | undefined;

  /**
   * <p>The narrative of the business plan, as Markdown text. If you don't provide it, the plan starts with a narrative template.</p>
   * @public
   */
  AnalysisDocument?: string | undefined;

  /**
   * <p>The tags to add to the business plan. Business plan responses don't include tags. To get a plan's tags, call <code>ListTagsForResource</code>.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateBusinessPlanResponse {
  /**
   * <p>The ID of the business plan.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the business plan.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The catalog of the business plan: <code>AWS</code> for production or <code>Sandbox</code> for testing.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The name of the business plan.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The end date of the business plan. Its UTC calendar year is the plan year.</p>
   * @public
   */
  EndedAt: Date | undefined;

  /**
   * <p>The location that the business plan covers. Locations have four levels: <code>GLOBAL</code>, a geographic region such as <code>NORTH_AMERICA</code>, a sub-region such as <code>CANADA_SUB_REGION</code>, and a country, as an ISO 3166-1 alpha-2 code such as <code>CA</code>. Each level contains the levels below it.</p>
   * @public
   */
  Location: BusinessPlanLocation | undefined;

  /**
   * <p>The narrative of the business plan, as Markdown text.</p>
   * @public
   */
  AnalysisDocument: string | undefined;

  /**
   * <p>The status of the business plan. A plan has one of the following statuses:</p> <ul> <li> <p> <code>DRAFT</code> - A new plan, or a plan that AWS asked you to change.</p> </li> <li> <p> <code>IN_REVIEW</code> - You submitted the plan, and AWS is reviewing it.</p> </li> <li> <p> <code>ACTIVE</code> - AWS approved the plan.</p> </li> <li> <p> <code>CANCELED</code> - You or AWS canceled the plan. This status is final.</p> </li> <li> <p> <code>COMPLETED</code> - The plan's end date passed while the plan was <code>ACTIVE</code>. This status is final.</p> </li> </ul>
   * @public
   */
  Status: BusinessPlanStatus | undefined;

  /**
   * <p>The date and time when the business plan was created, in ISO 8601 format (UTC).</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The date and time when the business plan was last updated, in ISO 8601 format (UTC).</p>
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface CreateBusinessPlanItemRequest {
  /**
   * <p>The catalog of the business plan. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The business plan. Specify one of the following:</p> <ul> <li> <p>The plan ID, for example <code>bp-a1b2c3d4e5f6g</code>.</p> </li> <li> <p>The plan's Amazon Resource Name (ARN). Its catalog must match <code>Catalog</code>.</p> </li> </ul>
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * <p>The type of the item. You can create items of the following types:</p> <ul> <li> <p> <code>GOAL</code> - A revenue objective for the plan year, with a target.</p> </li> <li> <p> <code>KPI</code> - A key performance indicator (KPI) that measures one of the predefined business plan metrics.</p> </li> <li> <p> <code>INITIATIVE</code> - A program that you run during the plan year.</p> </li> <li> <p> <code>ACTIVITY</code> - A task in an initiative.</p> </li> </ul> <p>You can't create <code>PARTNERSHIP_GOAL</code> or <code>STRATEGIC_GOAL</code> items.</p>
   * @public
   */
  Type: BusinessPlanItemType | undefined;

  /**
   * <p>The name that you give the item. Required when you create or update an item of any type. When you update an item, the name that you provide replaces the current name.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The progress status of the item. If you don't provide a status when you create an item, the status is <code>NOT_STARTED</code>. You can use the following statuses:</p> <ul> <li> <p> <code>NOT_STARTED</code> - Work on the item hasn't started.</p> </li> <li> <p> <code>ON_TRACK</code> - The item is on track.</p> </li> <li> <p> <code>AT_RISK</code> - The item is at risk.</p> </li> <li> <p> <code>DROPPED</code> - You stopped working on the item. You can change the status again later.</p> </li> <li> <p> <code>COMPLETED</code> - The item is complete.</p> </li> <li> <p> <code>MISSED</code> - The item didn't meet its target. Applies only to <code>GOAL</code>, <code>KPI</code>, <code>PARTNERSHIP_GOAL</code>, and <code>STRATEGIC_GOAL</code> items.</p> </li> <li> <p> <code>NOT_COMPLETE</code> - The item wasn't completed. Applies only to <code>INITIATIVE</code> and <code>ACTIVITY</code> items.</p> </li> </ul>
   * @public
   */
  Status?: BusinessPlanItemStatus | undefined;

  /**
   * <p>The person in your organization who owns the item. If you don't provide an owner when you create an item, the item has no owner. When you update an item, the owner doesn't change if you don't provide one.</p>
   * @public
   */
  Owner?: string | undefined;

  /**
   * <p>The location of the item. Locations have four levels: <code>GLOBAL</code>, a geographic region such as <code>NORTH_AMERICA</code>, a sub-region such as <code>CANADA_SUB_REGION</code>, and a country, as an ISO 3166-1 alpha-2 code such as <code>CA</code>. Each level contains the levels below it. The item's location must be the same as, or within, the location of the plan and of the item's parent initiative. For example, in a plan whose location is <code>NORTH_AMERICA</code>, an item can use <code>NORTH_AMERICA</code>, <code>CANADA_SUB_REGION</code>, or <code>CA</code>, but not <code>GLOBAL</code> or <code>EUROPE_NORTH</code>. If you don't provide a location when you create an item, the item has the plan's location.</p>
   * @public
   */
  Location?: BusinessPlanLocation | undefined;

  /**
   * <p>The stage that the item belongs to: <code>BUILD</code>, <code>MARKET</code>, <code>SELL</code>, or <code>ONBOARD</code>. If an activity's stage is <code>MARKET</code>, its <code>Detail</code> must follow the <code>MARKETING_ACTIVITY</code> entry of the plan's item schema.</p>
   * @public
   */
  Stage?: BusinessPlanItemStage | undefined;

  /**
   * <p>The date and time when the item is due, in ISO 8601 format (UTC). Applies only to initiatives and activities. After you set a due date, you can change it but not remove it.</p>
   * @public
   */
  DueAt?: Date | undefined;

  /**
   * <p>The ID of the initiative that contains the activity. The initiative must be in the same plan. Required for activities and not allowed for other item types.</p>
   * @public
   */
  ParentItemId?: string | undefined;

  /**
   * <p>The IDs of the goals and key performance indicators (KPIs) in the same plan that the item contributes to. Applies only to initiatives and activities. You can list up to 10 goals and 10 KPIs.</p> <p>When you update an item, the list that you provide replaces the current list, and an empty list removes all contribution links. If you send two updates to the same item at the same time, the update that AWS Partner Central processes last takes effect.</p>
   * @public
   */
  ContributesToItemIds?: string[] | undefined;

  /**
   * <p>Keywords for the item, up to 20. When you update an item, the list that you provide replaces the current list, and an empty list removes all keywords.</p>
   * @public
   */
  Keywords?: string[] | undefined;

  /**
   * <p>The content of the item, as a JSON document that follows the plan's item schema. Its structure depends on the item's <code>Type</code> and, for an activity, its <code>Stage</code>. To get the schema, call <code>GetBusinessPlanItemSchema</code>.</p>
   * @public
   */
  Detail: __DocumentType | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a request with the same token and the same parameters, the operation doesn't make the change again and returns the result of the first request. If you use the same token with different parameters, the operation returns a <code>ConflictException</code>. If you use an AWS SDK and don't provide a token, the SDK generates one.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateBusinessPlanItemResponse {
  /**
   * <p>The ID of the business plan that contains the item.</p>
   * @public
   */
  PlanId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the business plan that contains the item. Items don't have ARNs.</p>
   * @public
   */
  PlanArn: string | undefined;

  /**
   * <p>The ID of the item.</p>
   * @public
   */
  PlanItemId: string | undefined;

  /**
   * <p>The catalog of the business plan: <code>AWS</code> for production or <code>Sandbox</code> for testing.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The type of the item. An item has one of the following types:</p> <ul> <li> <p> <code>GOAL</code> - A revenue objective for the plan year, with a target.</p> </li> <li> <p> <code>KPI</code> - A key performance indicator (KPI) that measures one of the predefined business plan metrics.</p> </li> <li> <p> <code>INITIATIVE</code> - A program that you run during the plan year.</p> </li> <li> <p> <code>ACTIVITY</code> - A task in an initiative.</p> </li> <li> <p> <code>PARTNERSHIP_GOAL</code> - A partnership goal from a business plan that AWS migrated to AWS Partner Central. You can't create items of this type.</p> </li> <li> <p> <code>STRATEGIC_GOAL</code> - A strategic goal from a business plan that AWS migrated to AWS Partner Central. You can't create items of this type.</p> </li> </ul>
   * @public
   */
  Type: BusinessPlanItemType | undefined;

  /**
   * <p>The name that you give a business plan item.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The person in your organization who owns the item. The response doesn't include this field if the item has no owner.</p>
   * @public
   */
  Owner?: string | undefined;

  /**
   * <p>The progress status of the item. An item has one of the following statuses:</p> <ul> <li> <p> <code>NOT_STARTED</code> - Work on the item hasn't started.</p> </li> <li> <p> <code>ON_TRACK</code> - The item is on track.</p> </li> <li> <p> <code>AT_RISK</code> - The item is at risk.</p> </li> <li> <p> <code>DROPPED</code> - You stopped working on the item. You can change the status again later.</p> </li> <li> <p> <code>COMPLETED</code> - The item is complete.</p> </li> <li> <p> <code>MISSED</code> - The item didn't meet its target. Applies only to <code>GOAL</code>, <code>KPI</code>, <code>PARTNERSHIP_GOAL</code>, and <code>STRATEGIC_GOAL</code> items.</p> </li> <li> <p> <code>NOT_COMPLETE</code> - The item wasn't completed. Applies only to <code>INITIATIVE</code> and <code>ACTIVITY</code> items.</p> </li> </ul> <p>You set <code>Status</code>. For goals and key performance indicators (KPIs), AWS Partner Central also reports whether the item met its target in <code>CompletionStatus</code>.</p>
   * @public
   */
  Status: BusinessPlanItemStatus | undefined;

  /**
   * <p>Indicates whether a goal or key performance indicator (KPI) met its target: <code>COMPLETED</code> or <code>DID_NOT_MEET</code>. AWS Partner Central sets this value from the item's results, and you can't change it. The response doesn't include this field for other item types, or until the outcome is known.</p>
   * @public
   */
  CompletionStatus?: CompletionStatus | undefined;

  /**
   * <p>The stage that the item belongs to: <code>BUILD</code>, <code>MARKET</code>, <code>SELL</code>, or <code>ONBOARD</code>.</p>
   * @public
   */
  Stage?: BusinessPlanItemStage | undefined;

  /**
   * <p>The date and time when the initiative or activity is due, in ISO 8601 format (UTC). The response doesn't include this field for other item types, or if no due date is set.</p>
   * @public
   */
  DueAt?: Date | undefined;

  /**
   * <p>The location of the item. If the response doesn't include this field, the item has the plan's location.</p>
   * @public
   */
  Location?: BusinessPlanLocation | undefined;

  /**
   * <p>For an activity, the ID of the initiative that contains it. The response doesn't include this field for other item types.</p>
   * @public
   */
  ParentItemId?: string | undefined;

  /**
   * <p>For an initiative or activity, the IDs of the goals and key performance indicators (KPIs) that it contributes to. The response doesn't include this field for other item types, or if the item has no contribution links.</p> <p>To get the types and names of these items, call <code>ListBusinessPlanItems</code> with <code>ContributionByItemId</code> set to this item's ID.</p>
   * @public
   */
  ContributesToItemIds?: string[] | undefined;

  /**
   * <p>The keywords of the item.</p>
   * @public
   */
  Keywords?: string[] | undefined;

  /**
   * <p>The content of the item, as a JSON document that follows the plan's item schema. Its structure depends on the item's <code>Type</code> and, for an activity, its <code>Stage</code>.</p>
   * @public
   */
  Detail: __DocumentType | undefined;

  /**
   * <p>The date and time when the item was created, in ISO 8601 format (UTC).</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The date and time when the item was last updated, in ISO 8601 format (UTC).</p>
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface DeleteBusinessPlanAttachmentRequest {
  /**
   * <p>The catalog of the business plan. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The business plan. Specify one of the following:</p> <ul> <li> <p>The plan ID, for example <code>bp-a1b2c3d4e5f6g</code>.</p> </li> <li> <p>The plan's Amazon Resource Name (ARN). Its catalog must match <code>Catalog</code>.</p> </li> </ul>
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * <p>The file name of the attachment to delete. To find it, call <code>ListBusinessPlanAttachments</code> or <code>GetBusinessPlanAttachmentImportTask</code>.</p>
   * @public
   */
  FileName: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a request with the same token and the same parameters, the operation doesn't make the change again and returns the result of the first request. If you use the same token with different parameters, the operation returns a <code>ConflictException</code>. If you use an AWS SDK and don't provide a token, the SDK generates one.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface DeleteBusinessPlanAttachmentResponse {
  /**
   * <p>The ID of the business plan.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the business plan.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The catalog of the business plan: <code>AWS</code> for production or <code>Sandbox</code> for testing.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The details of the deleted attachment.</p>
   * @public
   */
  Attachment: AttachmentSummary | undefined;
}

/**
 * @public
 */
export interface DeleteBusinessPlanItemRequest {
  /**
   * <p>The catalog of the business plan. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The business plan. Specify one of the following:</p> <ul> <li> <p>The plan ID, for example <code>bp-a1b2c3d4e5f6g</code>.</p> </li> <li> <p>The plan's Amazon Resource Name (ARN). Its catalog must match <code>Catalog</code>.</p> </li> </ul>
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * <p>The ID of the item to delete.</p>
   * @public
   */
  PlanItemId: string | undefined;
}

/**
 * @public
 */
export interface DeleteBusinessPlanItemResponse {}

/**
 * @public
 */
export interface DisassociateBusinessPlanRequest {
  /**
   * <p>The catalog of the business plan. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The business plan. Specify one of the following:</p> <ul> <li> <p>The plan ID, for example <code>bp-a1b2c3d4e5f6g</code>.</p> </li> <li> <p>The plan's Amazon Resource Name (ARN). Its catalog must match <code>Catalog</code>.</p> </li> </ul>
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * <p>The ID of the business plan item to unlink.</p>
   * @public
   */
  PlanItemId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the opportunity or campaign to unlink from the item.</p>
   * @public
   */
  AssociationResourceIdentifier: string | undefined;
}

/**
 * @public
 */
export interface DisassociateBusinessPlanResponse {}

/**
 * @public
 */
export interface GetBusinessPlanRequest {
  /**
   * <p>The catalog of the business plan. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The business plan. Specify one of the following:</p> <ul> <li> <p>The plan ID, for example <code>bp-a1b2c3d4e5f6g</code>.</p> </li> <li> <p>The plan's Amazon Resource Name (ARN). Its catalog must match <code>Catalog</code>.</p> </li> </ul>
   * @public
   */
  Identifier: string | undefined;
}

/**
 * @public
 */
export interface GetBusinessPlanResponse {
  /**
   * <p>The ID of the business plan.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the business plan.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The catalog of the business plan: <code>AWS</code> for production or <code>Sandbox</code> for testing.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The name of the business plan.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The end date of the business plan. Its UTC calendar year is the plan year.</p>
   * @public
   */
  EndedAt: Date | undefined;

  /**
   * <p>The location that the business plan covers. Locations have four levels: <code>GLOBAL</code>, a geographic region such as <code>NORTH_AMERICA</code>, a sub-region such as <code>CANADA_SUB_REGION</code>, and a country, as an ISO 3166-1 alpha-2 code such as <code>CA</code>. Each level contains the levels below it.</p>
   * @public
   */
  Location: BusinessPlanLocation | undefined;

  /**
   * <p>The narrative of the business plan, as Markdown text.</p>
   * @public
   */
  AnalysisDocument: string | undefined;

  /**
   * <p>The status of the business plan. A plan has one of the following statuses:</p> <ul> <li> <p> <code>DRAFT</code> - A new plan, or a plan that AWS asked you to change.</p> </li> <li> <p> <code>IN_REVIEW</code> - You submitted the plan, and AWS is reviewing it.</p> </li> <li> <p> <code>ACTIVE</code> - AWS approved the plan.</p> </li> <li> <p> <code>CANCELED</code> - You or AWS canceled the plan. This status is final.</p> </li> <li> <p> <code>COMPLETED</code> - The plan's end date passed while the plan was <code>ACTIVE</code>. This status is final.</p> </li> </ul>
   * @public
   */
  Status: BusinessPlanStatus | undefined;

  /**
   * <p>The date and time when the business plan was created, in ISO 8601 format (UTC).</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The date and time when the business plan was last updated, in ISO 8601 format (UTC).</p>
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface GetBusinessPlanAttachmentRequest {
  /**
   * <p>The catalog of the business plan. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The business plan. Specify one of the following:</p> <ul> <li> <p>The plan ID, for example <code>bp-a1b2c3d4e5f6g</code>.</p> </li> <li> <p>The plan's Amazon Resource Name (ARN). Its catalog must match <code>Catalog</code>.</p> </li> </ul>
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * <p>The file name of the attachment. To find it, call <code>ListBusinessPlanAttachments</code> or <code>GetBusinessPlanAttachmentImportTask</code>.</p>
   * @public
   */
  FileName: string | undefined;
}

/**
 * @public
 */
export interface GetBusinessPlanAttachmentResponse {
  /**
   * <p>The ID of the business plan.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the business plan.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The catalog of the business plan: <code>AWS</code> for production or <code>Sandbox</code> for testing.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The details of the attachment.</p>
   * @public
   */
  Attachment: AttachmentDetail | undefined;

  /**
   * <p>A presigned URL that you can use to download the file. The URL expires after 15 minutes. To get a new URL, call <code>GetBusinessPlanAttachment</code> again.</p>
   * @public
   */
  DownloadUrl: string | undefined;
}

/**
 * @public
 */
export interface GetBusinessPlanAttachmentImportTaskRequest {
  /**
   * <p>The catalog of the business plan. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The business plan. Specify one of the following:</p> <ul> <li> <p>The plan ID, for example <code>bp-a1b2c3d4e5f6g</code>.</p> </li> <li> <p>The plan's Amazon Resource Name (ARN). Its catalog must match <code>Catalog</code>.</p> </li> </ul>
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * <p>The ID of the attachment import task. The task must belong to the plan in <code>PlanIdentifier</code>.</p>
   * @public
   */
  TaskId: string | undefined;
}

/**
 * @public
 */
export interface GetBusinessPlanAttachmentImportTaskResponse {
  /**
   * <p>The ID of the business plan to attach the file to. The task's own ID is <code>TaskId</code>.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the business plan. Tasks don't have ARNs.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The catalog of the business plan: <code>AWS</code> for production or <code>Sandbox</code> for testing.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The ID of the attachment import task.</p>
   * @public
   */
  TaskId: string | undefined;

  /**
   * <p>The status of the attachment import task. An import task has one of the following statuses:</p> <ul> <li> <p> <code>IN_PROGRESS</code> - The file isn't attached yet.</p> </li> <li> <p> <code>SUCCEEDED</code> - The file passed the malware and file type checks and is attached.</p> </li> <li> <p> <code>FAILED</code> - AWS Partner Central rejected the file, couldn't read it, or couldn't finish checking it in time. <code>ErrorDetailList</code> gives each reason. To try again, start a new attachment import task.</p> </li> <li> <p> <code>CANCELED</code> - Attachment import tasks don't use this status.</p> </li> </ul>
   * @public
   */
  Status: BusinessPlanAttachmentImportTaskStatus | undefined;

  /**
   * <p>The file name of the attachment, taken from the last segment of the <code>FileUrl</code> path.</p>
   * @public
   */
  FileName: string | undefined;

  /**
   * <p>The ID of the business plan item that the attachment relates to. The response includes this field only if you provided one when you started the task.</p>
   * @public
   */
  PlanItemId?: string | undefined;

  /**
   * <p>The date and time when the task started, in ISO 8601 format (UTC).</p>
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * <p>The date and time when the task finished, in ISO 8601 format (UTC). The response doesn't include this field while the task is <code>IN_PROGRESS</code>.</p>
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * <p>The reasons that the task failed. The response includes this field only when <code>Status</code> is <code>FAILED</code>.</p>
   * @public
   */
  ErrorDetailList?: BusinessPlanErrorDetail[] | undefined;
}

/**
 * @public
 */
export interface GetBusinessPlanItemRequest {
  /**
   * <p>The catalog of the business plan. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The business plan. Specify one of the following:</p> <ul> <li> <p>The plan ID, for example <code>bp-a1b2c3d4e5f6g</code>.</p> </li> <li> <p>The plan's Amazon Resource Name (ARN). Its catalog must match <code>Catalog</code>.</p> </li> </ul>
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * <p>The ID of the item.</p>
   * @public
   */
  PlanItemId: string | undefined;
}

/**
 * @public
 */
export interface GetBusinessPlanItemResponse {
  /**
   * <p>The ID of the business plan that contains the item.</p>
   * @public
   */
  PlanId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the business plan that contains the item. Items don't have ARNs.</p>
   * @public
   */
  PlanArn: string | undefined;

  /**
   * <p>The ID of the item.</p>
   * @public
   */
  PlanItemId: string | undefined;

  /**
   * <p>The catalog of the business plan: <code>AWS</code> for production or <code>Sandbox</code> for testing.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The type of the item. An item has one of the following types:</p> <ul> <li> <p> <code>GOAL</code> - A revenue objective for the plan year, with a target.</p> </li> <li> <p> <code>KPI</code> - A key performance indicator (KPI) that measures one of the predefined business plan metrics.</p> </li> <li> <p> <code>INITIATIVE</code> - A program that you run during the plan year.</p> </li> <li> <p> <code>ACTIVITY</code> - A task in an initiative.</p> </li> <li> <p> <code>PARTNERSHIP_GOAL</code> - A partnership goal from a business plan that AWS migrated to AWS Partner Central. You can't create items of this type.</p> </li> <li> <p> <code>STRATEGIC_GOAL</code> - A strategic goal from a business plan that AWS migrated to AWS Partner Central. You can't create items of this type.</p> </li> </ul>
   * @public
   */
  Type: BusinessPlanItemType | undefined;

  /**
   * <p>The name that you give a business plan item.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The person in your organization who owns the item. The response doesn't include this field if the item has no owner.</p>
   * @public
   */
  Owner?: string | undefined;

  /**
   * <p>The progress status of the item. An item has one of the following statuses:</p> <ul> <li> <p> <code>NOT_STARTED</code> - Work on the item hasn't started.</p> </li> <li> <p> <code>ON_TRACK</code> - The item is on track.</p> </li> <li> <p> <code>AT_RISK</code> - The item is at risk.</p> </li> <li> <p> <code>DROPPED</code> - You stopped working on the item. You can change the status again later.</p> </li> <li> <p> <code>COMPLETED</code> - The item is complete.</p> </li> <li> <p> <code>MISSED</code> - The item didn't meet its target. Applies only to <code>GOAL</code>, <code>KPI</code>, <code>PARTNERSHIP_GOAL</code>, and <code>STRATEGIC_GOAL</code> items.</p> </li> <li> <p> <code>NOT_COMPLETE</code> - The item wasn't completed. Applies only to <code>INITIATIVE</code> and <code>ACTIVITY</code> items.</p> </li> </ul> <p>You set <code>Status</code>. For goals and key performance indicators (KPIs), AWS Partner Central also reports whether the item met its target in <code>CompletionStatus</code>.</p>
   * @public
   */
  Status: BusinessPlanItemStatus | undefined;

  /**
   * <p>Indicates whether a goal or key performance indicator (KPI) met its target: <code>COMPLETED</code> or <code>DID_NOT_MEET</code>. AWS Partner Central sets this value from the item's results, and you can't change it. The response doesn't include this field for other item types, or until the outcome is known.</p>
   * @public
   */
  CompletionStatus?: CompletionStatus | undefined;

  /**
   * <p>The stage that the item belongs to: <code>BUILD</code>, <code>MARKET</code>, <code>SELL</code>, or <code>ONBOARD</code>.</p>
   * @public
   */
  Stage?: BusinessPlanItemStage | undefined;

  /**
   * <p>The date and time when the initiative or activity is due, in ISO 8601 format (UTC). The response doesn't include this field for other item types, or if no due date is set.</p>
   * @public
   */
  DueAt?: Date | undefined;

  /**
   * <p>The location of the item. If the response doesn't include this field, the item has the plan's location.</p>
   * @public
   */
  Location?: BusinessPlanLocation | undefined;

  /**
   * <p>For an activity, the ID of the initiative that contains it. The response doesn't include this field for other item types.</p>
   * @public
   */
  ParentItemId?: string | undefined;

  /**
   * <p>For an initiative or activity, the IDs of the goals and key performance indicators (KPIs) that it contributes to. The response doesn't include this field for other item types, or if the item has no contribution links.</p> <p>To get the types and names of these items, call <code>ListBusinessPlanItems</code> with <code>ContributionByItemId</code> set to this item's ID.</p>
   * @public
   */
  ContributesToItemIds?: string[] | undefined;

  /**
   * <p>The keywords of the item.</p>
   * @public
   */
  Keywords?: string[] | undefined;

  /**
   * <p>The content of the item, as a JSON document that follows the plan's item schema. Its structure depends on the item's <code>Type</code> and, for an activity, its <code>Stage</code>.</p>
   * @public
   */
  Detail: __DocumentType | undefined;

  /**
   * <p>The date and time when the item was created, in ISO 8601 format (UTC).</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The date and time when the item was last updated, in ISO 8601 format (UTC).</p>
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface GetBusinessPlanItemSchemaRequest {
  /**
   * <p>The catalog of the business plan. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The business plan. Specify one of the following:</p> <ul> <li> <p>The plan ID, for example <code>bp-a1b2c3d4e5f6g</code>.</p> </li> <li> <p>The plan's Amazon Resource Name (ARN). Its catalog must match <code>Catalog</code>.</p> </li> </ul>
   * @public
   */
  PlanIdentifier: string | undefined;
}

/**
 * @public
 */
export interface GetBusinessPlanItemSchemaResponse {
  /**
   * <p>The ID of the business plan.</p>
   * @public
   */
  PlanId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the business plan.</p>
   * @public
   */
  PlanArn: string | undefined;

  /**
   * <p>The catalog of the business plan: <code>AWS</code> for production or <code>Sandbox</code> for testing.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The JSON Schema (draft-07) document that describes the <code>Detail</code> of each item type in the plan.</p>
   * @public
   */
  Schema: __DocumentType | undefined;
}

/**
 * @public
 */
export interface GetBusinessPlanSubmissionTaskRequest {
  /**
   * <p>The catalog of the business plan. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The business plan. Specify one of the following:</p> <ul> <li> <p>The plan ID, for example <code>bp-a1b2c3d4e5f6g</code>.</p> </li> <li> <p>The plan's Amazon Resource Name (ARN). Its catalog must match <code>Catalog</code>.</p> </li> </ul>
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * <p>The ID of the submission task. The task must belong to the plan in <code>PlanIdentifier</code>.</p>
   * @public
   */
  TaskId: string | undefined;
}

/**
 * @public
 */
export interface GetBusinessPlanSubmissionTaskResponse {
  /**
   * <p>The ID of the business plan that the task submitted. The task's own ID is <code>TaskId</code>.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the business plan. Tasks don't have ARNs.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The catalog of the business plan: <code>AWS</code> for production or <code>Sandbox</code> for testing.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The ID of the submission task.</p>
   * @public
   */
  TaskId: string | undefined;

  /**
   * <p>The status of the submission task, which is separate from the plan's status. A submission task has one of the following statuses:</p> <ul> <li> <p> <code>IN_PROGRESS</code> - AWS is reviewing the plan.</p> </li> <li> <p> <code>SUCCEEDED</code> - AWS approved the plan, and the plan is <code>ACTIVE</code>.</p> </li> <li> <p> <code>FAILED</code> - AWS asked for changes, or AWS Partner Central couldn't process the submission. The plan is back in <code>DRAFT</code> status.</p> </li> <li> <p> <code>CANCELED</code> - <code>CancelBusinessPlanSubmissionTask</code> or <code>CancelBusinessPlan</code> canceled the submission.</p> </li> </ul>
   * @public
   */
  Status: BusinessPlanSubmissionTaskStatus | undefined;

  /**
   * <p>The date and time when the plan was submitted, in ISO 8601 format (UTC).</p>
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * <p>The date and time when the task finished, in ISO 8601 format (UTC). The response doesn't include this field while the task is <code>IN_PROGRESS</code>.</p>
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * <p>The reason that the task failed. The response includes this field only when <code>Status</code> is <code>FAILED</code>. If the reason is <code>REWORK_NEEDED</code>, AWS asked for changes: update the plan and submit it again. If the reason is <code>INTERNAL_PROCESSING_ERROR</code>, AWS Partner Central couldn't process the submission: submit the plan again.</p>
   * @public
   */
  ErrorDetailList?: BusinessPlanErrorDetail[] | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlanAssociationsRequest {
  /**
   * <p>The catalog to list associations in. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The maximum number of results to return in one page. The default is 25.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The token for the next page of results, from a previous response.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The business plan, to list only that plan's associations. Specify one of the following:</p> <ul> <li> <p>The plan ID, for example <code>bp-a1b2c3d4e5f6g</code>.</p> </li> <li> <p>The plan's Amazon Resource Name (ARN). Its catalog must match <code>Catalog</code>.</p> </li> </ul>
   * @public
   */
  PlanIdentifier?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of an opportunity or campaign, to list only its associations.</p>
   * @public
   */
  AssociationResourceIdentifier?: string | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlanAssociationsResponse {
  /**
   * <p>The associations on this page. A page can be empty while more results remain.</p>
   * @public
   */
  Associations: AssociationSummary[] | undefined;

  /**
   * <p>The token for the next page of results. A page can contain fewer results than <code>MaxResults</code>, or none, while more results remain. The response doesn't include this field when there are no more results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlanAttachmentImportTasksRequest {
  /**
   * <p>The catalog of the business plan. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The business plan. Specify one of the following:</p> <ul> <li> <p>The plan ID, for example <code>bp-a1b2c3d4e5f6g</code>.</p> </li> <li> <p>The plan's Amazon Resource Name (ARN). Its catalog must match <code>Catalog</code>.</p> </li> </ul>
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * <p>The maximum number of results to return in one page. The default is 25.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The token for the next page of results, from a previous response.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Contains information about an attachment import task.</p>
 * @public
 */
export interface BusinessPlanAttachmentImportTask {
  /**
   * <p>The ID of the business plan to attach the file to. The task's own ID is <code>TaskId</code>.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the business plan. Tasks don't have ARNs.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The catalog of the business plan: <code>AWS</code> for production or <code>Sandbox</code> for testing.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The ID of the attachment import task.</p>
   * @public
   */
  TaskId: string | undefined;

  /**
   * <p>The status of the attachment import task. An import task has one of the following statuses:</p> <ul> <li> <p> <code>IN_PROGRESS</code> - The file isn't attached yet.</p> </li> <li> <p> <code>SUCCEEDED</code> - The file passed the malware and file type checks and is attached.</p> </li> <li> <p> <code>FAILED</code> - AWS Partner Central rejected the file, couldn't read it, or couldn't finish checking it in time. <code>ErrorDetailList</code> gives each reason. To try again, start a new attachment import task.</p> </li> <li> <p> <code>CANCELED</code> - Attachment import tasks don't use this status.</p> </li> </ul>
   * @public
   */
  Status: BusinessPlanAttachmentImportTaskStatus | undefined;

  /**
   * <p>The file name of the attachment, taken from the last segment of the <code>FileUrl</code> path.</p>
   * @public
   */
  FileName: string | undefined;

  /**
   * <p>The ID of the business plan item that the attachment relates to. The response includes this field only if you provided one when you started the task.</p>
   * @public
   */
  PlanItemId?: string | undefined;

  /**
   * <p>The date and time when the task started, in ISO 8601 format (UTC).</p>
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * <p>The date and time when the task finished, in ISO 8601 format (UTC). The response doesn't include this field while the task is <code>IN_PROGRESS</code>.</p>
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * <p>The reasons that the task failed. The response includes this field only when <code>Status</code> is <code>FAILED</code>.</p>
   * @public
   */
  ErrorDetailList?: BusinessPlanErrorDetail[] | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlanAttachmentImportTasksResponse {
  /**
   * <p>The attachment import tasks of the plan, newest first. The list is empty if the plan has no import tasks.</p>
   * @public
   */
  Tasks: BusinessPlanAttachmentImportTask[] | undefined;

  /**
   * <p>The token for the next page of results. The response doesn't include this field when there are no more results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlanAttachmentsRequest {
  /**
   * <p>The catalog of the business plan. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The business plan. Specify one of the following:</p> <ul> <li> <p>The plan ID, for example <code>bp-a1b2c3d4e5f6g</code>.</p> </li> <li> <p>The plan's Amazon Resource Name (ARN). Its catalog must match <code>Catalog</code>.</p> </li> </ul>
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * <p>The ID of a business plan item, to list only the attachments that relate to it.</p>
   * @public
   */
  PlanItemId?: string | undefined;

  /**
   * <p>The maximum number of results to return in one page. The default is 25. If you specify a value greater than 50, a page contains at most 50 attachments.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The token for the next page of results, from a previous response.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlanAttachmentsResponse {
  /**
   * <p>The attachments on this page, in file name order. A page can contain fewer results than <code>MaxResults</code>, or none, while more results remain.</p>
   * @public
   */
  AttachmentSummaryList: AttachmentSummary[] | undefined;

  /**
   * <p>The token for the next page of results. A page can contain fewer results than <code>MaxResults</code>, or none, while more results remain. The response doesn't include this field when there are no more results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlanHistoryRequest {
  /**
   * <p>The catalog of the business plan. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The business plan. Specify one of the following:</p> <ul> <li> <p>The plan ID, for example <code>bp-a1b2c3d4e5f6g</code>.</p> </li> <li> <p>The plan's Amazon Resource Name (ARN). Its catalog must match <code>Catalog</code>.</p> </li> </ul>
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * <p>The maximum number of results to return in one page. The default is 25.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The token for the next page of results, from a previous response.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>Lists only changes to the plan (<code>PLAN</code>) or only changes to its items (<code>ITEM</code>). You can't use <code>PLAN</code> with <code>PlanItemId</code> or <code>Type</code>.</p>
   * @public
   */
  Scope?: BusinessPlanHistoryScope | undefined;

  /**
   * <p>The ID of an item, to list only the changes to that item. The history of a deleted item remains available.</p>
   * @public
   */
  PlanItemId?: string | undefined;

  /**
   * <p>An item type, to list only the changes to items of that type.</p>
   * @public
   */
  Type?: BusinessPlanItemType | undefined;
}

/**
 * <p>Contains information about a change to one attribute, recorded in the change history of a business plan.</p>
 * @public
 */
export interface BusinessPlanHistoryAttributeChange {
  /**
   * <p>The name of the attribute that changed. Fields in an item's <code>Detail</code> start with <code>Detail.</code>, for example <code>Detail.Priority</code>.</p>
   * @public
   */
  AttributeName: string | undefined;

  /**
   * <p>The value before the change. The response doesn't include this field if the entry records a creation, or if the attribute had no value.</p>
   * @public
   */
  OldValue?: __DocumentType | undefined;

  /**
   * <p>The value after the change. The response doesn't include this field if the change removed the value.</p>
   * @public
   */
  NewValue?: __DocumentType | undefined;
}

/**
 * <p>Contains information about one change to a business plan or to one of its items. The entry lists the attributes that the change modified.</p>
 * @public
 */
export interface BusinessPlanHistoryEntry {
  /**
   * <p>The ID of the history entry.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>Indicates whether the entry records a change to the plan (<code>PLAN</code>) or to one of its items (<code>ITEM</code>).</p>
   * @public
   */
  Scope: BusinessPlanHistoryScope | undefined;

  /**
   * <p>The kind of change: <code>CREATE</code>, <code>UPDATE</code>, or <code>DELETE</code>.</p>
   * @public
   */
  Action: BusinessPlanHistoryAction | undefined;

  /**
   * <p>The ID of the business plan.</p>
   * @public
   */
  PlanId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the business plan.</p>
   * @public
   */
  PlanArn: string | undefined;

  /**
   * <p>The ID of the item that changed. The response includes this field only when <code>Scope</code> is <code>ITEM</code>.</p>
   * @public
   */
  PlanItemId?: string | undefined;

  /**
   * <p>The catalog of the business plan: <code>AWS</code> for production or <code>Sandbox</code> for testing.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The type of the item that changed. The response includes this field only when <code>Scope</code> is <code>ITEM</code>.</p>
   * @public
   */
  Type?: BusinessPlanItemType | undefined;

  /**
   * <p>Indicates who made the change: you (<code>PARTNER</code>) or AWS (<code>AWS</code>).</p>
   * @public
   */
  ChangedBy: BusinessPlanHistoryChangeActor | undefined;

  /**
   * <p>The date and time when the change was made, in ISO 8601 format (UTC).</p>
   * @public
   */
  ChangedAt: Date | undefined;

  /**
   * <p>The attributes that the change modified. An <code>UPDATE</code> entry lists only the attributes whose values changed.</p>
   * @public
   */
  Changes: BusinessPlanHistoryAttributeChange[] | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlanHistoryResponse {
  /**
   * <p>The history entries on this page, newest first. The list is empty if no entry matches the request.</p>
   * @public
   */
  Entries: BusinessPlanHistoryEntry[] | undefined;

  /**
   * <p>The token for the next page of results. The response doesn't include this field when there are no more results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlanItemsRequest {
  /**
   * <p>The catalog to list items in. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The maximum number of results to return in one page. The default is 25.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The token for the next page of results, from a previous response.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The business plan, to list only that plan's items. If you don't provide it, the operation lists the items of all your plans in the catalog. Required when you use <code>ContributionByItemId</code> or <code>ContributionToItemId</code>. Specify one of the following:</p> <ul> <li> <p>The plan ID, for example <code>bp-a1b2c3d4e5f6g</code>.</p> </li> <li> <p>The plan's Amazon Resource Name (ARN). Its catalog must match <code>Catalog</code>.</p> </li> </ul>
   * @public
   */
  PlanIdentifier?: string | undefined;

  /**
   * <p>Lists only items of this type.</p>
   * @public
   */
  Type?: BusinessPlanItemType | undefined;

  /**
   * <p>Lists only items with this status.</p>
   * @public
   */
  Status?: BusinessPlanItemStatus | undefined;

  /**
   * <p>Lists only items with exactly this location. A geographic region such as <code>NORTH_AMERICA</code> doesn't match items whose location is a sub-region or country in that region.</p>
   * @public
   */
  Location?: BusinessPlanLocation | undefined;

  /**
   * <p>The ID of an initiative, to list its activities.</p>
   * @public
   */
  ParentItemId?: string | undefined;

  /**
   * <p>The ID of an initiative or activity, to list the goals and key performance indicators (KPIs) that it contributes to. The results list the most recent contribution link first. Requires <code>PlanIdentifier</code>. You can't use it with <code>ContributionToItemId</code>.</p>
   * @public
   */
  ContributionByItemId?: string | undefined;

  /**
   * <p>The ID of a goal or key performance indicator (KPI), to list the initiatives and activities that contribute to it. The results list the most recent contribution link first. Requires <code>PlanIdentifier</code>. You can't use it with <code>ContributionByItemId</code>.</p>
   * @public
   */
  ContributionToItemId?: string | undefined;
}

/**
 * <p>Contains summary information about a business plan item.</p>
 * @public
 */
export interface BusinessPlanItemSummary {
  /**
   * <p>The ID of the item.</p>
   * @public
   */
  PlanItemId: string | undefined;

  /**
   * <p>The ID of the business plan that contains the item.</p>
   * @public
   */
  PlanId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the business plan that contains the item.</p>
   * @public
   */
  PlanArn: string | undefined;

  /**
   * <p>The catalog of the business plan: <code>AWS</code> for production or <code>Sandbox</code> for testing.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The type of the item. An item has one of the following types:</p> <ul> <li> <p> <code>GOAL</code> - A revenue objective for the plan year, with a target.</p> </li> <li> <p> <code>KPI</code> - A key performance indicator (KPI) that measures one of the predefined business plan metrics.</p> </li> <li> <p> <code>INITIATIVE</code> - A program that you run during the plan year.</p> </li> <li> <p> <code>ACTIVITY</code> - A task in an initiative.</p> </li> <li> <p> <code>PARTNERSHIP_GOAL</code> - A partnership goal from a business plan that AWS migrated to AWS Partner Central. You can't create items of this type.</p> </li> <li> <p> <code>STRATEGIC_GOAL</code> - A strategic goal from a business plan that AWS migrated to AWS Partner Central. You can't create items of this type.</p> </li> </ul>
   * @public
   */
  Type: BusinessPlanItemType | undefined;

  /**
   * <p>The name that you give a business plan item.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The name of the item, taken from its <code>Detail</code>: the metric name of a goal or key performance indicator (KPI), or the name of an initiative or activity. The response doesn't include this field if the <code>Detail</code> doesn't include one.</p>
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * <p>The person in your organization who owns the item. The response doesn't include this field if the item has no owner.</p>
   * @public
   */
  Owner?: string | undefined;

  /**
   * <p>The progress status of the item. An item has one of the following statuses:</p> <ul> <li> <p> <code>NOT_STARTED</code> - Work on the item hasn't started.</p> </li> <li> <p> <code>ON_TRACK</code> - The item is on track.</p> </li> <li> <p> <code>AT_RISK</code> - The item is at risk.</p> </li> <li> <p> <code>DROPPED</code> - You stopped working on the item. You can change the status again later.</p> </li> <li> <p> <code>COMPLETED</code> - The item is complete.</p> </li> <li> <p> <code>MISSED</code> - The item didn't meet its target. Applies only to <code>GOAL</code>, <code>KPI</code>, <code>PARTNERSHIP_GOAL</code>, and <code>STRATEGIC_GOAL</code> items.</p> </li> <li> <p> <code>NOT_COMPLETE</code> - The item wasn't completed. Applies only to <code>INITIATIVE</code> and <code>ACTIVITY</code> items.</p> </li> </ul> <p>You set <code>Status</code>. For goals and key performance indicators (KPIs), AWS Partner Central also reports whether the item met its target in <code>CompletionStatus</code>.</p>
   * @public
   */
  Status: BusinessPlanItemStatus | undefined;

  /**
   * <p>The stage that the item belongs to: <code>BUILD</code>, <code>MARKET</code>, <code>SELL</code>, or <code>ONBOARD</code>.</p>
   * @public
   */
  Stage?: BusinessPlanItemStage | undefined;

  /**
   * <p>The location of the item. The response doesn't include this field if the item has the plan's location.</p>
   * @public
   */
  Location?: BusinessPlanLocation | undefined;

  /**
   * <p>For an activity, the ID of the initiative that contains it. The response doesn't include this field for other item types.</p>
   * @public
   */
  ParentItemId?: string | undefined;

  /**
   * <p>The date and time when the item was last updated, in ISO 8601 format (UTC).</p>
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlanItemsResponse {
  /**
   * <p>The items on this page.</p>
   * @public
   */
  BusinessPlanItemSummaryList: BusinessPlanItemSummary[] | undefined;

  /**
   * <p>The token for the next page of results. A page can contain fewer results than <code>MaxResults</code>, or none, while more results remain. The response doesn't include this field when there are no more results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlansRequest {
  /**
   * <p>The catalog to list business plans in. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The maximum number of results to return in one page. The default is 25.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The token for the next page of results, from a previous response.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>Lists only plans with this status.</p>
   * @public
   */
  Status?: BusinessPlanStatus | undefined;

  /**
   * <p>Lists only plans whose name contains this text. The match isn't case sensitive.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>Lists only plans with exactly this location. A geographic region such as <code>NORTH_AMERICA</code> doesn't match plans whose location is a sub-region or country in that region.</p>
   * @public
   */
  Location?: BusinessPlanLocation | undefined;

  /**
   * <p>Lists only plans whose end date is on or after this date and time.</p>
   * @public
   */
  EndedAfter?: Date | undefined;

  /**
   * <p>Lists only plans whose end date is before this date and time.</p>
   * @public
   */
  EndedBefore?: Date | undefined;
}

/**
 * <p>Contains summary information about a business plan.</p>
 * @public
 */
export interface BusinessPlanSummary {
  /**
   * <p>The ID of the business plan.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the business plan.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The catalog of the business plan: <code>AWS</code> for production or <code>Sandbox</code> for testing.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The name of the business plan.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The status of the business plan.</p>
   * @public
   */
  Status: BusinessPlanStatus | undefined;

  /**
   * <p>The location that the business plan covers.</p>
   * @public
   */
  Location: BusinessPlanLocation | undefined;

  /**
   * <p>The end date of the business plan. Its UTC calendar year is the plan year.</p>
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * <p>The date and time when the business plan was created, in ISO 8601 format (UTC).</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The date and time when the business plan was last updated, in ISO 8601 format (UTC).</p>
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlansResponse {
  /**
   * <p>The business plans on this page, most recently updated first.</p>
   * @public
   */
  BusinessPlanSummaryList: BusinessPlanSummary[] | undefined;

  /**
   * <p>The token for the next page of results. A page can contain fewer results than <code>MaxResults</code>, or none, while more results remain. The response doesn't include this field when there are no more results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlanSubmissionTasksRequest {
  /**
   * <p>The catalog of the business plan. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The business plan. Specify one of the following:</p> <ul> <li> <p>The plan ID, for example <code>bp-a1b2c3d4e5f6g</code>.</p> </li> <li> <p>The plan's Amazon Resource Name (ARN). Its catalog must match <code>Catalog</code>.</p> </li> </ul>
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * <p>The maximum number of results to return in one page. The default is 25.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The token for the next page of results, from a previous response.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Contains information about a submission task.</p>
 * @public
 */
export interface BusinessPlanSubmissionTask {
  /**
   * <p>The ID of the business plan that the task submitted. The task's own ID is <code>TaskId</code>.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the business plan. Tasks don't have ARNs.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The catalog of the business plan: <code>AWS</code> for production or <code>Sandbox</code> for testing.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The ID of the submission task.</p>
   * @public
   */
  TaskId: string | undefined;

  /**
   * <p>The status of the submission task, which is separate from the plan's status. A submission task has one of the following statuses:</p> <ul> <li> <p> <code>IN_PROGRESS</code> - AWS is reviewing the plan.</p> </li> <li> <p> <code>SUCCEEDED</code> - AWS approved the plan, and the plan is <code>ACTIVE</code>.</p> </li> <li> <p> <code>FAILED</code> - AWS asked for changes, or AWS Partner Central couldn't process the submission. The plan is back in <code>DRAFT</code> status.</p> </li> <li> <p> <code>CANCELED</code> - <code>CancelBusinessPlanSubmissionTask</code> or <code>CancelBusinessPlan</code> canceled the submission.</p> </li> </ul>
   * @public
   */
  Status: BusinessPlanSubmissionTaskStatus | undefined;

  /**
   * <p>The date and time when the plan was submitted, in ISO 8601 format (UTC).</p>
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * <p>The date and time when the task finished, in ISO 8601 format (UTC). The response doesn't include this field while the task is <code>IN_PROGRESS</code>.</p>
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * <p>The reason that the task failed. The response includes this field only when <code>Status</code> is <code>FAILED</code>. If the reason is <code>REWORK_NEEDED</code>, AWS asked for changes: update the plan and submit it again. If the reason is <code>INTERNAL_PROCESSING_ERROR</code>, AWS Partner Central couldn't process the submission: submit the plan again.</p>
   * @public
   */
  ErrorDetailList?: BusinessPlanErrorDetail[] | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlanSubmissionTasksResponse {
  /**
   * <p>The submission tasks of the plan, newest first. The list is empty if the plan has never been submitted.</p>
   * @public
   */
  Tasks: BusinessPlanSubmissionTask[] | undefined;

  /**
   * <p>The token for the next page of results. The response doesn't include this field when there are no more results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface StartBusinessPlanAttachmentImportTaskRequest {
  /**
   * <p>The catalog of the business plan. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The business plan. Specify one of the following:</p> <ul> <li> <p>The plan ID, for example <code>bp-a1b2c3d4e5f6g</code>.</p> </li> <li> <p>The plan's Amazon Resource Name (ARN). Its catalog must match <code>Catalog</code>.</p> </li> </ul>
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * <p>The HTTPS URL of the file to attach. AWS Partner Central must be able to download the file from this URL without credentials, for example from a presigned Amazon S3 URL. Responses don't include this value.</p> <p>The file must be a PDF, Word (.docx), Excel (.xlsx), PowerPoint (.pptx), PNG, JPEG, or CSV file, and it can be up to 25 MB. The file's content, not its extension, determines its type. The file name of the attachment is the last segment of the URL path.</p>
   * @public
   */
  FileUrl: string | undefined;

  /**
   * <p>The ID of the business plan item that the attachment relates to. If you don't provide it, the attachment relates to the whole plan.</p>
   * @public
   */
  PlanItemId?: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a request with the same token and the same parameters, the operation doesn't make the change again and returns the result of the first request. If you use the same token with different parameters, the operation returns a <code>ConflictException</code>. If you use an AWS SDK and don't provide a token, the SDK generates one.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface StartBusinessPlanAttachmentImportTaskResponse {
  /**
   * <p>The ID of the business plan to attach the file to. The task's own ID is <code>TaskId</code>.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the business plan. Tasks don't have ARNs.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The catalog of the business plan: <code>AWS</code> for production or <code>Sandbox</code> for testing.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The ID of the attachment import task.</p>
   * @public
   */
  TaskId: string | undefined;

  /**
   * <p>The status of the attachment import task. An import task has one of the following statuses:</p> <ul> <li> <p> <code>IN_PROGRESS</code> - The file isn't attached yet.</p> </li> <li> <p> <code>SUCCEEDED</code> - The file passed the malware and file type checks and is attached.</p> </li> <li> <p> <code>FAILED</code> - AWS Partner Central rejected the file, couldn't read it, or couldn't finish checking it in time. <code>ErrorDetailList</code> gives each reason. To try again, start a new attachment import task.</p> </li> <li> <p> <code>CANCELED</code> - Attachment import tasks don't use this status.</p> </li> </ul>
   * @public
   */
  Status: BusinessPlanAttachmentImportTaskStatus | undefined;

  /**
   * <p>The file name of the attachment, taken from the last segment of the <code>FileUrl</code> path.</p>
   * @public
   */
  FileName: string | undefined;

  /**
   * <p>The ID of the business plan item that the attachment relates to. The response includes this field only if you provided one when you started the task.</p>
   * @public
   */
  PlanItemId?: string | undefined;

  /**
   * <p>The date and time when the task started, in ISO 8601 format (UTC).</p>
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * <p>The date and time when the task finished, in ISO 8601 format (UTC). The response doesn't include this field while the task is <code>IN_PROGRESS</code>.</p>
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * <p>The reasons that the task failed. The response includes this field only when <code>Status</code> is <code>FAILED</code>.</p>
   * @public
   */
  ErrorDetailList?: BusinessPlanErrorDetail[] | undefined;
}

/**
 * @public
 */
export interface StartBusinessPlanSubmissionTaskRequest {
  /**
   * <p>The catalog of the business plan. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The business plan. Specify one of the following:</p> <ul> <li> <p>The plan ID, for example <code>bp-a1b2c3d4e5f6g</code>.</p> </li> <li> <p>The plan's Amazon Resource Name (ARN). Its catalog must match <code>Catalog</code>.</p> </li> </ul>
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a request with the same token and the same parameters, the operation doesn't make the change again and returns the result of the first request. If you use the same token with different parameters, the operation returns a <code>ConflictException</code>. If you use an AWS SDK and don't provide a token, the SDK generates one.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface StartBusinessPlanSubmissionTaskResponse {
  /**
   * <p>The ID of the business plan that the task submitted. The task's own ID is <code>TaskId</code>.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the business plan. Tasks don't have ARNs.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The catalog of the business plan: <code>AWS</code> for production or <code>Sandbox</code> for testing.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The ID of the submission task.</p>
   * @public
   */
  TaskId: string | undefined;

  /**
   * <p>The status of the submission task, which is separate from the plan's status. A submission task has one of the following statuses:</p> <ul> <li> <p> <code>IN_PROGRESS</code> - AWS is reviewing the plan.</p> </li> <li> <p> <code>SUCCEEDED</code> - AWS approved the plan, and the plan is <code>ACTIVE</code>.</p> </li> <li> <p> <code>FAILED</code> - AWS asked for changes, or AWS Partner Central couldn't process the submission. The plan is back in <code>DRAFT</code> status.</p> </li> <li> <p> <code>CANCELED</code> - <code>CancelBusinessPlanSubmissionTask</code> or <code>CancelBusinessPlan</code> canceled the submission.</p> </li> </ul>
   * @public
   */
  Status: BusinessPlanSubmissionTaskStatus | undefined;

  /**
   * <p>The date and time when the plan was submitted, in ISO 8601 format (UTC).</p>
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * <p>The date and time when the task finished, in ISO 8601 format (UTC). The response doesn't include this field while the task is <code>IN_PROGRESS</code>.</p>
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * <p>The reason that the task failed. The response includes this field only when <code>Status</code> is <code>FAILED</code>. If the reason is <code>REWORK_NEEDED</code>, AWS asked for changes: update the plan and submit it again. If the reason is <code>INTERNAL_PROCESSING_ERROR</code>, AWS Partner Central couldn't process the submission: submit the plan again.</p>
   * @public
   */
  ErrorDetailList?: BusinessPlanErrorDetail[] | undefined;
}

/**
 * @public
 */
export interface UpdateBusinessPlanRequest {
  /**
   * <p>The catalog of the business plan. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The business plan. Specify one of the following:</p> <ul> <li> <p>The plan ID, for example <code>bp-a1b2c3d4e5f6g</code>.</p> </li> <li> <p>The plan's Amazon Resource Name (ARN). Its catalog must match <code>Catalog</code>.</p> </li> </ul>
   * @public
   */
  Identifier: string | undefined;

  /**
   * <p>The new name of the business plan. It must be unique among your business plans in the catalog.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The new end date of the business plan. It must be in the same UTC calendar year as the current end date.</p>
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * <p>The new location of the business plan. It must be the same as, or contain, the location of every item in the plan. For example, if an item's location is <code>CANADA_SUB_REGION</code>, the plan's location must be <code>CANADA_SUB_REGION</code>, <code>NORTH_AMERICA</code>, or <code>GLOBAL</code>.</p>
   * @public
   */
  Location?: BusinessPlanLocation | undefined;

  /**
   * <p>The new narrative of the business plan, as Markdown text. It replaces the current narrative.</p>
   * @public
   */
  AnalysisDocument?: string | undefined;
}

/**
 * @public
 */
export interface UpdateBusinessPlanResponse {
  /**
   * <p>The ID of the business plan.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the business plan.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The catalog of the business plan: <code>AWS</code> for production or <code>Sandbox</code> for testing.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The name of the business plan.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The end date of the business plan. Its UTC calendar year is the plan year.</p>
   * @public
   */
  EndedAt: Date | undefined;

  /**
   * <p>The location that the business plan covers. Locations have four levels: <code>GLOBAL</code>, a geographic region such as <code>NORTH_AMERICA</code>, a sub-region such as <code>CANADA_SUB_REGION</code>, and a country, as an ISO 3166-1 alpha-2 code such as <code>CA</code>. Each level contains the levels below it.</p>
   * @public
   */
  Location: BusinessPlanLocation | undefined;

  /**
   * <p>The narrative of the business plan, as Markdown text.</p>
   * @public
   */
  AnalysisDocument: string | undefined;

  /**
   * <p>The status of the business plan. A plan has one of the following statuses:</p> <ul> <li> <p> <code>DRAFT</code> - A new plan, or a plan that AWS asked you to change.</p> </li> <li> <p> <code>IN_REVIEW</code> - You submitted the plan, and AWS is reviewing it.</p> </li> <li> <p> <code>ACTIVE</code> - AWS approved the plan.</p> </li> <li> <p> <code>CANCELED</code> - You or AWS canceled the plan. This status is final.</p> </li> <li> <p> <code>COMPLETED</code> - The plan's end date passed while the plan was <code>ACTIVE</code>. This status is final.</p> </li> </ul>
   * @public
   */
  Status: BusinessPlanStatus | undefined;

  /**
   * <p>The date and time when the business plan was created, in ISO 8601 format (UTC).</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The date and time when the business plan was last updated, in ISO 8601 format (UTC).</p>
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface UpdateBusinessPlanItemRequest {
  /**
   * <p>The catalog of the business plan. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The business plan. Specify one of the following:</p> <ul> <li> <p>The plan ID, for example <code>bp-a1b2c3d4e5f6g</code>.</p> </li> <li> <p>The plan's Amazon Resource Name (ARN). Its catalog must match <code>Catalog</code>.</p> </li> </ul>
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * <p>The type of the item. You can create items of type <code>GOAL</code>, <code>KPI</code>, <code>INITIATIVE</code>, and <code>ACTIVITY</code>. <code>PARTNERSHIP_GOAL</code> and <code>STRATEGIC_GOAL</code> items come from business plans that AWS migrated to AWS Partner Central. You can't create items of these types. Required when you create an item. When you update an item, the value must match the item's current type.</p>
   * @public
   */
  Type?: BusinessPlanItemType | undefined;

  /**
   * <p>The name that you give the item. Required when you create or update an item of any type. When you update an item, the name that you provide replaces the current name.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The progress status of the item. If you don't provide a status when you create an item, the status is <code>NOT_STARTED</code>. You can use the following statuses:</p> <ul> <li> <p> <code>NOT_STARTED</code> - Work on the item hasn't started.</p> </li> <li> <p> <code>ON_TRACK</code> - The item is on track.</p> </li> <li> <p> <code>AT_RISK</code> - The item is at risk.</p> </li> <li> <p> <code>DROPPED</code> - You stopped working on the item. You can change the status again later.</p> </li> <li> <p> <code>COMPLETED</code> - The item is complete.</p> </li> <li> <p> <code>MISSED</code> - The item didn't meet its target. Applies only to <code>GOAL</code>, <code>KPI</code>, <code>PARTNERSHIP_GOAL</code>, and <code>STRATEGIC_GOAL</code> items.</p> </li> <li> <p> <code>NOT_COMPLETE</code> - The item wasn't completed. Applies only to <code>INITIATIVE</code> and <code>ACTIVITY</code> items.</p> </li> </ul>
   * @public
   */
  Status?: BusinessPlanItemStatus | undefined;

  /**
   * <p>The person in your organization who owns the item. If you don't provide an owner when you create an item, the item has no owner. When you update an item, the owner doesn't change if you don't provide one.</p>
   * @public
   */
  Owner?: string | undefined;

  /**
   * <p>The location of the item. Locations have four levels: <code>GLOBAL</code>, a geographic region such as <code>NORTH_AMERICA</code>, a sub-region such as <code>CANADA_SUB_REGION</code>, and a country, as an ISO 3166-1 alpha-2 code such as <code>CA</code>. Each level contains the levels below it. The item's location must be the same as, or within, the location of the plan and of the item's parent initiative. For example, in a plan whose location is <code>NORTH_AMERICA</code>, an item can use <code>NORTH_AMERICA</code>, <code>CANADA_SUB_REGION</code>, or <code>CA</code>, but not <code>GLOBAL</code> or <code>EUROPE_NORTH</code>. If you don't provide a location when you create an item, the item has the plan's location.</p>
   * @public
   */
  Location?: BusinessPlanLocation | undefined;

  /**
   * <p>The stage that the item belongs to: <code>BUILD</code>, <code>MARKET</code>, <code>SELL</code>, or <code>ONBOARD</code>. If an activity's stage is <code>MARKET</code>, its <code>Detail</code> must follow the <code>MARKETING_ACTIVITY</code> entry of the plan's item schema.</p>
   * @public
   */
  Stage?: BusinessPlanItemStage | undefined;

  /**
   * <p>The date and time when the item is due, in ISO 8601 format (UTC). Applies only to initiatives and activities. After you set a due date, you can change it but not remove it.</p>
   * @public
   */
  DueAt?: Date | undefined;

  /**
   * <p>The ID of the initiative that contains the activity. The initiative must be in the same plan. Required for activities and not allowed for other item types.</p>
   * @public
   */
  ParentItemId?: string | undefined;

  /**
   * <p>The IDs of the goals and key performance indicators (KPIs) in the same plan that the item contributes to. Applies only to initiatives and activities. You can list up to 10 goals and 10 KPIs.</p> <p>When you update an item, the list that you provide replaces the current list, and an empty list removes all contribution links. If you send two updates to the same item at the same time, the update that AWS Partner Central processes last takes effect.</p>
   * @public
   */
  ContributesToItemIds?: string[] | undefined;

  /**
   * <p>Keywords for the item, up to 20. When you update an item, the list that you provide replaces the current list, and an empty list removes all keywords.</p>
   * @public
   */
  Keywords?: string[] | undefined;

  /**
   * <p>The content of the item, as a JSON document that follows the plan's item schema. Its structure depends on the item's <code>Type</code> and, for an activity, its <code>Stage</code>. To get the schema, call <code>GetBusinessPlanItemSchema</code>. Required when you create an item.</p>
   * @public
   */
  Detail?: __DocumentType | undefined;

  /**
   * <p>The ID of the item to update.</p>
   * @public
   */
  PlanItemId: string | undefined;
}

/**
 * @public
 */
export interface UpdateBusinessPlanItemResponse {
  /**
   * <p>The ID of the business plan that contains the item.</p>
   * @public
   */
  PlanId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the business plan that contains the item. Items don't have ARNs.</p>
   * @public
   */
  PlanArn: string | undefined;

  /**
   * <p>The ID of the item.</p>
   * @public
   */
  PlanItemId: string | undefined;

  /**
   * <p>The catalog of the business plan: <code>AWS</code> for production or <code>Sandbox</code> for testing.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The type of the item. An item has one of the following types:</p> <ul> <li> <p> <code>GOAL</code> - A revenue objective for the plan year, with a target.</p> </li> <li> <p> <code>KPI</code> - A key performance indicator (KPI) that measures one of the predefined business plan metrics.</p> </li> <li> <p> <code>INITIATIVE</code> - A program that you run during the plan year.</p> </li> <li> <p> <code>ACTIVITY</code> - A task in an initiative.</p> </li> <li> <p> <code>PARTNERSHIP_GOAL</code> - A partnership goal from a business plan that AWS migrated to AWS Partner Central. You can't create items of this type.</p> </li> <li> <p> <code>STRATEGIC_GOAL</code> - A strategic goal from a business plan that AWS migrated to AWS Partner Central. You can't create items of this type.</p> </li> </ul>
   * @public
   */
  Type: BusinessPlanItemType | undefined;

  /**
   * <p>The name that you give a business plan item.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The person in your organization who owns the item. The response doesn't include this field if the item has no owner.</p>
   * @public
   */
  Owner?: string | undefined;

  /**
   * <p>The progress status of the item. An item has one of the following statuses:</p> <ul> <li> <p> <code>NOT_STARTED</code> - Work on the item hasn't started.</p> </li> <li> <p> <code>ON_TRACK</code> - The item is on track.</p> </li> <li> <p> <code>AT_RISK</code> - The item is at risk.</p> </li> <li> <p> <code>DROPPED</code> - You stopped working on the item. You can change the status again later.</p> </li> <li> <p> <code>COMPLETED</code> - The item is complete.</p> </li> <li> <p> <code>MISSED</code> - The item didn't meet its target. Applies only to <code>GOAL</code>, <code>KPI</code>, <code>PARTNERSHIP_GOAL</code>, and <code>STRATEGIC_GOAL</code> items.</p> </li> <li> <p> <code>NOT_COMPLETE</code> - The item wasn't completed. Applies only to <code>INITIATIVE</code> and <code>ACTIVITY</code> items.</p> </li> </ul> <p>You set <code>Status</code>. For goals and key performance indicators (KPIs), AWS Partner Central also reports whether the item met its target in <code>CompletionStatus</code>.</p>
   * @public
   */
  Status: BusinessPlanItemStatus | undefined;

  /**
   * <p>Indicates whether a goal or key performance indicator (KPI) met its target: <code>COMPLETED</code> or <code>DID_NOT_MEET</code>. AWS Partner Central sets this value from the item's results, and you can't change it. The response doesn't include this field for other item types, or until the outcome is known.</p>
   * @public
   */
  CompletionStatus?: CompletionStatus | undefined;

  /**
   * <p>The stage that the item belongs to: <code>BUILD</code>, <code>MARKET</code>, <code>SELL</code>, or <code>ONBOARD</code>.</p>
   * @public
   */
  Stage?: BusinessPlanItemStage | undefined;

  /**
   * <p>The date and time when the initiative or activity is due, in ISO 8601 format (UTC). The response doesn't include this field for other item types, or if no due date is set.</p>
   * @public
   */
  DueAt?: Date | undefined;

  /**
   * <p>The location of the item. If the response doesn't include this field, the item has the plan's location.</p>
   * @public
   */
  Location?: BusinessPlanLocation | undefined;

  /**
   * <p>For an activity, the ID of the initiative that contains it. The response doesn't include this field for other item types.</p>
   * @public
   */
  ParentItemId?: string | undefined;

  /**
   * <p>For an initiative or activity, the IDs of the goals and key performance indicators (KPIs) that it contributes to. The response doesn't include this field for other item types, or if the item has no contribution links.</p> <p>To get the types and names of these items, call <code>ListBusinessPlanItems</code> with <code>ContributionByItemId</code> set to this item's ID.</p>
   * @public
   */
  ContributesToItemIds?: string[] | undefined;

  /**
   * <p>The keywords of the item.</p>
   * @public
   */
  Keywords?: string[] | undefined;

  /**
   * <p>The content of the item, as a JSON document that follows the plan's item schema. Its structure depends on the item's <code>Type</code> and, for an activity, its <code>Stage</code>.</p>
   * @public
   */
  Detail: __DocumentType | undefined;

  /**
   * <p>The date and time when the item was created, in ISO 8601 format (UTC).</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The date and time when the item was last updated, in ISO 8601 format (UTC).</p>
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * <p>Contains the business information required for verifying a company's legal status and registration details within AWS Partner Central.</p>
 * @public
 */
export interface BusinessVerificationDetails {
  /**
   * <p>The official legal name of the business as registered with the appropriate government authorities.</p>
   * @public
   */
  LegalName: string | undefined;

  /**
   * <p>The unique business registration identifier assigned by the government or regulatory authority, such as a company registration number or tax identification number.</p>
   * @public
   */
  RegistrationId: string | undefined;

  /**
   * <p>The ISO 3166-1 alpha-2 country code where the business is legally registered and operates.</p>
   * @public
   */
  CountryCode: string | undefined;

  /**
   * <p>The specific legal jurisdiction or state where the business was incorporated or registered, providing additional location context beyond the country code.</p>
   * @public
   */
  JurisdictionOfIncorporation?: string | undefined;
}

/**
 * <p>Contains the response information and results from a business verification process, including any verification-specific data returned by the verification service.</p>
 * @public
 */
export interface BusinessVerificationResponse {
  /**
   * <p>The business verification details that were processed and verified, potentially including additional information discovered during the verification process.</p>
   * @public
   */
  BusinessVerificationDetails: BusinessVerificationDetails | undefined;

  /**
   * <p>A secure URL where the registrant can complete additional verification steps, such as document upload or identity confirmation through a third-party verification service.</p>
   * @public
   */
  CompletionUrl?: string | undefined;

  /**
   * <p>The timestamp when the completion URL expires and is no longer valid for accessing the verification workflow.</p>
   * @public
   */
  CompletionUrlExpiresAt?: Date | undefined;
}

/**
 * @public
 */
export interface CancelConnectionRequest {
  /**
   * <p>The catalog identifier where the connection exists.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of the connection to cancel.</p>
   * @public
   */
  Identifier: string | undefined;

  /**
   * <p>The type of connection to cancel (e.g., reseller, distributor, technology partner).</p>
   * @public
   */
  ConnectionType: ConnectionType | undefined;

  /**
   * <p>The reason for canceling the connection, providing context for the termination.</p>
   * @public
   */
  Reason: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface CancelConnectionResponse {
  /**
   * <p>The catalog identifier where the connection was canceled.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of the canceled connection.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the canceled connection.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The AWS account ID of the other participant in the canceled connection.</p>
   * @public
   */
  OtherParticipantAccountId: string | undefined;

  /**
   * <p>The timestamp when the connection was last updated (canceled).</p>
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * <p>The list of connection types that were active before cancellation.</p>
   * @public
   */
  ConnectionTypes: Partial<Record<ConnectionType, ConnectionTypeDetail>> | undefined;
}

/**
 * @public
 */
export interface CancelConnectionInvitationRequest {
  /**
   * <p>The catalog identifier where the connection invitation exists.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of the connection invitation to cancel.</p>
   * @public
   */
  Identifier: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface CancelConnectionInvitationResponse {
  /**
   * <p>The catalog identifier where the connection invitation was canceled.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of the canceled connection invitation.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the canceled connection invitation.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The identifier of the connection associated with the canceled invitation.</p>
   * @public
   */
  ConnectionId?: string | undefined;

  /**
   * <p>The type of connection that was being invited for.</p>
   * @public
   */
  ConnectionType: ConnectionType | undefined;

  /**
   * <p>The timestamp when the connection invitation was originally created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The timestamp when the connection invitation was last updated (canceled).</p>
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * <p>The timestamp when the connection invitation would have expired if not canceled.</p>
   * @public
   */
  ExpiresAt?: Date | undefined;

  /**
   * <p>The identifier of the other participant who was invited to connect.</p>
   * @public
   */
  OtherParticipantIdentifier: string | undefined;

  /**
   * <p>The type of participant (inviter or invitee) in the connection invitation.</p>
   * @public
   */
  ParticipantType: ParticipantType | undefined;

  /**
   * <p>The current status of the connection invitation (canceled).</p>
   * @public
   */
  Status: InvitationStatus | undefined;

  /**
   * <p>The message that was included with the original connection invitation.</p>
   * @public
   */
  InvitationMessage: string | undefined;

  /**
   * <p>The email address of the person who sent the connection invitation.</p>
   * @public
   */
  InviterEmail: string | undefined;

  /**
   * <p>The name of the person who sent the connection invitation.</p>
   * @public
   */
  InviterName: string | undefined;
}

/**
 * @public
 */
export interface CancelProfileUpdateTaskRequest {
  /**
   * <p>The catalog identifier for the partner account.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of the partner account.</p>
   * @public
   */
  Identifier: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The unique identifier of the profile update task to cancel.</p>
   * @public
   */
  TaskId: string | undefined;
}

/**
 * <p>Contains detailed information about an error that occurred during an operation.</p>
 * @public
 */
export interface ErrorDetail {
  /**
   * <p>The locale or language code for the error message.</p>
   * @public
   */
  Locale: string | undefined;

  /**
   * <p>A human-readable description of the error.</p>
   * @public
   */
  Message: string | undefined;

  /**
   * <p>A machine-readable code or reason for the error.</p>
   * @public
   */
  Reason: ProfileValidationErrorReason | undefined;
}

/**
 * <p>Contains the partner's headquarters location using International Organization for Standardization (ISO) 3166 country and subdivision codes.</p>
 * @public
 */
export interface Headquarters {
  /**
   * <p>The ISO 3166-1 alpha-2 country code of the partner's headquarters. For example, <code>US</code>, <code>BR</code>, or <code>DE</code>.</p>
   * @public
   */
  CountryCode: string | undefined;

  /**
   * <p>The subdivision portion of the ISO 3166-2 code for the partner's headquarters (for example, <code>SP</code> from <code>BR-SP</code>, <code>NSW</code> from <code>AU-NSW</code>, or <code>13</code> from <code>JP-13</code>).</p>
   * @public
   */
  SubdivisionCode: string | undefined;
}

/**
 * <p>Contains localized content for a partner profile in a specific language or locale.</p>
 * @public
 */
export interface LocalizedContent {
  /**
   * <p>The localized display name for the partner.</p>
   * @public
   */
  DisplayName: string | undefined;

  /**
   * <p>The localized description of the partner's business and services.</p>
   * @public
   */
  Description: string | undefined;

  /**
   * <p>The localized website URL for the partner.</p>
   * @public
   */
  WebsiteUrl: string | undefined;

  /**
   * <p>The URL to the partner's logo image for this locale.</p>
   * @public
   */
  LogoUrl: string | undefined;

  /**
   * <p>The locale or language code for the localized content.</p>
   * @public
   */
  Locale: string | undefined;
}

/**
 * <p>Contains detailed information about a profile update task including the changes to be made.</p>
 * @public
 */
export interface TaskDetails {
  /**
   * <p>The updated display name for the partner profile.</p>
   * @public
   */
  DisplayName: string | undefined;

  /**
   * <p>The updated description for the partner profile.</p>
   * @public
   */
  Description: string | undefined;

  /**
   * <p>The updated website URL for the partner profile.</p>
   * @public
   */
  WebsiteUrl: string | undefined;

  /**
   * <p>The updated logo URL for the partner profile.</p>
   * @public
   */
  LogoUrl: string | undefined;

  /**
   * <p>The updated primary solution type for the partner profile.</p>
   * @public
   */
  PrimarySolutionType: PrimarySolutionType | undefined;

  /**
   * <p>The updated industry segments for the partner profile.</p>
   * @public
   */
  IndustrySegments: IndustrySegment[] | undefined;

  /**
   * <p>The updated translation source locale for the partner profile.</p>
   * @public
   */
  TranslationSourceLocale: string | undefined;

  /**
   * <p>The updated localized content for the partner profile.</p>
   * @public
   */
  LocalizedContents?: LocalizedContent[] | undefined;

  /**
   * <p>The ISO 3166 country and subdivision codes for the partner's headquarters location. If you omit this field, the service retains the existing headquarters value.</p>
   * @public
   */
  Headquarters?: Headquarters | undefined;
}

/**
 * @public
 */
export interface CancelProfileUpdateTaskResponse {
  /**
   * <p>The catalog identifier for the partner account.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the canceled profile update task.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The unique identifier of the partner account.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The unique identifier of the canceled profile update task.</p>
   * @public
   */
  TaskId: string | undefined;

  /**
   * <p>The details of the profile update task that was canceled.</p>
   * @public
   */
  TaskDetails: TaskDetails | undefined;

  /**
   * <p>The timestamp when the profile update task was started.</p>
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * <p>The current status of the profile update task (canceled).</p>
   * @public
   */
  Status: ProfileTaskStatus | undefined;

  /**
   * <p>The timestamp when the profile update task was ended (canceled).</p>
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * <p>A list of error details if any errors occurred during the profile update task.</p>
   * @public
   */
  ErrorDetailList?: ErrorDetail[] | undefined;
}

/**
 * @public
 */
export interface CreateConnectionInvitationRequest {
  /**
   * <p>The catalog identifier where the connection invitation will be created.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The type of connection being requested (e.g., reseller, distributor, technology partner).</p>
   * @public
   */
  ConnectionType: ConnectionType | undefined;

  /**
   * <p>The email address of the person to send the connection invitation to.</p>
   * @public
   */
  Email: string | undefined;

  /**
   * <p>A custom message to include with the connection invitation.</p>
   * @public
   */
  Message: string | undefined;

  /**
   * <p>The name of the person sending the connection invitation.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The identifier of the organization or partner to invite for connection.</p>
   * @public
   */
  ReceiverIdentifier: string | undefined;
}

/**
 * @public
 */
export interface CreateConnectionInvitationResponse {
  /**
   * <p>The catalog identifier where the connection invitation was created.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of the created connection invitation.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the created connection invitation.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The identifier of the connection associated with this invitation.</p>
   * @public
   */
  ConnectionId?: string | undefined;

  /**
   * <p>The type of connection being requested in the invitation.</p>
   * @public
   */
  ConnectionType: ConnectionType | undefined;

  /**
   * <p>The timestamp when the connection invitation was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The timestamp when the connection invitation was last updated.</p>
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * <p>The timestamp when the connection invitation will expire if not responded to.</p>
   * @public
   */
  ExpiresAt?: Date | undefined;

  /**
   * <p>The identifier of the organization or partner being invited.</p>
   * @public
   */
  OtherParticipantIdentifier: string | undefined;

  /**
   * <p>The type of participant (inviter or invitee) in the connection invitation.</p>
   * @public
   */
  ParticipantType: ParticipantType | undefined;

  /**
   * <p>The current status of the connection invitation (pending, accepted, rejected, etc.).</p>
   * @public
   */
  Status: InvitationStatus | undefined;

  /**
   * <p>The custom message included with the connection invitation.</p>
   * @public
   */
  InvitationMessage: string | undefined;

  /**
   * <p>The email address of the person who sent the connection invitation.</p>
   * @public
   */
  InviterEmail: string | undefined;

  /**
   * <p>The name of the person who sent the connection invitation.</p>
   * @public
   */
  InviterName: string | undefined;
}

/**
 * @public
 */
export interface GetConnectionInvitationRequest {
  /**
   * <p>The catalog identifier where the connection invitation exists.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of the connection invitation to retrieve.</p>
   * @public
   */
  Identifier: string | undefined;
}

/**
 * @public
 */
export interface GetConnectionInvitationResponse {
  /**
   * <p>The catalog identifier where the connection invitation exists.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of the connection invitation.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the connection invitation.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The identifier of the connection associated with this invitation.</p>
   * @public
   */
  ConnectionId?: string | undefined;

  /**
   * <p>The type of connection being requested in the invitation.</p>
   * @public
   */
  ConnectionType: ConnectionType | undefined;

  /**
   * <p>The timestamp when the connection invitation was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The timestamp when the connection invitation was last updated.</p>
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * <p>The timestamp when the connection invitation will expire.</p>
   * @public
   */
  ExpiresAt?: Date | undefined;

  /**
   * <p>The identifier of the other participant in the connection invitation.</p>
   * @public
   */
  OtherParticipantIdentifier: string | undefined;

  /**
   * <p>The type of participant (inviter or invitee) in the connection invitation.</p>
   * @public
   */
  ParticipantType: ParticipantType | undefined;

  /**
   * <p>The current status of the connection invitation.</p>
   * @public
   */
  Status: InvitationStatus | undefined;

  /**
   * <p>The custom message included with the connection invitation.</p>
   * @public
   */
  InvitationMessage: string | undefined;

  /**
   * <p>The email address of the person who sent the connection invitation.</p>
   * @public
   */
  InviterEmail: string | undefined;

  /**
   * <p>The name of the person who sent the connection invitation.</p>
   * @public
   */
  InviterName: string | undefined;
}

/**
 * @public
 */
export interface ListConnectionInvitationsRequest {
  /**
   * <p>The catalog identifier for the partner account.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The token for retrieving the next page of results in paginated responses.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>Filter results by connection type (e.g., reseller, distributor, technology partner).</p>
   * @public
   */
  ConnectionType?: ConnectionType | undefined;

  /**
   * <p>The maximum number of connection invitations to return in a single response.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>Filter results by specific participant identifiers.</p>
   * @public
   */
  OtherParticipantIdentifiers?: string[] | undefined;

  /**
   * <p>Filter results by participant type (inviter or invitee).</p>
   * @public
   */
  ParticipantType?: ParticipantType | undefined;

  /**
   * <p>Filter results by invitation status (pending, accepted, rejected, canceled, expired).</p>
   * @public
   */
  Status?: InvitationStatus | undefined;
}

/**
 * <p>A summary view of a connection invitation containing key information without full details.</p>
 * @public
 */
export interface ConnectionInvitationSummary {
  /**
   * <p>The catalog identifier where the connection invitation exists.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of the connection invitation.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the connection invitation.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The identifier of the connection associated with this invitation.</p>
   * @public
   */
  ConnectionId?: string | undefined;

  /**
   * <p>The type of connection being requested in the invitation.</p>
   * @public
   */
  ConnectionType: ConnectionType | undefined;

  /**
   * <p>The timestamp when the connection invitation was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The timestamp when the connection invitation was last updated.</p>
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * <p>The timestamp when the connection invitation will expire.</p>
   * @public
   */
  ExpiresAt?: Date | undefined;

  /**
   * <p>The identifier of the other participant in the connection invitation.</p>
   * @public
   */
  OtherParticipantIdentifier: string | undefined;

  /**
   * <p>The type of participant (inviter or invitee) in the connection invitation.</p>
   * @public
   */
  ParticipantType: ParticipantType | undefined;

  /**
   * <p>The current status of the connection invitation.</p>
   * @public
   */
  Status: InvitationStatus | undefined;
}

/**
 * @public
 */
export interface ListConnectionInvitationsResponse {
  /**
   * <p>A list of connection invitation summaries matching the specified criteria.</p>
   * @public
   */
  ConnectionInvitationSummaries: ConnectionInvitationSummary[] | undefined;

  /**
   * <p>The token for retrieving the next page of results if more results are available.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface RejectConnectionInvitationRequest {
  /**
   * <p>The catalog identifier where the connection invitation exists.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of the connection invitation to reject.</p>
   * @public
   */
  Identifier: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The reason for rejecting the connection invitation.</p>
   * @public
   */
  Reason?: string | undefined;
}

/**
 * @public
 */
export interface RejectConnectionInvitationResponse {
  /**
   * <p>The catalog identifier where the connection invitation was rejected.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of the rejected connection invitation.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the rejected connection invitation.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The identifier of the connection associated with the rejected invitation.</p>
   * @public
   */
  ConnectionId?: string | undefined;

  /**
   * <p>The type of connection that was being invited for.</p>
   * @public
   */
  ConnectionType: ConnectionType | undefined;

  /**
   * <p>The timestamp when the connection invitation was originally created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The timestamp when the connection invitation was last updated (rejected).</p>
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * <p>The timestamp when the connection invitation would have expired.</p>
   * @public
   */
  ExpiresAt?: Date | undefined;

  /**
   * <p>The identifier of the other participant who sent the invitation.</p>
   * @public
   */
  OtherParticipantIdentifier: string | undefined;

  /**
   * <p>The type of participant (inviter or invitee) in the connection invitation.</p>
   * @public
   */
  ParticipantType: ParticipantType | undefined;

  /**
   * <p>The current status of the connection invitation (rejected).</p>
   * @public
   */
  Status: InvitationStatus | undefined;

  /**
   * <p>The message that was included with the original connection invitation.</p>
   * @public
   */
  InvitationMessage: string | undefined;

  /**
   * <p>The email address of the person who sent the connection invitation.</p>
   * @public
   */
  InviterEmail: string | undefined;

  /**
   * <p>The name of the person who sent the connection invitation.</p>
   * @public
   */
  InviterName: string | undefined;
}

/**
 * @public
 */
export interface GetConnectionPreferencesRequest {
  /**
   * <p>The catalog identifier for the partner account.</p>
   * @public
   */
  Catalog: string | undefined;
}

/**
 * @public
 */
export interface GetConnectionPreferencesResponse {
  /**
   * <p>The catalog identifier for the partner account.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the connection preferences.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The access type setting for connections (e.g., open, restricted, invitation-only).</p>
   * @public
   */
  AccessType: AccessType | undefined;

  /**
   * <p>A list of participant IDs that are excluded from connection requests or interactions.</p>
   * @public
   */
  ExcludedParticipantIds?: string[] | undefined;

  /**
   * <p>The timestamp when the connection preferences were last updated.</p>
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * <p>The revision number of the connection preferences for optimistic locking.</p>
   * @public
   */
  Revision: number | undefined;
}

/**
 * @public
 */
export interface UpdateConnectionPreferencesRequest {
  /**
   * <p>The catalog identifier for the partner account.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The revision number of the connection preferences for optimistic locking.</p>
   * @public
   */
  Revision: number | undefined;

  /**
   * <p>The access type setting for connections (e.g., open, restricted, invitation-only).</p>
   * @public
   */
  AccessType: AccessType | undefined;

  /**
   * <p>The updated list of participant identifiers to exclude from connections.</p>
   * @public
   */
  ExcludedParticipantIdentifiers?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateConnectionPreferencesResponse {
  /**
   * <p>The catalog identifier for the partner account.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the updated connection preferences.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The updated access type setting for connections.</p>
   * @public
   */
  AccessType: AccessType | undefined;

  /**
   * <p>A list of participant IDs that are excluded from connection requests or interactions.</p>
   * @public
   */
  ExcludedParticipantIds?: string[] | undefined;

  /**
   * <p>The timestamp when the connection preferences were last updated.</p>
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * <p>The updated revision number of the connection preferences.</p>
   * @public
   */
  Revision: number | undefined;
}

/**
 * @public
 */
export interface GetConnectionRequest {
  /**
   * <p>The catalog identifier where the connection exists.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of the connection to retrieve.</p>
   * @public
   */
  Identifier: string | undefined;
}

/**
 * @public
 */
export interface GetConnectionResponse {
  /**
   * <p>The catalog identifier where the connection exists.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of the connection.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the connection.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The AWS account ID of the other participant in the connection.</p>
   * @public
   */
  OtherParticipantAccountId: string | undefined;

  /**
   * <p>The timestamp when the connection was last updated.</p>
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * <p>The list of connection types active between the partners.</p>
   * @public
   */
  ConnectionTypes: Partial<Record<ConnectionType, ConnectionTypeDetail>> | undefined;
}

/**
 * @public
 */
export interface ListConnectionsRequest {
  /**
   * <p>The catalog identifier for the partner account.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The token for retrieving the next page of results in paginated responses.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>Filter results by connection type (e.g., reseller, distributor, technology partner).</p>
   * @public
   */
  ConnectionType?: string | undefined;

  /**
   * <p>The maximum number of connections to return in a single response.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>Filter results by specific participant identifiers.</p>
   * @public
   */
  OtherParticipantIdentifiers?: string[] | undefined;
}

/**
 * <p>Summary information about a specific connection type between partners.</p>
 * @public
 */
export interface ConnectionTypeSummary {
  /**
   * <p>The current status of this connection type (active, canceled, etc.).</p>
   * @public
   */
  Status: ConnectionTypeStatus | undefined;

  /**
   * <p>Information about the other participant in this connection type.</p>
   * @public
   */
  OtherParticipant: Participant | undefined;
}

/**
 * <p>A summary view of an active connection between partners containing key information.</p>
 * @public
 */
export interface ConnectionSummary {
  /**
   * <p>The catalog identifier where the connection exists.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of the connection.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the connection.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The AWS account ID of the other participant in the connection.</p>
   * @public
   */
  OtherParticipantAccountId: string | undefined;

  /**
   * <p>The timestamp when the connection was last updated.</p>
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * <p>A map of connection types and their summary information for this connection.</p>
   * @public
   */
  ConnectionTypes: Partial<Record<ConnectionType, ConnectionTypeSummary>> | undefined;
}

/**
 * @public
 */
export interface ListConnectionsResponse {
  /**
   * <p>A list of connection summaries matching the specified criteria.</p>
   * @public
   */
  ConnectionSummaries: ConnectionSummary[] | undefined;

  /**
   * <p>The token for retrieving the next page of results if more results are available.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface CreatePartnerRequest {
  /**
   * <p>The catalog identifier where the partner account will be created.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The legal name of the organization becoming a partner.</p>
   * @public
   */
  LegalName: string | undefined;

  /**
   * <p>The primary type of solution or service the partner provides (e.g., consulting, software, managed services).</p>
   * @public
   */
  PrimarySolutionType: PrimarySolutionType | undefined;

  /**
   * <p>The primary contact person for alliance and partnership matters.</p>
   * @public
   */
  AllianceLeadContact: AllianceLeadContact | undefined;

  /**
   * <p>The verification code sent to the alliance lead contact's email to confirm account creation.</p>
   * @public
   */
  EmailVerificationCode: string | undefined;

  /**
   * <p>A list of tags to associate with the partner account for organization and billing purposes.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * <p>Represents a verified domain associated with a partner account.</p>
 * @public
 */
export interface PartnerDomain {
  /**
   * <p>The domain name that has been verified for the partner account.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The timestamp when the domain was registered and verified for the partner account.</p>
   * @public
   */
  RegisteredAt: Date | undefined;
}

/**
 * <p>Contains comprehensive profile information for a partner including public-facing details.</p>
 * @public
 */
export interface PartnerProfile {
  /**
   * <p>The public display name for the partner organization.</p>
   * @public
   */
  DisplayName: string | undefined;

  /**
   * <p>A description of the partner's business, services, and capabilities.</p>
   * @public
   */
  Description: string | undefined;

  /**
   * <p>The partner's primary website URL.</p>
   * @public
   */
  WebsiteUrl: string | undefined;

  /**
   * <p>The URL to the partner's logo image.</p>
   * @public
   */
  LogoUrl: string | undefined;

  /**
   * <p>The primary type of solution or service the partner provides.</p>
   * @public
   */
  PrimarySolutionType: PrimarySolutionType | undefined;

  /**
   * <p>The industry segments or verticals that the partner serves.</p>
   * @public
   */
  IndustrySegments: IndustrySegment[] | undefined;

  /**
   * <p>The source locale used for automatic translation of profile content.</p>
   * @public
   */
  TranslationSourceLocale: string | undefined;

  /**
   * <p>A list of localized content versions for different languages and regions.</p>
   * @public
   */
  LocalizedContents?: LocalizedContent[] | undefined;

  /**
   * <p>The ISO 3166 country and subdivision codes for the partner's headquarters location. If no headquarters location is set, this field is not included in the response.</p>
   * @public
   */
  Headquarters?: Headquarters | undefined;

  /**
   * <p>The unique identifier of the partner profile.</p>
   * @public
   */
  ProfileId?: string | undefined;
}

/**
 * @public
 */
export interface CreatePartnerResponse {
  /**
   * <p>The catalog identifier where the partner account was created.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the created partner account.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The unique identifier of the created partner account.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The legal name of the partner organization.</p>
   * @public
   */
  LegalName: string | undefined;

  /**
   * <p>The timestamp when the partner account was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The partner profile information including display name, description, and other public details.</p>
   * @public
   */
  Profile: PartnerProfile | undefined;

  /**
   * <p>The list of verified email domains associated with AWS training and certification credentials for the partner organization.</p>
   * @public
   */
  AwsTrainingCertificationEmailDomains?: PartnerDomain[] | undefined;

  /**
   * <p>The alliance lead contact information for the partner account.</p>
   * @public
   */
  AllianceLeadContact: AllianceLeadContact | undefined;
}

/**
 * @public
 */
export interface DisassociateAwsTrainingCertificationEmailDomainRequest {
  /**
   * <p>The catalog identifier for the partner account.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of the partner account.</p>
   * @public
   */
  Identifier: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The domain name to disassociate from AWS training and certification.</p>
   * @public
   */
  DomainName: string | undefined;
}

/**
 * @public
 */
export interface DisassociateAwsTrainingCertificationEmailDomainResponse {}

/**
 * @public
 */
export interface GetAllianceLeadContactRequest {
  /**
   * <p>The catalog identifier for the partner account.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of the partner account.</p>
   * @public
   */
  Identifier: string | undefined;
}

/**
 * @public
 */
export interface GetAllianceLeadContactResponse {
  /**
   * <p>The catalog identifier for the partner account.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the partner account.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The unique identifier of the partner account.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The alliance lead contact information including name, email, and business title.</p>
   * @public
   */
  AllianceLeadContact: AllianceLeadContact | undefined;
}

/**
 * @public
 */
export interface GetBusinessPlanSettingsRequest {
  /**
   * <p>The catalog to get the settings for. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;
}

/**
 * @public
 */
export interface GetBusinessPlanSettingsResponse {
  /**
   * <p>Indicates whether you allow AWS to make changes to your business plans in the catalog. The value is <code>DISABLED</code> if you have never turned on AWS engagement in the catalog.</p>
   * @public
   */
  AllowAwsEngagement: AwsEngagement | undefined;

  /**
   * <p>The date and time when the setting last changed, in ISO 8601 format (UTC). The response doesn't include this field if you have never turned on AWS engagement in the catalog.</p>
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetPartnerRequest {
  /**
   * <p>The catalog identifier for the partner account.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of the partner account to retrieve.</p>
   * @public
   */
  Identifier: string | undefined;
}

/**
 * @public
 */
export interface GetPartnerResponse {
  /**
   * <p>The catalog identifier for the partner account.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the partner account.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The unique identifier of the partner account.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The legal name of the partner organization.</p>
   * @public
   */
  LegalName: string | undefined;

  /**
   * <p>The timestamp when the partner account was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The partner profile information including display name, description, and other public details.</p>
   * @public
   */
  Profile: PartnerProfile | undefined;

  /**
   * <p>The list of verified email domains associated with AWS training and certification credentials for the partner organization.</p>
   * @public
   */
  AwsTrainingCertificationEmailDomains?: PartnerDomain[] | undefined;
}

/**
 * @public
 */
export interface GetProfileUpdateTaskRequest {
  /**
   * <p>The catalog identifier for the partner account.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of the partner account.</p>
   * @public
   */
  Identifier: string | undefined;
}

/**
 * @public
 */
export interface GetProfileUpdateTaskResponse {
  /**
   * <p>The catalog identifier for the partner account.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the profile update task.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The unique identifier of the partner account.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The unique identifier of the profile update task.</p>
   * @public
   */
  TaskId: string | undefined;

  /**
   * <p>The details of the profile update task including what changes are being made.</p>
   * @public
   */
  TaskDetails: TaskDetails | undefined;

  /**
   * <p>The timestamp when the profile update task was started.</p>
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * <p>The current status of the profile update task (in progress, completed, failed, etc.).</p>
   * @public
   */
  Status: ProfileTaskStatus | undefined;

  /**
   * <p>The timestamp when the profile update task was completed or failed.</p>
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * <p>A list of error details if any errors occurred during the profile update task.</p>
   * @public
   */
  ErrorDetailList?: ErrorDetail[] | undefined;
}

/**
 * @public
 */
export interface GetProfileVisibilityRequest {
  /**
   * <p>The catalog identifier for the partner account.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of the partner account.</p>
   * @public
   */
  Identifier: string | undefined;
}

/**
 * @public
 */
export interface GetProfileVisibilityResponse {
  /**
   * <p>The catalog identifier for the partner account.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the partner account.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The unique identifier of the partner account.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The visibility setting for the partner profile (public, private, restricted, etc.).</p>
   * @public
   */
  Visibility: ProfileVisibility | undefined;

  /**
   * <p>The unique identifier of the partner profile.</p>
   * @public
   */
  ProfileId: string | undefined;
}

/**
 * @public
 */
export interface GetQualificationsAssociationDetailsRequest {
  /**
   * <p>The catalog in which to look up the qualifications association. Valid values: <code>AWS</code>, <code>Sandbox</code>.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>Your partner identifier. You can provide either a partner ID (for example, <code>partner-abc123</code>) or a partner ARN. You must own this identifier.</p>
   * @public
   */
  Identifier: string | undefined;
}

/**
 * @public
 */
export interface GetQualificationsAssociationDetailsResponse {
  /**
   * <p>The catalog identifier echoed from the request.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) that uniquely identifies your partner resource.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>Your unique partner identifier in the AWS Partner Network.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The current qualifications association status. Valid values: <code>ASSOCIATED</code> (the partner is associated with a primary), <code>NOT_ASSOCIATED</code> (the partner has no active association).</p>
   * @public
   */
  Status: QualificationsAssociationStatus | undefined;

  /**
   * <p>The primary partner's profile and account identifiers. This field is null when the status is <code>NOT_ASSOCIATED</code>.</p>
   * @public
   */
  PrimaryPartner?: QualificationsAssociationPartner | undefined;

  /**
   * <p>The list of all partner profile and account identifiers currently associated under the primary partner. This field is null when the status is <code>NOT_ASSOCIATED</code>.</p>
   * @public
   */
  AssociatedPartners?: QualificationsAssociationPartner[] | undefined;

  /**
   * <p>The timestamp when the qualifications association was last updated, in ISO 8601 format. This field is null when the status is <code>NOT_ASSOCIATED</code>.</p>
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetQualificationsAssociationTaskRequest {
  /**
   * <p>The catalog in which to look up the qualifications association task. Valid values: <code>AWS</code>, <code>Sandbox</code>.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>Your partner identifier. You can provide either a partner ID (for example, <code>partner-abc123</code>) or a partner ARN. You must own this identifier.</p>
   * @public
   */
  Identifier: string | undefined;
}

/**
 * @public
 */
export interface GetQualificationsAssociationTaskResponse {
  /**
   * <p>The catalog identifier echoed from the request.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) that uniquely identifies your partner resource.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>Your unique partner identifier in the AWS Partner Network.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The unique identifier of the qualifications association task, in the format <code>pqatask-[a-z2-7]\{13\}</code>.</p>
   * @public
   */
  TaskId: string | undefined;

  /**
   * <p>The current status of the qualifications association task. Valid values: <code>IN_PROGRESS</code>, <code>SUCCEEDED</code>.</p>
   * @public
   */
  Status: QualificationsAssociationTaskStatus | undefined;

  /**
   * <p>The primary partner's profile and account identifiers that the task is associating qualifications with.</p>
   * @public
   */
  PrimaryPartner: QualificationsAssociationPartner | undefined;

  /**
   * <p>The timestamp when the qualifications association task started, in ISO 8601 format.</p>
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * <p>The timestamp when the qualifications association task ended, in ISO 8601 format. This field is present only when the status is <code>SUCCEEDED</code>.</p>
   * @public
   */
  EndedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetQualificationsDisassociationTaskRequest {
  /**
   * <p>The catalog in which to look up the qualifications disassociation task. Valid values: <code>AWS</code>, <code>Sandbox</code>.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>Your partner identifier. You can provide either a partner ID (for example, <code>partner-abc123</code>) or a partner ARN. You must own this identifier.</p>
   * @public
   */
  Identifier: string | undefined;
}

/**
 * @public
 */
export interface GetQualificationsDisassociationTaskResponse {
  /**
   * <p>The catalog identifier echoed from the request.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) that uniquely identifies your partner resource.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>Your unique partner identifier in the AWS Partner Network.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The unique identifier of the qualifications disassociation task, in the format <code>pqdtask-[a-z2-7]\{13\}</code>.</p>
   * @public
   */
  TaskId: string | undefined;

  /**
   * <p>The current status of the qualifications disassociation task. Valid values: <code>IN_PROGRESS</code>, <code>SUCCEEDED</code>.</p>
   * @public
   */
  Status: QualificationsDisassociationTaskStatus | undefined;

  /**
   * <p>The primary partner's profile and account identifiers that the task is disassociating qualifications from.</p>
   * @public
   */
  AssociatedPartner: QualificationsAssociationPartner | undefined;

  /**
   * <p>The timestamp when the qualifications disassociation task started, in ISO 8601 format.</p>
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * <p>The timestamp when the qualifications disassociation task ended, in ISO 8601 format. This field is present only when the status is <code>SUCCEEDED</code>.</p>
   * @public
   */
  EndedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetVerificationRequest {
  /**
   * <p>The type of verification to retrieve information for. Valid values include business verification for company registration details and registrant verification for individual identity confirmation.</p>
   * @public
   */
  VerificationType: VerificationType | undefined;
}

/**
 * <p>Contains the response information from a registrant verification process, including any verification-specific data and next steps for the individual verification workflow.</p>
 * @public
 */
export interface RegistrantVerificationResponse {
  /**
   * <p>A secure URL where the registrant can complete additional verification steps, such as document upload or identity confirmation through a third-party verification service.</p>
   * @public
   */
  CompletionUrl: string | undefined;

  /**
   * <p>The timestamp when the completion URL expires and is no longer valid for accessing the verification workflow.</p>
   * @public
   */
  CompletionUrlExpiresAt: Date | undefined;
}

/**
 * <p>A union structure containing the response details specific to different types of verification processes, providing type-specific information and results.</p>
 * @public
 */
export type VerificationResponseDetails =
  | VerificationResponseDetails.BusinessVerificationResponseMember
  | VerificationResponseDetails.RegistrantVerificationResponseMember
  | VerificationResponseDetails.$UnknownMember;

/**
 * @public
 */
export namespace VerificationResponseDetails {
  /**
   * <p>The response details from a business verification process, including verification results and any additional business information discovered.</p>
   * @public
   */
  export interface BusinessVerificationResponseMember {
    BusinessVerificationResponse: BusinessVerificationResponse;
    RegistrantVerificationResponse?: never;
    $unknown?: never;
  }

  /**
   * <p>The response details from a registrant verification process, including verification results and any additional steps required for identity confirmation.</p>
   * @public
   */
  export interface RegistrantVerificationResponseMember {
    BusinessVerificationResponse?: never;
    RegistrantVerificationResponse: RegistrantVerificationResponse;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    BusinessVerificationResponse?: never;
    RegistrantVerificationResponse?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    BusinessVerificationResponse: (value: BusinessVerificationResponse) => T;
    RegistrantVerificationResponse: (value: RegistrantVerificationResponse) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface GetVerificationResponse {
  /**
   * <p>The type of verification that was requested and processed.</p>
   * @public
   */
  VerificationType: VerificationType | undefined;

  /**
   * <p>The current status of the verification process. Possible values include pending, in-progress, completed, failed, or expired.</p>
   * @public
   */
  VerificationStatus: VerificationStatus | undefined;

  /**
   * <p>Additional information explaining the current verification status, particularly useful when the status indicates a failure or requires additional action.</p>
   * @public
   */
  VerificationStatusReason?: string | undefined;

  /**
   * <p>Detailed response information specific to the type of verification performed, including any verification-specific data or results.</p>
   * @public
   */
  VerificationResponseDetails: VerificationResponseDetails | undefined;

  /**
   * <p>The timestamp when the verification process was initiated.</p>
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * <p>The timestamp when the verification process was completed. This field is null if the verification is still in progress.</p>
   * @public
   */
  CompletedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListPartnersRequest {
  /**
   * <p>The catalog identifier to list partners from.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The token for retrieving the next page of results in paginated responses.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>A summary view of a partner account containing basic information for listing purposes.</p>
 * @public
 */
export interface PartnerSummary {
  /**
   * <p>The catalog identifier for the partner account.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the partner account.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The unique identifier of the partner account.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The legal name of the partner organization.</p>
   * @public
   */
  LegalName: string | undefined;

  /**
   * <p>The timestamp when the partner account was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListPartnersResponse {
  /**
   * <p>A list of partner summaries including basic information about each partner account.</p>
   * @public
   */
  PartnerSummaryList: PartnerSummary[] | undefined;

  /**
   * <p>The token for retrieving the next page of results if more results are available.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource to list tags for.</p>
   * @public
   */
  ResourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource that the tags are associated with.</p>
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * <p>A list of tags associated with the specified resource.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface PutAllianceLeadContactRequest {
  /**
   * <p>The catalog identifier for the partner account.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of the partner account.</p>
   * @public
   */
  Identifier: string | undefined;

  /**
   * <p>The alliance lead contact information to set for the partner account.</p>
   * @public
   */
  AllianceLeadContact: AllianceLeadContact | undefined;

  /**
   * <p>The verification code sent to the alliance lead contact's email to confirm the update.</p>
   * @public
   */
  EmailVerificationCode?: string | undefined;
}

/**
 * @public
 */
export interface PutAllianceLeadContactResponse {
  /**
   * <p>The catalog identifier for the partner account.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the partner account.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The unique identifier of the partner account.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The updated alliance lead contact information.</p>
   * @public
   */
  AllianceLeadContact: AllianceLeadContact | undefined;
}

/**
 * @public
 */
export interface PutProfileVisibilityRequest {
  /**
   * <p>The catalog identifier for the partner account.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of the partner account.</p>
   * @public
   */
  Identifier: string | undefined;

  /**
   * <p>The visibility setting to apply to the partner profile.</p>
   * @public
   */
  Visibility: ProfileVisibility | undefined;
}

/**
 * @public
 */
export interface PutProfileVisibilityResponse {
  /**
   * <p>The catalog identifier for the partner account.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the partner account.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The unique identifier of the partner account.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The updated visibility setting for the partner profile.</p>
   * @public
   */
  Visibility: ProfileVisibility | undefined;

  /**
   * <p>The unique identifier of the partner profile.</p>
   * @public
   */
  ProfileId: string | undefined;
}

/**
 * @public
 */
export interface StartProfileUpdateTaskRequest {
  /**
   * <p>The catalog identifier for the partner account.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The unique identifier of the partner account.</p>
   * @public
   */
  Identifier: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The details of the profile updates to be performed.</p>
   * @public
   */
  TaskDetails: TaskDetails | undefined;
}

/**
 * @public
 */
export interface StartProfileUpdateTaskResponse {
  /**
   * <p>The catalog identifier for the partner account.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the started profile update task.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The unique identifier of the partner account.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The unique identifier of the started profile update task.</p>
   * @public
   */
  TaskId: string | undefined;

  /**
   * <p>The details of the profile update task that was started.</p>
   * @public
   */
  TaskDetails: TaskDetails | undefined;

  /**
   * <p>The timestamp when the profile update task was started.</p>
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * <p>The current status of the profile update task (in progress).</p>
   * @public
   */
  Status: ProfileTaskStatus | undefined;

  /**
   * <p>The timestamp when the profile update task ended (null for in-progress tasks).</p>
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * <p>A list of error details if any errors occurred during the profile update task.</p>
   * @public
   */
  ErrorDetailList?: ErrorDetail[] | undefined;
}

/**
 * @public
 */
export interface StartQualificationsAssociationTaskRequest {
  /**
   * <p>The catalog in which to perform the qualifications association. Valid values: <code>AWS</code>, <code>Sandbox</code>.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>Your partner identifier. You can provide either a partner ID (for example, <code>partner-abc123</code>) or a partner ARN. You must own this identifier.</p>
   * @public
   */
  Identifier: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The primary (acquiring) partner's profile and account identifier to associate qualifications with. You must provide at least one of <code>ProfileId</code> or <code>AccountId</code>. You cannot specify yourself as the primary partner.</p>
   * @public
   */
  PrimaryPartner: QualificationsAssociationPartner | undefined;
}

/**
 * @public
 */
export interface StartQualificationsAssociationTaskResponse {
  /**
   * <p>The catalog identifier echoed from the request.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) that uniquely identifies your partner resource.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>Your unique partner identifier in the AWS Partner Network.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The unique identifier of the started qualifications association task, in the format <code>pqatask-[a-z2-7]\{13\}</code>.</p>
   * @public
   */
  TaskId: string | undefined;

  /**
   * <p>The current status of the qualifications association task. The initial value is <code>IN_PROGRESS</code>.</p>
   * @public
   */
  Status: QualificationsAssociationTaskStatus | undefined;

  /**
   * <p>The resolved primary partner's profile and account identifiers, including both <code>ProfileId</code> and <code>AccountId</code>.</p>
   * @public
   */
  PrimaryPartner: QualificationsAssociationPartner | undefined;

  /**
   * <p>The timestamp when the qualifications association task started, in ISO 8601 format.</p>
   * @public
   */
  StartedAt: Date | undefined;
}

/**
 * @public
 */
export interface StartQualificationsDisassociationTaskRequest {
  /**
   * <p>The catalog in which to perform the qualifications disassociation. Valid values: <code>AWS</code>, <code>Sandbox</code>.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>Your partner identifier. You can provide either a partner ID (for example, <code>partner-abc123</code>) or a partner ARN. You must own this identifier.</p>
   * @public
   */
  Identifier: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The primary partner's profile and account identifier that you are currently associated with and will disassociate from. You must provide at least one of <code>ProfileId</code> or <code>AccountId</code>. The specified partner must match your current primary association.</p>
   * @public
   */
  AssociatedPartner: QualificationsAssociationPartner | undefined;
}

/**
 * @public
 */
export interface StartQualificationsDisassociationTaskResponse {
  /**
   * <p>The catalog identifier echoed from the request.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) that uniquely identifies your partner resource.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>Your unique partner identifier in the AWS Partner Network.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The unique identifier of the started qualifications disassociation task, in the format <code>pqdtask-[a-z2-7]\{13\}</code>.</p>
   * @public
   */
  TaskId: string | undefined;

  /**
   * <p>The current status of the qualifications disassociation task. The initial value is <code>IN_PROGRESS</code>.</p>
   * @public
   */
  Status: QualificationsDisassociationTaskStatus | undefined;

  /**
   * <p>The resolved primary partner's profile and account identifiers that the task is disassociating qualifications from.</p>
   * @public
   */
  AssociatedPartner: QualificationsAssociationPartner | undefined;

  /**
   * <p>The timestamp when the qualifications disassociation task started, in ISO 8601 format.</p>
   * @public
   */
  StartedAt: Date | undefined;
}

/**
 * @public
 */
export interface PutBusinessPlanSettingsRequest {
  /**
   * <p>The catalog to update the settings for. The setting applies only to this catalog. Use one of the following values:</p> <ul> <li> <p> <code>AWS</code> - For production.</p> </li> <li> <p> <code>Sandbox</code> - For testing.</p> </li> </ul>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>Specifies whether you allow AWS to make changes to your business plans in the catalog. If you don't provide a value, the current value doesn't change.</p>
   * @public
   */
  AllowAwsEngagement?: AwsEngagement | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a request with the same token and the same parameters, the operation doesn't make the change again and returns the result of the first request. If you use the same token with different parameters, the operation returns a <code>ConflictException</code>. If you use an AWS SDK and don't provide a token, the SDK generates one.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface PutBusinessPlanSettingsResponse {
  /**
   * <p>Indicates whether you allow AWS to make changes to your business plans in the catalog.</p>
   * @public
   */
  AllowAwsEngagement: AwsEngagement | undefined;

  /**
   * <p>The date and time when the setting last changed, in ISO 8601 format (UTC). If the request didn't change the setting, this is the time of the earlier change. The response doesn't include this field if the setting has never been set in the catalog.</p>
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface SendEmailVerificationCodeRequest {
  /**
   * <p>The catalog identifier for the partner account.</p>
   * @public
   */
  Catalog: string | undefined;

  /**
   * <p>The email address to send the verification code to.</p>
   * @public
   */
  Email: string | undefined;
}

/**
 * @public
 */
export interface SendEmailVerificationCodeResponse {}

/**
 * <p>Contains the personal information required for verifying an individual's identity as part of the partner registration process in AWS Partner Central.</p>
 * @public
 */
export interface RegistrantVerificationDetails {}

/**
 * <p>A union structure containing the specific details required for different types of verification processes supported by AWS Partner Central.</p>
 * @public
 */
export type VerificationDetails =
  | VerificationDetails.BusinessVerificationDetailsMember
  | VerificationDetails.RegistrantVerificationDetailsMember
  | VerificationDetails.$UnknownMember;

/**
 * @public
 */
export namespace VerificationDetails {
  /**
   * <p>The business verification details to be used when starting a business verification process.</p>
   * @public
   */
  export interface BusinessVerificationDetailsMember {
    BusinessVerificationDetails: BusinessVerificationDetails;
    RegistrantVerificationDetails?: never;
    $unknown?: never;
  }

  /**
   * <p>The registrant verification details to be used when starting an individual identity verification process.</p>
   * @public
   */
  export interface RegistrantVerificationDetailsMember {
    BusinessVerificationDetails?: never;
    RegistrantVerificationDetails: RegistrantVerificationDetails;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    BusinessVerificationDetails?: never;
    RegistrantVerificationDetails?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    BusinessVerificationDetails: (value: BusinessVerificationDetails) => T;
    RegistrantVerificationDetails: (value: RegistrantVerificationDetails) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface StartVerificationRequest {
  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This prevents duplicate verification processes from being started accidentally.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The specific details required for the verification process, including business information for business verification or personal information for registrant verification.</p>
   * @public
   */
  VerificationDetails?: VerificationDetails | undefined;
}

/**
 * @public
 */
export interface StartVerificationResponse {
  /**
   * <p>The type of verification that was started based on the provided verification details.</p>
   * @public
   */
  VerificationType: VerificationType | undefined;

  /**
   * <p>The initial status of the verification process after it has been started. Typically this will be pending or in-progress.</p>
   * @public
   */
  VerificationStatus: VerificationStatus | undefined;

  /**
   * <p>Additional information about the initial verification status, including any immediate feedback about the submitted verification details.</p>
   * @public
   */
  VerificationStatusReason?: string | undefined;

  /**
   * <p>Initial response details specific to the type of verification started, which may include next steps or additional requirements.</p>
   * @public
   */
  VerificationResponseDetails: VerificationResponseDetails | undefined;

  /**
   * <p>The timestamp when the verification process was successfully initiated.</p>
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * <p>The timestamp when the verification process was completed. This field is typically null for newly started verifications unless they complete immediately.</p>
   * @public
   */
  CompletedAt?: Date | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource to tag.</p>
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * <p>A list of tags to add or update for the specified resource.</p>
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
   * <p>The Amazon Resource Name (ARN) of the resource to remove tags from.</p>
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * <p>A list of tag keys to remove from the specified resource.</p>
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceResponse {}
