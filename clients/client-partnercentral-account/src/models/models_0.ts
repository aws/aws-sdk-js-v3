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
   * The catalog identifier where the connection invitation exists.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The unique identifier of the connection invitation to accept.
   *
   * @public
   */
  Identifier: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * Summary information about an AWS account.
 *
 * @public
 */
export interface AccountSummary {
  /**
   * The name associated with the AWS account.
   *
   * @public
   */
  Name: string | undefined;
}

/**
 * A summary view of a partner profile containing basic identifying information.
 *
 * @public
 */
export interface PartnerProfileSummary {
  /**
   * The unique identifier of the partner profile.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The display name of the partner.
   *
   * @public
   */
  Name: string | undefined;
}

/**
 * A summary view of a seller profile containing basic identifying information.
 *
 * @public
 */
export interface SellerProfileSummary {
  /**
   * The unique identifier of the seller profile.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The display name of the seller.
   *
   * @public
   */
  Name: string | undefined;
}

/**
 * Represents a participant in a partner connection, containing their profile and account information.
 *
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
   * The partner profile information for the participant.
   *
   * @public
   */
  export interface PartnerProfileMember {
    PartnerProfile: PartnerProfileSummary;
    SellerProfile?: never;
    Account?: never;
    $unknown?: never;
  }

  /**
   * The seller profile information for the participant.
   *
   * @public
   */
  export interface SellerProfileMember {
    PartnerProfile?: never;
    SellerProfile: SellerProfileSummary;
    Account?: never;
    $unknown?: never;
  }

  /**
   * The AWS account information for the participant.
   *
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
 * Detailed information about a specific connection type within a connection.
 *
 * @public
 */
export interface ConnectionTypeDetail {
  /**
   * The timestamp when this connection type was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The email address of the person who initiated this connection type.
   *
   * @public
   */
  InviterEmail: string | undefined;

  /**
   * The name of the person who initiated this connection type.
   *
   * @public
   */
  InviterName: string | undefined;

  /**
   * The current status of this connection type.
   *
   * @public
   */
  Status: ConnectionTypeStatus | undefined;

  /**
   * The timestamp when this connection type was cancelled, if applicable.
   *
   * @public
   */
  CanceledAt?: Date | undefined;

  /**
   * The AWS account ID of the participant who cancelled this connection type.
   *
   * @public
   */
  CanceledBy?: string | undefined;

  /**
   * Information about the other participant in this connection type.
   *
   * @public
   */
  OtherParticipant: Participant | undefined;
}

/**
 * Base structure containing common connection properties.
 *
 * @public
 */
export interface Connection {
  /**
   * The catalog identifier that the connection belongs to.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The unique identifier of the connection.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The AWS Resource Name (ARN) of the connection.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The AWS account ID of the other participant in the connection.
   *
   * @public
   */
  OtherParticipantAccountId: string | undefined;

  /**
   * The timestamp when the connection was last updated.
   *
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * The type of connection.
   *
   * @public
   */
  ConnectionTypes: Partial<Record<ConnectionType, ConnectionTypeDetail>> | undefined;
}

/**
 * @public
 */
export interface AcceptConnectionInvitationResponse {
  /**
   * The details of the accepted connection between the two partners.
   *
   * @public
   */
  Connection: Connection | undefined;
}

/**
 * Contains information about a business rule validation error that occurred during an operation.
 *
 * @public
 */
export interface BusinessValidationError {
  /**
   * A description of the business validation error.
   *
   * @public
   */
  Message: string | undefined;

  /**
   * A code identifying the specific business validation error.
   *
   * @public
   */
  Code: BusinessValidationCode | undefined;
}

/**
 * Contains information about a field-level validation error that occurred during an operation.
 *
 * @public
 */
export interface FieldValidationError {
  /**
   * The name of the field that failed validation.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * A description of the field validation error.
   *
   * @public
   */
  Message: string | undefined;

  /**
   * A code identifying the specific field validation error.
   *
   * @public
   */
  Code: FieldValidationCode | undefined;
}

/**
 * Contains information about a validation error, which can be either a field-level or business rule validation error.
 *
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
   * Details about a field-level validation error, if applicable.
   *
   * @public
   */
  export interface FieldValidationErrorMember {
    FieldValidationError: FieldValidationError;
    BusinessValidationError?: never;
    $unknown?: never;
  }

  /**
   * Details about a business rule validation error, if applicable.
   *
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
 * Contains contact information for the primary alliance lead responsible for partnership activities.
 *
 * @public
 */
export interface AllianceLeadContact {
  /**
   * The first name of the alliance lead contact person.
   *
   * @public
   */
  FirstName: string | undefined;

  /**
   * The last name of the alliance lead contact person.
   *
   * @public
   */
  LastName: string | undefined;

  /**
   * The email address of the alliance lead contact person.
   *
   * @public
   */
  Email: string | undefined;

  /**
   * The business title or role of the alliance lead contact person.
   *
   * @public
   */
  BusinessTitle: string | undefined;
}

/**
 * @public
 */
export interface AssociateAwsTrainingCertificationEmailDomainRequest {
  /**
   * The catalog identifier for the partner account.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The unique identifier of the partner account.
   *
   * @public
   */
  Identifier: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The email address used to verify domain ownership for AWS training and certification association.
   *
   * @public
   */
  Email: string | undefined;

  /**
   * The verification code sent to the email address to confirm domain ownership.
   *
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
   * The catalog of the business plan. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The business plan. Specify one of the following:
   *
   * - The plan ID, for example `bp-a1b2c3d4e5f6g`.
   * - The plan's Amazon Resource Name (ARN). Its catalog must match `Catalog`.
   *
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * The ID of the business plan item to link.
   *
   * @public
   */
  PlanItemId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the opportunity or campaign to link to the item. Its catalog must match `Catalog`.
   *
   * @public
   */
  AssociationResourceIdentifier: string | undefined;
}

/**
 * @public
 */
export interface AssociateBusinessPlanResponse {}

/**
 * Identifies a partner in a qualifications association group. Contains the partner's profile identifier and AWS account identifier. In
 * requests, provide at least one of `ProfileId` or `AccountId`. In responses, both fields are populated.
 *
 * @public
 */
export interface QualificationsAssociationPartner {
  /**
   * The unique identifier for the partner profile, in the format `pprofile-*`. Required in requests if `AccountId` is not provided.
   *
   * @public
   */
  ProfileId?: string | undefined;

  /**
   * The 12-digit AWS account ID linked to the partner profile. Required in requests if `ProfileId` is not provided.
   *
   * @public
   */
  AccountId?: string | undefined;
}

/**
 * Contains information about an association between a business plan item and an opportunity or a campaign.
 *
 * @public
 */
export interface AssociationSummary {
  /**
   * The catalog of the business plan: `AWS` for production or `Sandbox` for testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The ID of the business plan that contains the item.
   *
   * @public
   */
  PlanId: string | undefined;

  /**
   * The ID of the business plan item that the association links.
   *
   * @public
   */
  PlanItemId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the associated opportunity or campaign.
   *
   * @public
   */
  AssociationResourceArn: string | undefined;

  /**
   * The date and time of the first association between the item and the resource, in ISO 8601 format (UTC). Associating them again doesn't
   * change this value.
   *
   * @public
   */
  AssociatedAt: Date | undefined;
}

/**
 * Contains information about an attachment in a business plan.
 *
 * @public
 */
export interface AttachmentDetail {
  /**
   * The file name of the attachment, which identifies it in the plan.
   *
   * @public
   */
  FileName: string | undefined;

  /**
   * Indicates who added the attachment: you (`PARTNER`) or AWS (`AWS`).
   *
   * @public
   */
  Source: AttachmentSource | undefined;

  /**
   * The ID of the business plan item that the attachment relates to. The response doesn't include this field if the attachment relates to
   * the whole plan.
   *
   * @public
   */
  PlanItemId?: string | undefined;

  /**
   * The size of the file, in bytes.
   *
   * @public
   */
  SizeBytes?: number | undefined;

  /**
   * The media type of the file, detected when the file was scanned.
   *
   * @public
   */
  ContentType?: string | undefined;

  /**
   * The date and time when the attachment was added or last replaced, in ISO 8601 format (UTC).
   *
   * @public
   */
  CreatedAt: Date | undefined;
}

/**
 * Contains summary information about an attachment in a business plan. When you list attachments, each summary includes the ID, ARN, and
 * catalog of the business plan. When you delete an attachment, the summary omits them.
 *
 * @public
 */
export interface AttachmentSummary {
  /**
   * The ID of the business plan that contains the attachment.
   *
   * @public
   */
  PlanId?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the business plan that contains the attachment.
   *
   * @public
   */
  PlanArn?: string | undefined;

  /**
   * The catalog of the business plan: `AWS` for production or `Sandbox` for testing.
   *
   * @public
   */
  Catalog?: string | undefined;

  /**
   * The file name of the attachment, which identifies it in the plan.
   *
   * @public
   */
  FileName: string | undefined;

  /**
   * Indicates who added the attachment: you (`PARTNER`) or AWS (`AWS`).
   *
   * @public
   */
  Source: AttachmentSource | undefined;

  /**
   * The ID of the business plan item that the attachment relates to. The response doesn't include this field if the attachment relates to
   * the whole plan.
   *
   * @public
   */
  PlanItemId?: string | undefined;

  /**
   * The size of the file, in bytes.
   *
   * @public
   */
  SizeBytes?: number | undefined;

  /**
   * The media type of the file, detected when the file was scanned.
   *
   * @public
   */
  ContentType?: string | undefined;

  /**
   * The date and time when the attachment was added or last replaced, in ISO 8601 format (UTC).
   *
   * @public
   */
  CreatedAt: Date | undefined;
}

/**
 * @public
 */
export interface CancelBusinessPlanRequest {
  /**
   * The catalog of the business plan. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The business plan. Specify one of the following:
   *
   * - The plan ID, for example `bp-a1b2c3d4e5f6g`.
   * - The plan's Amazon Resource Name (ARN). Its catalog must match `Catalog`.
   *
   * @public
   */
  Identifier: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a
   * request with the same token and the same parameters, the operation doesn't make the change again and returns the result of the first
   * request. If you use the same token with different parameters, the operation returns a `ConflictException`. If you use an AWS SDK and
   * don't provide a token, the SDK generates one.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface CancelBusinessPlanResponse {
  /**
   * The ID of the business plan.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the business plan.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The catalog of the business plan: `AWS` for production or `Sandbox` for testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The name of the business plan.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The end date of the business plan. Its UTC calendar year is the plan year.
   *
   * @public
   */
  EndedAt: Date | undefined;

  /**
   * The location that the business plan covers. Locations have four levels: `GLOBAL`, a geographic region such as `NORTH_AMERICA`, a
   * sub-region such as `CANADA_SUB_REGION`, and a country, as an ISO 3166-1 alpha-2 code such as `CA`. Each level contains the levels below
   * it.
   *
   * @public
   */
  Location: BusinessPlanLocation | undefined;

  /**
   * The narrative of the business plan, as Markdown text.
   *
   * @public
   */
  AnalysisDocument: string | undefined;

  /**
   * The status of the business plan. A plan has one of the following statuses:
   *
   * - `DRAFT` - A new plan, or a plan that AWS asked you to change.
   * - `IN_REVIEW` - You submitted the plan, and AWS is reviewing it.
   * - `ACTIVE` - AWS approved the plan.
   * - `CANCELED` - You or AWS canceled the plan. This status is final.
   * - `COMPLETED` - The plan's end date passed while the plan was `ACTIVE`. This status is final.
   *
   * @public
   */
  Status: BusinessPlanStatus | undefined;

  /**
   * The date and time when the business plan was created, in ISO 8601 format (UTC).
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time when the business plan was last updated, in ISO 8601 format (UTC).
   *
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface CancelBusinessPlanSubmissionTaskRequest {
  /**
   * The catalog of the business plan. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The business plan. Specify one of the following:
   *
   * - The plan ID, for example `bp-a1b2c3d4e5f6g`.
   * - The plan's Amazon Resource Name (ARN). Its catalog must match `Catalog`.
   *
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a
   * request with the same token and the same parameters, the operation doesn't make the change again and returns the result of the first
   * request. If you use the same token with different parameters, the operation returns a `ConflictException`. If you use an AWS SDK and
   * don't provide a token, the SDK generates one.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The ID of the submission task to cancel. It must be the plan's most recent submission task, and its status must be `IN_PROGRESS`.
   *
   * @public
   */
  TaskId: string | undefined;
}

/**
 * Contains information about why a task failed.
 *
 * @public
 */
export interface BusinessPlanErrorDetail {
  /**
   * The reason code for the failure.
   *
   * @public
   */
  Reason: BusinessValidationCode | undefined;

  /**
   * The name of the request field that caused the failure, such as `FileUrl`. The response doesn't include this field if the failure isn't
   * about one field.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * A description of the failure.
   *
   * @public
   */
  Message: string | undefined;
}

/**
 * @public
 */
export interface CancelBusinessPlanSubmissionTaskResponse {
  /**
   * The ID of the business plan that the task submitted. The task's own ID is `TaskId`.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the business plan. Tasks don't have ARNs.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The catalog of the business plan: `AWS` for production or `Sandbox` for testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The ID of the submission task.
   *
   * @public
   */
  TaskId: string | undefined;

  /**
   * The status of the submission task, which is separate from the plan's status. A submission task has one of the following statuses:
   *
   * - `IN_PROGRESS` - AWS is reviewing the plan.
   * - `SUCCEEDED` - AWS approved the plan, and the plan is `ACTIVE`.
   * - `FAILED` - AWS asked for changes, or AWS Partner Central couldn't process the submission. The plan is back in `DRAFT` status.
   * - `CANCELED` - `CancelBusinessPlanSubmissionTask` or `CancelBusinessPlan` canceled the submission.
   *
   * @public
   */
  Status: BusinessPlanSubmissionTaskStatus | undefined;

  /**
   * The date and time when the plan was submitted, in ISO 8601 format (UTC).
   *
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * The date and time when the task finished, in ISO 8601 format (UTC). The response doesn't include this field while the task is
   * `IN_PROGRESS`.
   *
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * The reason that the task failed. The response includes this field only when `Status` is `FAILED`. If the reason is `REWORK_NEEDED`, AWS
   * asked for changes: update the plan and submit it again. If the reason is `INTERNAL_PROCESSING_ERROR`, AWS Partner Central couldn't
   * process the submission: submit the plan again.
   *
   * @public
   */
  ErrorDetailList?: BusinessPlanErrorDetail[] | undefined;
}

/**
 * A key-value pair used to associate metadata with AWS Partner Central Account resources.
 *
 * @public
 */
export interface Tag {
  /**
   * The key name of the tag. Tag keys are case-sensitive.
   *
   * @public
   */
  Key: string | undefined;

  /**
   * The value associated with the tag key. Tag values are case-sensitive.
   *
   * @public
   */
  Value: string | undefined;
}

/**
 * @public
 */
export interface CreateBusinessPlanRequest {
  /**
   * The catalog to create the business plan in. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a
   * request with the same token and the same parameters, the operation doesn't make the change again and returns the result of the first
   * request. If you use the same token with different parameters, the operation returns a `ConflictException`. If you use an AWS SDK and
   * don't provide a token, the SDK generates one.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The name of the business plan. It must be unique among your business plans in the catalog, including canceled and completed plans.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The end date of the business plan. You must provide this value. Its UTC calendar year is the plan year, which must be the current year
   * or the next year.
   *
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * The location that the business plan covers. Locations have four levels: `GLOBAL`, a geographic region such as `NORTH_AMERICA`, a
   * sub-region such as `CANADA_SUB_REGION`, and a country, as an ISO 3166-1 alpha-2 code such as `CA`. Each level contains the levels below
   * it.
   *
   * @public
   */
  Location: BusinessPlanLocation | undefined;

  /**
   * The narrative of the business plan, as Markdown text. If you don't provide it, the plan starts with a narrative template.
   *
   * @public
   */
  AnalysisDocument?: string | undefined;

  /**
   * The tags to add to the business plan. Business plan responses don't include tags. To get a plan's tags, call `ListTagsForResource`.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateBusinessPlanResponse {
  /**
   * The ID of the business plan.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the business plan.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The catalog of the business plan: `AWS` for production or `Sandbox` for testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The name of the business plan.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The end date of the business plan. Its UTC calendar year is the plan year.
   *
   * @public
   */
  EndedAt: Date | undefined;

  /**
   * The location that the business plan covers. Locations have four levels: `GLOBAL`, a geographic region such as `NORTH_AMERICA`, a
   * sub-region such as `CANADA_SUB_REGION`, and a country, as an ISO 3166-1 alpha-2 code such as `CA`. Each level contains the levels below
   * it.
   *
   * @public
   */
  Location: BusinessPlanLocation | undefined;

  /**
   * The narrative of the business plan, as Markdown text.
   *
   * @public
   */
  AnalysisDocument: string | undefined;

  /**
   * The status of the business plan. A plan has one of the following statuses:
   *
   * - `DRAFT` - A new plan, or a plan that AWS asked you to change.
   * - `IN_REVIEW` - You submitted the plan, and AWS is reviewing it.
   * - `ACTIVE` - AWS approved the plan.
   * - `CANCELED` - You or AWS canceled the plan. This status is final.
   * - `COMPLETED` - The plan's end date passed while the plan was `ACTIVE`. This status is final.
   *
   * @public
   */
  Status: BusinessPlanStatus | undefined;

  /**
   * The date and time when the business plan was created, in ISO 8601 format (UTC).
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time when the business plan was last updated, in ISO 8601 format (UTC).
   *
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface CreateBusinessPlanItemRequest {
  /**
   * The catalog of the business plan. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The business plan. Specify one of the following:
   *
   * - The plan ID, for example `bp-a1b2c3d4e5f6g`.
   * - The plan's Amazon Resource Name (ARN). Its catalog must match `Catalog`.
   *
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * The type of the item. You can create items of the following types:
   *
   * - `GOAL` - A revenue objective for the plan year, with a target.
   * - `KPI` - A key performance indicator (KPI) that measures one of the predefined business plan metrics.
   * - `INITIATIVE` - A program that you run during the plan year.
   * - `ACTIVITY` - A task in an initiative.
   *
   * You can't create `PARTNERSHIP_GOAL` or `STRATEGIC_GOAL` items.
   *
   * @public
   */
  Type: BusinessPlanItemType | undefined;

  /**
   * The name that you give the item. Required when you create or update an item of any type. When you update an item, the name that you
   * provide replaces the current name.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The progress status of the item. If you don't provide a status when you create an item, the status is `NOT_STARTED`. You can use the
   * following statuses:
   *
   * - `NOT_STARTED` - Work on the item hasn't started.
   * - `ON_TRACK` - The item is on track.
   * - `AT_RISK` - The item is at risk.
   * - `DROPPED` - You stopped working on the item. You can change the status again later.
   * - `COMPLETED` - The item is complete.
   * - `MISSED` - The item didn't meet its target. Applies only to `GOAL`, `KPI`, `PARTNERSHIP_GOAL`, and `STRATEGIC_GOAL` items.
   * - `NOT_COMPLETE` - The item wasn't completed. Applies only to `INITIATIVE` and `ACTIVITY` items.
   *
   * @public
   */
  Status?: BusinessPlanItemStatus | undefined;

  /**
   * The person in your organization who owns the item. If you don't provide an owner when you create an item, the item has no owner. When
   * you update an item, the owner doesn't change if you don't provide one.
   *
   * @public
   */
  Owner?: string | undefined;

  /**
   * The location of the item. Locations have four levels: `GLOBAL`, a geographic region such as `NORTH_AMERICA`, a sub-region such as
   * `CANADA_SUB_REGION`, and a country, as an ISO 3166-1 alpha-2 code such as `CA`. Each level contains the levels below it. The item's
   * location must be the same as, or within, the location of the plan and of the item's parent initiative. For example, in a plan whose
   * location is `NORTH_AMERICA`, an item can use `NORTH_AMERICA`, `CANADA_SUB_REGION`, or `CA`, but not `GLOBAL` or `EUROPE_NORTH`. If you
   * don't provide a location when you create an item, the item has the plan's location.
   *
   * @public
   */
  Location?: BusinessPlanLocation | undefined;

  /**
   * The stage that the item belongs to: `BUILD`, `MARKET`, `SELL`, or `ONBOARD`. If an activity's stage is `MARKET`, its `Detail` must
   * follow the `MARKETING_ACTIVITY` entry of the plan's item schema.
   *
   * @public
   */
  Stage?: BusinessPlanItemStage | undefined;

  /**
   * The date and time when the item is due, in ISO 8601 format (UTC). Applies only to initiatives and activities. After you set a due date,
   * you can change it but not remove it.
   *
   * @public
   */
  DueAt?: Date | undefined;

  /**
   * The ID of the initiative that contains the activity. The initiative must be in the same plan. Required for activities and not allowed
   * for other item types.
   *
   * @public
   */
  ParentItemId?: string | undefined;

  /**
   * The IDs of the goals and key performance indicators (KPIs) in the same plan that the item contributes to. Applies only to initiatives
   * and activities. You can list up to 10 goals and 10 KPIs.
   *
   * When you update an item, the list that you provide replaces the current list, and an empty list removes all contribution links. If you
   * send two updates to the same item at the same time, the update that AWS Partner Central processes last takes effect.
   *
   * @public
   */
  ContributesToItemIds?: string[] | undefined;

  /**
   * Keywords for the item, up to 20. When you update an item, the list that you provide replaces the current list, and an empty list
   * removes all keywords.
   *
   * @public
   */
  Keywords?: string[] | undefined;

  /**
   * The content of the item, as a JSON document that follows the plan's item schema. Its structure depends on the item's `Type` and, for an
   * activity, its `Stage`. To get the schema, call `GetBusinessPlanItemSchema`.
   *
   * @public
   */
  Detail: __DocumentType | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a
   * request with the same token and the same parameters, the operation doesn't make the change again and returns the result of the first
   * request. If you use the same token with different parameters, the operation returns a `ConflictException`. If you use an AWS SDK and
   * don't provide a token, the SDK generates one.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateBusinessPlanItemResponse {
  /**
   * The ID of the business plan that contains the item.
   *
   * @public
   */
  PlanId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the business plan that contains the item. Items don't have ARNs.
   *
   * @public
   */
  PlanArn: string | undefined;

  /**
   * The ID of the item.
   *
   * @public
   */
  PlanItemId: string | undefined;

  /**
   * The catalog of the business plan: `AWS` for production or `Sandbox` for testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The type of the item. An item has one of the following types:
   *
   * - `GOAL` - A revenue objective for the plan year, with a target.
   * - `KPI` - A key performance indicator (KPI) that measures one of the predefined business plan metrics.
   * - `INITIATIVE` - A program that you run during the plan year.
   * - `ACTIVITY` - A task in an initiative.
   * - `PARTNERSHIP_GOAL` - A partnership goal from a business plan that AWS migrated to AWS Partner Central. You can't create items of this
   *   type.
   * - `STRATEGIC_GOAL` - A strategic goal from a business plan that AWS migrated to AWS Partner Central. You can't create items of this
   *   type.
   *
   * @public
   */
  Type: BusinessPlanItemType | undefined;

  /**
   * The name that you give a business plan item.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The person in your organization who owns the item. The response doesn't include this field if the item has no owner.
   *
   * @public
   */
  Owner?: string | undefined;

  /**
   * The progress status of the item. An item has one of the following statuses:
   *
   * - `NOT_STARTED` - Work on the item hasn't started.
   * - `ON_TRACK` - The item is on track.
   * - `AT_RISK` - The item is at risk.
   * - `DROPPED` - You stopped working on the item. You can change the status again later.
   * - `COMPLETED` - The item is complete.
   * - `MISSED` - The item didn't meet its target. Applies only to `GOAL`, `KPI`, `PARTNERSHIP_GOAL`, and `STRATEGIC_GOAL` items.
   * - `NOT_COMPLETE` - The item wasn't completed. Applies only to `INITIATIVE` and `ACTIVITY` items.
   *
   * You set `Status`. For goals and key performance indicators (KPIs), AWS Partner Central also reports whether the item met its target in
   * `CompletionStatus`.
   *
   * @public
   */
  Status: BusinessPlanItemStatus | undefined;

  /**
   * Indicates whether a goal or key performance indicator (KPI) met its target: `COMPLETED` or `DID_NOT_MEET`. AWS Partner Central sets
   * this value from the item's results, and you can't change it. The response doesn't include this field for other item types, or until the
   * outcome is known.
   *
   * @public
   */
  CompletionStatus?: CompletionStatus | undefined;

  /**
   * The stage that the item belongs to: `BUILD`, `MARKET`, `SELL`, or `ONBOARD`.
   *
   * @public
   */
  Stage?: BusinessPlanItemStage | undefined;

  /**
   * The date and time when the initiative or activity is due, in ISO 8601 format (UTC). The response doesn't include this field for other
   * item types, or if no due date is set.
   *
   * @public
   */
  DueAt?: Date | undefined;

  /**
   * The location of the item. If the response doesn't include this field, the item has the plan's location.
   *
   * @public
   */
  Location?: BusinessPlanLocation | undefined;

  /**
   * For an activity, the ID of the initiative that contains it. The response doesn't include this field for other item types.
   *
   * @public
   */
  ParentItemId?: string | undefined;

  /**
   * For an initiative or activity, the IDs of the goals and key performance indicators (KPIs) that it contributes to. The response doesn't
   * include this field for other item types, or if the item has no contribution links.
   *
   * To get the types and names of these items, call `ListBusinessPlanItems` with `ContributionByItemId` set to this item's ID.
   *
   * @public
   */
  ContributesToItemIds?: string[] | undefined;

  /**
   * The keywords of the item.
   *
   * @public
   */
  Keywords?: string[] | undefined;

  /**
   * The content of the item, as a JSON document that follows the plan's item schema. Its structure depends on the item's `Type` and, for an
   * activity, its `Stage`.
   *
   * @public
   */
  Detail: __DocumentType | undefined;

  /**
   * The date and time when the item was created, in ISO 8601 format (UTC).
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time when the item was last updated, in ISO 8601 format (UTC).
   *
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface DeleteBusinessPlanAttachmentRequest {
  /**
   * The catalog of the business plan. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The business plan. Specify one of the following:
   *
   * - The plan ID, for example `bp-a1b2c3d4e5f6g`.
   * - The plan's Amazon Resource Name (ARN). Its catalog must match `Catalog`.
   *
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * The file name of the attachment to delete. To find it, call `ListBusinessPlanAttachments` or `GetBusinessPlanAttachmentImportTask`.
   *
   * @public
   */
  FileName: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a
   * request with the same token and the same parameters, the operation doesn't make the change again and returns the result of the first
   * request. If you use the same token with different parameters, the operation returns a `ConflictException`. If you use an AWS SDK and
   * don't provide a token, the SDK generates one.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface DeleteBusinessPlanAttachmentResponse {
  /**
   * The ID of the business plan.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the business plan.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The catalog of the business plan: `AWS` for production or `Sandbox` for testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The details of the deleted attachment.
   *
   * @public
   */
  Attachment: AttachmentSummary | undefined;
}

/**
 * @public
 */
export interface DeleteBusinessPlanItemRequest {
  /**
   * The catalog of the business plan. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The business plan. Specify one of the following:
   *
   * - The plan ID, for example `bp-a1b2c3d4e5f6g`.
   * - The plan's Amazon Resource Name (ARN). Its catalog must match `Catalog`.
   *
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * The ID of the item to delete.
   *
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
   * The catalog of the business plan. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The business plan. Specify one of the following:
   *
   * - The plan ID, for example `bp-a1b2c3d4e5f6g`.
   * - The plan's Amazon Resource Name (ARN). Its catalog must match `Catalog`.
   *
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * The ID of the business plan item to unlink.
   *
   * @public
   */
  PlanItemId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the opportunity or campaign to unlink from the item.
   *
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
   * The catalog of the business plan. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The business plan. Specify one of the following:
   *
   * - The plan ID, for example `bp-a1b2c3d4e5f6g`.
   * - The plan's Amazon Resource Name (ARN). Its catalog must match `Catalog`.
   *
   * @public
   */
  Identifier: string | undefined;
}

/**
 * @public
 */
export interface GetBusinessPlanResponse {
  /**
   * The ID of the business plan.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the business plan.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The catalog of the business plan: `AWS` for production or `Sandbox` for testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The name of the business plan.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The end date of the business plan. Its UTC calendar year is the plan year.
   *
   * @public
   */
  EndedAt: Date | undefined;

  /**
   * The location that the business plan covers. Locations have four levels: `GLOBAL`, a geographic region such as `NORTH_AMERICA`, a
   * sub-region such as `CANADA_SUB_REGION`, and a country, as an ISO 3166-1 alpha-2 code such as `CA`. Each level contains the levels below
   * it.
   *
   * @public
   */
  Location: BusinessPlanLocation | undefined;

  /**
   * The narrative of the business plan, as Markdown text.
   *
   * @public
   */
  AnalysisDocument: string | undefined;

  /**
   * The status of the business plan. A plan has one of the following statuses:
   *
   * - `DRAFT` - A new plan, or a plan that AWS asked you to change.
   * - `IN_REVIEW` - You submitted the plan, and AWS is reviewing it.
   * - `ACTIVE` - AWS approved the plan.
   * - `CANCELED` - You or AWS canceled the plan. This status is final.
   * - `COMPLETED` - The plan's end date passed while the plan was `ACTIVE`. This status is final.
   *
   * @public
   */
  Status: BusinessPlanStatus | undefined;

  /**
   * The date and time when the business plan was created, in ISO 8601 format (UTC).
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time when the business plan was last updated, in ISO 8601 format (UTC).
   *
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface GetBusinessPlanAttachmentRequest {
  /**
   * The catalog of the business plan. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The business plan. Specify one of the following:
   *
   * - The plan ID, for example `bp-a1b2c3d4e5f6g`.
   * - The plan's Amazon Resource Name (ARN). Its catalog must match `Catalog`.
   *
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * The file name of the attachment. To find it, call `ListBusinessPlanAttachments` or `GetBusinessPlanAttachmentImportTask`.
   *
   * @public
   */
  FileName: string | undefined;
}

/**
 * @public
 */
export interface GetBusinessPlanAttachmentResponse {
  /**
   * The ID of the business plan.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the business plan.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The catalog of the business plan: `AWS` for production or `Sandbox` for testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The details of the attachment.
   *
   * @public
   */
  Attachment: AttachmentDetail | undefined;

  /**
   * A presigned URL that you can use to download the file. The URL expires after 15 minutes. To get a new URL, call
   * `GetBusinessPlanAttachment` again.
   *
   * @public
   */
  DownloadUrl: string | undefined;
}

/**
 * @public
 */
export interface GetBusinessPlanAttachmentImportTaskRequest {
  /**
   * The catalog of the business plan. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The business plan. Specify one of the following:
   *
   * - The plan ID, for example `bp-a1b2c3d4e5f6g`.
   * - The plan's Amazon Resource Name (ARN). Its catalog must match `Catalog`.
   *
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * The ID of the attachment import task. The task must belong to the plan in `PlanIdentifier`.
   *
   * @public
   */
  TaskId: string | undefined;
}

/**
 * @public
 */
export interface GetBusinessPlanAttachmentImportTaskResponse {
  /**
   * The ID of the business plan to attach the file to. The task's own ID is `TaskId`.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the business plan. Tasks don't have ARNs.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The catalog of the business plan: `AWS` for production or `Sandbox` for testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The ID of the attachment import task.
   *
   * @public
   */
  TaskId: string | undefined;

  /**
   * The status of the attachment import task. An import task has one of the following statuses:
   *
   * - `IN_PROGRESS` - The file isn't attached yet.
   * - `SUCCEEDED` - The file passed the malware and file type checks and is attached.
   * - `FAILED` - AWS Partner Central rejected the file, couldn't read it, or couldn't finish checking it in time. `ErrorDetailList` gives
   *   each reason. To try again, start a new attachment import task.
   * - `CANCELED` - Attachment import tasks don't use this status.
   *
   * @public
   */
  Status: BusinessPlanAttachmentImportTaskStatus | undefined;

  /**
   * The file name of the attachment, taken from the last segment of the `FileUrl` path.
   *
   * @public
   */
  FileName: string | undefined;

  /**
   * The ID of the business plan item that the attachment relates to. The response includes this field only if you provided one when you
   * started the task.
   *
   * @public
   */
  PlanItemId?: string | undefined;

  /**
   * The date and time when the task started, in ISO 8601 format (UTC).
   *
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * The date and time when the task finished, in ISO 8601 format (UTC). The response doesn't include this field while the task is
   * `IN_PROGRESS`.
   *
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * The reasons that the task failed. The response includes this field only when `Status` is `FAILED`.
   *
   * @public
   */
  ErrorDetailList?: BusinessPlanErrorDetail[] | undefined;
}

/**
 * @public
 */
export interface GetBusinessPlanItemRequest {
  /**
   * The catalog of the business plan. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The business plan. Specify one of the following:
   *
   * - The plan ID, for example `bp-a1b2c3d4e5f6g`.
   * - The plan's Amazon Resource Name (ARN). Its catalog must match `Catalog`.
   *
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * The ID of the item.
   *
   * @public
   */
  PlanItemId: string | undefined;
}

/**
 * @public
 */
export interface GetBusinessPlanItemResponse {
  /**
   * The ID of the business plan that contains the item.
   *
   * @public
   */
  PlanId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the business plan that contains the item. Items don't have ARNs.
   *
   * @public
   */
  PlanArn: string | undefined;

  /**
   * The ID of the item.
   *
   * @public
   */
  PlanItemId: string | undefined;

  /**
   * The catalog of the business plan: `AWS` for production or `Sandbox` for testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The type of the item. An item has one of the following types:
   *
   * - `GOAL` - A revenue objective for the plan year, with a target.
   * - `KPI` - A key performance indicator (KPI) that measures one of the predefined business plan metrics.
   * - `INITIATIVE` - A program that you run during the plan year.
   * - `ACTIVITY` - A task in an initiative.
   * - `PARTNERSHIP_GOAL` - A partnership goal from a business plan that AWS migrated to AWS Partner Central. You can't create items of this
   *   type.
   * - `STRATEGIC_GOAL` - A strategic goal from a business plan that AWS migrated to AWS Partner Central. You can't create items of this
   *   type.
   *
   * @public
   */
  Type: BusinessPlanItemType | undefined;

  /**
   * The name that you give a business plan item.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The person in your organization who owns the item. The response doesn't include this field if the item has no owner.
   *
   * @public
   */
  Owner?: string | undefined;

  /**
   * The progress status of the item. An item has one of the following statuses:
   *
   * - `NOT_STARTED` - Work on the item hasn't started.
   * - `ON_TRACK` - The item is on track.
   * - `AT_RISK` - The item is at risk.
   * - `DROPPED` - You stopped working on the item. You can change the status again later.
   * - `COMPLETED` - The item is complete.
   * - `MISSED` - The item didn't meet its target. Applies only to `GOAL`, `KPI`, `PARTNERSHIP_GOAL`, and `STRATEGIC_GOAL` items.
   * - `NOT_COMPLETE` - The item wasn't completed. Applies only to `INITIATIVE` and `ACTIVITY` items.
   *
   * You set `Status`. For goals and key performance indicators (KPIs), AWS Partner Central also reports whether the item met its target in
   * `CompletionStatus`.
   *
   * @public
   */
  Status: BusinessPlanItemStatus | undefined;

  /**
   * Indicates whether a goal or key performance indicator (KPI) met its target: `COMPLETED` or `DID_NOT_MEET`. AWS Partner Central sets
   * this value from the item's results, and you can't change it. The response doesn't include this field for other item types, or until the
   * outcome is known.
   *
   * @public
   */
  CompletionStatus?: CompletionStatus | undefined;

  /**
   * The stage that the item belongs to: `BUILD`, `MARKET`, `SELL`, or `ONBOARD`.
   *
   * @public
   */
  Stage?: BusinessPlanItemStage | undefined;

  /**
   * The date and time when the initiative or activity is due, in ISO 8601 format (UTC). The response doesn't include this field for other
   * item types, or if no due date is set.
   *
   * @public
   */
  DueAt?: Date | undefined;

  /**
   * The location of the item. If the response doesn't include this field, the item has the plan's location.
   *
   * @public
   */
  Location?: BusinessPlanLocation | undefined;

  /**
   * For an activity, the ID of the initiative that contains it. The response doesn't include this field for other item types.
   *
   * @public
   */
  ParentItemId?: string | undefined;

  /**
   * For an initiative or activity, the IDs of the goals and key performance indicators (KPIs) that it contributes to. The response doesn't
   * include this field for other item types, or if the item has no contribution links.
   *
   * To get the types and names of these items, call `ListBusinessPlanItems` with `ContributionByItemId` set to this item's ID.
   *
   * @public
   */
  ContributesToItemIds?: string[] | undefined;

  /**
   * The keywords of the item.
   *
   * @public
   */
  Keywords?: string[] | undefined;

  /**
   * The content of the item, as a JSON document that follows the plan's item schema. Its structure depends on the item's `Type` and, for an
   * activity, its `Stage`.
   *
   * @public
   */
  Detail: __DocumentType | undefined;

  /**
   * The date and time when the item was created, in ISO 8601 format (UTC).
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time when the item was last updated, in ISO 8601 format (UTC).
   *
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface GetBusinessPlanItemSchemaRequest {
  /**
   * The catalog of the business plan. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The business plan. Specify one of the following:
   *
   * - The plan ID, for example `bp-a1b2c3d4e5f6g`.
   * - The plan's Amazon Resource Name (ARN). Its catalog must match `Catalog`.
   *
   * @public
   */
  PlanIdentifier: string | undefined;
}

/**
 * @public
 */
export interface GetBusinessPlanItemSchemaResponse {
  /**
   * The ID of the business plan.
   *
   * @public
   */
  PlanId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the business plan.
   *
   * @public
   */
  PlanArn: string | undefined;

  /**
   * The catalog of the business plan: `AWS` for production or `Sandbox` for testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The JSON Schema (draft-07) document that describes the `Detail` of each item type in the plan.
   *
   * @public
   */
  Schema: __DocumentType | undefined;
}

/**
 * @public
 */
export interface GetBusinessPlanSubmissionTaskRequest {
  /**
   * The catalog of the business plan. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The business plan. Specify one of the following:
   *
   * - The plan ID, for example `bp-a1b2c3d4e5f6g`.
   * - The plan's Amazon Resource Name (ARN). Its catalog must match `Catalog`.
   *
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * The ID of the submission task. The task must belong to the plan in `PlanIdentifier`.
   *
   * @public
   */
  TaskId: string | undefined;
}

/**
 * @public
 */
export interface GetBusinessPlanSubmissionTaskResponse {
  /**
   * The ID of the business plan that the task submitted. The task's own ID is `TaskId`.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the business plan. Tasks don't have ARNs.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The catalog of the business plan: `AWS` for production or `Sandbox` for testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The ID of the submission task.
   *
   * @public
   */
  TaskId: string | undefined;

  /**
   * The status of the submission task, which is separate from the plan's status. A submission task has one of the following statuses:
   *
   * - `IN_PROGRESS` - AWS is reviewing the plan.
   * - `SUCCEEDED` - AWS approved the plan, and the plan is `ACTIVE`.
   * - `FAILED` - AWS asked for changes, or AWS Partner Central couldn't process the submission. The plan is back in `DRAFT` status.
   * - `CANCELED` - `CancelBusinessPlanSubmissionTask` or `CancelBusinessPlan` canceled the submission.
   *
   * @public
   */
  Status: BusinessPlanSubmissionTaskStatus | undefined;

  /**
   * The date and time when the plan was submitted, in ISO 8601 format (UTC).
   *
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * The date and time when the task finished, in ISO 8601 format (UTC). The response doesn't include this field while the task is
   * `IN_PROGRESS`.
   *
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * The reason that the task failed. The response includes this field only when `Status` is `FAILED`. If the reason is `REWORK_NEEDED`, AWS
   * asked for changes: update the plan and submit it again. If the reason is `INTERNAL_PROCESSING_ERROR`, AWS Partner Central couldn't
   * process the submission: submit the plan again.
   *
   * @public
   */
  ErrorDetailList?: BusinessPlanErrorDetail[] | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlanAssociationsRequest {
  /**
   * The catalog to list associations in. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The maximum number of results to return in one page. The default is 25.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next page of results, from a previous response.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The business plan, to list only that plan's associations. Specify one of the following:
   *
   * - The plan ID, for example `bp-a1b2c3d4e5f6g`.
   * - The plan's Amazon Resource Name (ARN). Its catalog must match `Catalog`.
   *
   * @public
   */
  PlanIdentifier?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of an opportunity or campaign, to list only its associations.
   *
   * @public
   */
  AssociationResourceIdentifier?: string | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlanAssociationsResponse {
  /**
   * The associations on this page. A page can be empty while more results remain.
   *
   * @public
   */
  Associations: AssociationSummary[] | undefined;

  /**
   * The token for the next page of results. A page can contain fewer results than `MaxResults`, or none, while more results remain. The
   * response doesn't include this field when there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlanAttachmentImportTasksRequest {
  /**
   * The catalog of the business plan. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The business plan. Specify one of the following:
   *
   * - The plan ID, for example `bp-a1b2c3d4e5f6g`.
   * - The plan's Amazon Resource Name (ARN). Its catalog must match `Catalog`.
   *
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * The maximum number of results to return in one page. The default is 25.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next page of results, from a previous response.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Contains information about an attachment import task.
 *
 * @public
 */
export interface BusinessPlanAttachmentImportTask {
  /**
   * The ID of the business plan to attach the file to. The task's own ID is `TaskId`.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the business plan. Tasks don't have ARNs.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The catalog of the business plan: `AWS` for production or `Sandbox` for testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The ID of the attachment import task.
   *
   * @public
   */
  TaskId: string | undefined;

  /**
   * The status of the attachment import task. An import task has one of the following statuses:
   *
   * - `IN_PROGRESS` - The file isn't attached yet.
   * - `SUCCEEDED` - The file passed the malware and file type checks and is attached.
   * - `FAILED` - AWS Partner Central rejected the file, couldn't read it, or couldn't finish checking it in time. `ErrorDetailList` gives
   *   each reason. To try again, start a new attachment import task.
   * - `CANCELED` - Attachment import tasks don't use this status.
   *
   * @public
   */
  Status: BusinessPlanAttachmentImportTaskStatus | undefined;

  /**
   * The file name of the attachment, taken from the last segment of the `FileUrl` path.
   *
   * @public
   */
  FileName: string | undefined;

  /**
   * The ID of the business plan item that the attachment relates to. The response includes this field only if you provided one when you
   * started the task.
   *
   * @public
   */
  PlanItemId?: string | undefined;

  /**
   * The date and time when the task started, in ISO 8601 format (UTC).
   *
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * The date and time when the task finished, in ISO 8601 format (UTC). The response doesn't include this field while the task is
   * `IN_PROGRESS`.
   *
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * The reasons that the task failed. The response includes this field only when `Status` is `FAILED`.
   *
   * @public
   */
  ErrorDetailList?: BusinessPlanErrorDetail[] | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlanAttachmentImportTasksResponse {
  /**
   * The attachment import tasks of the plan, newest first. The list is empty if the plan has no import tasks.
   *
   * @public
   */
  Tasks: BusinessPlanAttachmentImportTask[] | undefined;

  /**
   * The token for the next page of results. The response doesn't include this field when there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlanAttachmentsRequest {
  /**
   * The catalog of the business plan. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The business plan. Specify one of the following:
   *
   * - The plan ID, for example `bp-a1b2c3d4e5f6g`.
   * - The plan's Amazon Resource Name (ARN). Its catalog must match `Catalog`.
   *
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * The ID of a business plan item, to list only the attachments that relate to it.
   *
   * @public
   */
  PlanItemId?: string | undefined;

  /**
   * The maximum number of results to return in one page. The default is 25. If you specify a value greater than 50, a page contains at most
   * 50 attachments.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next page of results, from a previous response.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlanAttachmentsResponse {
  /**
   * The attachments on this page, in file name order. A page can contain fewer results than `MaxResults`, or none, while more results
   * remain.
   *
   * @public
   */
  AttachmentSummaryList: AttachmentSummary[] | undefined;

  /**
   * The token for the next page of results. A page can contain fewer results than `MaxResults`, or none, while more results remain. The
   * response doesn't include this field when there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlanHistoryRequest {
  /**
   * The catalog of the business plan. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The business plan. Specify one of the following:
   *
   * - The plan ID, for example `bp-a1b2c3d4e5f6g`.
   * - The plan's Amazon Resource Name (ARN). Its catalog must match `Catalog`.
   *
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * The maximum number of results to return in one page. The default is 25.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next page of results, from a previous response.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Lists only changes to the plan (`PLAN`) or only changes to its items (`ITEM`). You can't use `PLAN` with `PlanItemId` or `Type`.
   *
   * @public
   */
  Scope?: BusinessPlanHistoryScope | undefined;

  /**
   * The ID of an item, to list only the changes to that item. The history of a deleted item remains available.
   *
   * @public
   */
  PlanItemId?: string | undefined;

  /**
   * An item type, to list only the changes to items of that type.
   *
   * @public
   */
  Type?: BusinessPlanItemType | undefined;
}

/**
 * Contains information about a change to one attribute, recorded in the change history of a business plan.
 *
 * @public
 */
export interface BusinessPlanHistoryAttributeChange {
  /**
   * The name of the attribute that changed. Fields in an item's `Detail` start with `Detail.`, for example `Detail.Priority`.
   *
   * @public
   */
  AttributeName: string | undefined;

  /**
   * The value before the change. The response doesn't include this field if the entry records a creation, or if the attribute had no value.
   *
   * @public
   */
  OldValue?: __DocumentType | undefined;

  /**
   * The value after the change. The response doesn't include this field if the change removed the value.
   *
   * @public
   */
  NewValue?: __DocumentType | undefined;
}

/**
 * Contains information about one change to a business plan or to one of its items. The entry lists the attributes that the change
 * modified.
 *
 * @public
 */
export interface BusinessPlanHistoryEntry {
  /**
   * The ID of the history entry.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * Indicates whether the entry records a change to the plan (`PLAN`) or to one of its items (`ITEM`).
   *
   * @public
   */
  Scope: BusinessPlanHistoryScope | undefined;

  /**
   * The kind of change: `CREATE`, `UPDATE`, or `DELETE`.
   *
   * @public
   */
  Action: BusinessPlanHistoryAction | undefined;

  /**
   * The ID of the business plan.
   *
   * @public
   */
  PlanId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the business plan.
   *
   * @public
   */
  PlanArn: string | undefined;

  /**
   * The ID of the item that changed. The response includes this field only when `Scope` is `ITEM`.
   *
   * @public
   */
  PlanItemId?: string | undefined;

  /**
   * The catalog of the business plan: `AWS` for production or `Sandbox` for testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The type of the item that changed. The response includes this field only when `Scope` is `ITEM`.
   *
   * @public
   */
  Type?: BusinessPlanItemType | undefined;

  /**
   * Indicates who made the change: you (`PARTNER`) or AWS (`AWS`).
   *
   * @public
   */
  ChangedBy: BusinessPlanHistoryChangeActor | undefined;

  /**
   * The date and time when the change was made, in ISO 8601 format (UTC).
   *
   * @public
   */
  ChangedAt: Date | undefined;

  /**
   * The attributes that the change modified. An `UPDATE` entry lists only the attributes whose values changed.
   *
   * @public
   */
  Changes: BusinessPlanHistoryAttributeChange[] | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlanHistoryResponse {
  /**
   * The history entries on this page, newest first. The list is empty if no entry matches the request.
   *
   * @public
   */
  Entries: BusinessPlanHistoryEntry[] | undefined;

  /**
   * The token for the next page of results. The response doesn't include this field when there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlanItemsRequest {
  /**
   * The catalog to list items in. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The maximum number of results to return in one page. The default is 25.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next page of results, from a previous response.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The business plan, to list only that plan's items. If you don't provide it, the operation lists the items of all your plans in the
   * catalog. Required when you use `ContributionByItemId` or `ContributionToItemId`. Specify one of the following:
   *
   * - The plan ID, for example `bp-a1b2c3d4e5f6g`.
   * - The plan's Amazon Resource Name (ARN). Its catalog must match `Catalog`.
   *
   * @public
   */
  PlanIdentifier?: string | undefined;

  /**
   * Lists only items of this type.
   *
   * @public
   */
  Type?: BusinessPlanItemType | undefined;

  /**
   * Lists only items with this status.
   *
   * @public
   */
  Status?: BusinessPlanItemStatus | undefined;

  /**
   * Lists only items with exactly this location. A geographic region such as `NORTH_AMERICA` doesn't match items whose location is a
   * sub-region or country in that region.
   *
   * @public
   */
  Location?: BusinessPlanLocation | undefined;

  /**
   * The ID of an initiative, to list its activities.
   *
   * @public
   */
  ParentItemId?: string | undefined;

  /**
   * The ID of an initiative or activity, to list the goals and key performance indicators (KPIs) that it contributes to. The results list
   * the most recent contribution link first. Requires `PlanIdentifier`. You can't use it with `ContributionToItemId`.
   *
   * @public
   */
  ContributionByItemId?: string | undefined;

  /**
   * The ID of a goal or key performance indicator (KPI), to list the initiatives and activities that contribute to it. The results list the
   * most recent contribution link first. Requires `PlanIdentifier`. You can't use it with `ContributionByItemId`.
   *
   * @public
   */
  ContributionToItemId?: string | undefined;
}

/**
 * Contains summary information about a business plan item.
 *
 * @public
 */
export interface BusinessPlanItemSummary {
  /**
   * The ID of the item.
   *
   * @public
   */
  PlanItemId: string | undefined;

  /**
   * The ID of the business plan that contains the item.
   *
   * @public
   */
  PlanId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the business plan that contains the item.
   *
   * @public
   */
  PlanArn: string | undefined;

  /**
   * The catalog of the business plan: `AWS` for production or `Sandbox` for testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The type of the item. An item has one of the following types:
   *
   * - `GOAL` - A revenue objective for the plan year, with a target.
   * - `KPI` - A key performance indicator (KPI) that measures one of the predefined business plan metrics.
   * - `INITIATIVE` - A program that you run during the plan year.
   * - `ACTIVITY` - A task in an initiative.
   * - `PARTNERSHIP_GOAL` - A partnership goal from a business plan that AWS migrated to AWS Partner Central. You can't create items of this
   *   type.
   * - `STRATEGIC_GOAL` - A strategic goal from a business plan that AWS migrated to AWS Partner Central. You can't create items of this
   *   type.
   *
   * @public
   */
  Type: BusinessPlanItemType | undefined;

  /**
   * The name that you give a business plan item.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The name of the item, taken from its `Detail`: the metric name of a goal or key performance indicator (KPI), or the name of an
   * initiative or activity. The response doesn't include this field if the `Detail` doesn't include one.
   *
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * The person in your organization who owns the item. The response doesn't include this field if the item has no owner.
   *
   * @public
   */
  Owner?: string | undefined;

  /**
   * The progress status of the item. An item has one of the following statuses:
   *
   * - `NOT_STARTED` - Work on the item hasn't started.
   * - `ON_TRACK` - The item is on track.
   * - `AT_RISK` - The item is at risk.
   * - `DROPPED` - You stopped working on the item. You can change the status again later.
   * - `COMPLETED` - The item is complete.
   * - `MISSED` - The item didn't meet its target. Applies only to `GOAL`, `KPI`, `PARTNERSHIP_GOAL`, and `STRATEGIC_GOAL` items.
   * - `NOT_COMPLETE` - The item wasn't completed. Applies only to `INITIATIVE` and `ACTIVITY` items.
   *
   * You set `Status`. For goals and key performance indicators (KPIs), AWS Partner Central also reports whether the item met its target in
   * `CompletionStatus`.
   *
   * @public
   */
  Status: BusinessPlanItemStatus | undefined;

  /**
   * The stage that the item belongs to: `BUILD`, `MARKET`, `SELL`, or `ONBOARD`.
   *
   * @public
   */
  Stage?: BusinessPlanItemStage | undefined;

  /**
   * The location of the item. The response doesn't include this field if the item has the plan's location.
   *
   * @public
   */
  Location?: BusinessPlanLocation | undefined;

  /**
   * For an activity, the ID of the initiative that contains it. The response doesn't include this field for other item types.
   *
   * @public
   */
  ParentItemId?: string | undefined;

  /**
   * The date and time when the item was last updated, in ISO 8601 format (UTC).
   *
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlanItemsResponse {
  /**
   * The items on this page.
   *
   * @public
   */
  BusinessPlanItemSummaryList: BusinessPlanItemSummary[] | undefined;

  /**
   * The token for the next page of results. A page can contain fewer results than `MaxResults`, or none, while more results remain. The
   * response doesn't include this field when there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlansRequest {
  /**
   * The catalog to list business plans in. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The maximum number of results to return in one page. The default is 25.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next page of results, from a previous response.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Lists only plans with this status.
   *
   * @public
   */
  Status?: BusinessPlanStatus | undefined;

  /**
   * Lists only plans whose name contains this text. The match isn't case sensitive.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * Lists only plans with exactly this location. A geographic region such as `NORTH_AMERICA` doesn't match plans whose location is a
   * sub-region or country in that region.
   *
   * @public
   */
  Location?: BusinessPlanLocation | undefined;

  /**
   * Lists only plans whose end date is on or after this date and time.
   *
   * @public
   */
  EndedAfter?: Date | undefined;

  /**
   * Lists only plans whose end date is before this date and time.
   *
   * @public
   */
  EndedBefore?: Date | undefined;
}

/**
 * Contains summary information about a business plan.
 *
 * @public
 */
export interface BusinessPlanSummary {
  /**
   * The ID of the business plan.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the business plan.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The catalog of the business plan: `AWS` for production or `Sandbox` for testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The name of the business plan.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The status of the business plan.
   *
   * @public
   */
  Status: BusinessPlanStatus | undefined;

  /**
   * The location that the business plan covers.
   *
   * @public
   */
  Location: BusinessPlanLocation | undefined;

  /**
   * The end date of the business plan. Its UTC calendar year is the plan year.
   *
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * The date and time when the business plan was created, in ISO 8601 format (UTC).
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time when the business plan was last updated, in ISO 8601 format (UTC).
   *
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlansResponse {
  /**
   * The business plans on this page, most recently updated first.
   *
   * @public
   */
  BusinessPlanSummaryList: BusinessPlanSummary[] | undefined;

  /**
   * The token for the next page of results. A page can contain fewer results than `MaxResults`, or none, while more results remain. The
   * response doesn't include this field when there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlanSubmissionTasksRequest {
  /**
   * The catalog of the business plan. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The business plan. Specify one of the following:
   *
   * - The plan ID, for example `bp-a1b2c3d4e5f6g`.
   * - The plan's Amazon Resource Name (ARN). Its catalog must match `Catalog`.
   *
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * The maximum number of results to return in one page. The default is 25.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The token for the next page of results, from a previous response.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Contains information about a submission task.
 *
 * @public
 */
export interface BusinessPlanSubmissionTask {
  /**
   * The ID of the business plan that the task submitted. The task's own ID is `TaskId`.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the business plan. Tasks don't have ARNs.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The catalog of the business plan: `AWS` for production or `Sandbox` for testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The ID of the submission task.
   *
   * @public
   */
  TaskId: string | undefined;

  /**
   * The status of the submission task, which is separate from the plan's status. A submission task has one of the following statuses:
   *
   * - `IN_PROGRESS` - AWS is reviewing the plan.
   * - `SUCCEEDED` - AWS approved the plan, and the plan is `ACTIVE`.
   * - `FAILED` - AWS asked for changes, or AWS Partner Central couldn't process the submission. The plan is back in `DRAFT` status.
   * - `CANCELED` - `CancelBusinessPlanSubmissionTask` or `CancelBusinessPlan` canceled the submission.
   *
   * @public
   */
  Status: BusinessPlanSubmissionTaskStatus | undefined;

  /**
   * The date and time when the plan was submitted, in ISO 8601 format (UTC).
   *
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * The date and time when the task finished, in ISO 8601 format (UTC). The response doesn't include this field while the task is
   * `IN_PROGRESS`.
   *
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * The reason that the task failed. The response includes this field only when `Status` is `FAILED`. If the reason is `REWORK_NEEDED`, AWS
   * asked for changes: update the plan and submit it again. If the reason is `INTERNAL_PROCESSING_ERROR`, AWS Partner Central couldn't
   * process the submission: submit the plan again.
   *
   * @public
   */
  ErrorDetailList?: BusinessPlanErrorDetail[] | undefined;
}

/**
 * @public
 */
export interface ListBusinessPlanSubmissionTasksResponse {
  /**
   * The submission tasks of the plan, newest first. The list is empty if the plan has never been submitted.
   *
   * @public
   */
  Tasks: BusinessPlanSubmissionTask[] | undefined;

  /**
   * The token for the next page of results. The response doesn't include this field when there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface StartBusinessPlanAttachmentImportTaskRequest {
  /**
   * The catalog of the business plan. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The business plan. Specify one of the following:
   *
   * - The plan ID, for example `bp-a1b2c3d4e5f6g`.
   * - The plan's Amazon Resource Name (ARN). Its catalog must match `Catalog`.
   *
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * The HTTPS URL of the file to attach. AWS Partner Central must be able to download the file from this URL without credentials, for
   * example from a presigned Amazon S3 URL. Responses don't include this value.
   *
   * The file must be a PDF, Word (.docx), Excel (.xlsx), PowerPoint (.pptx), PNG, JPEG, or CSV file, and it can be up to 25 MB. The file's
   * content, not its extension, determines its type. The file name of the attachment is the last segment of the URL path.
   *
   * @public
   */
  FileUrl: string | undefined;

  /**
   * The ID of the business plan item that the attachment relates to. If you don't provide it, the attachment relates to the whole plan.
   *
   * @public
   */
  PlanItemId?: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a
   * request with the same token and the same parameters, the operation doesn't make the change again and returns the result of the first
   * request. If you use the same token with different parameters, the operation returns a `ConflictException`. If you use an AWS SDK and
   * don't provide a token, the SDK generates one.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface StartBusinessPlanAttachmentImportTaskResponse {
  /**
   * The ID of the business plan to attach the file to. The task's own ID is `TaskId`.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the business plan. Tasks don't have ARNs.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The catalog of the business plan: `AWS` for production or `Sandbox` for testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The ID of the attachment import task.
   *
   * @public
   */
  TaskId: string | undefined;

  /**
   * The status of the attachment import task. An import task has one of the following statuses:
   *
   * - `IN_PROGRESS` - The file isn't attached yet.
   * - `SUCCEEDED` - The file passed the malware and file type checks and is attached.
   * - `FAILED` - AWS Partner Central rejected the file, couldn't read it, or couldn't finish checking it in time. `ErrorDetailList` gives
   *   each reason. To try again, start a new attachment import task.
   * - `CANCELED` - Attachment import tasks don't use this status.
   *
   * @public
   */
  Status: BusinessPlanAttachmentImportTaskStatus | undefined;

  /**
   * The file name of the attachment, taken from the last segment of the `FileUrl` path.
   *
   * @public
   */
  FileName: string | undefined;

  /**
   * The ID of the business plan item that the attachment relates to. The response includes this field only if you provided one when you
   * started the task.
   *
   * @public
   */
  PlanItemId?: string | undefined;

  /**
   * The date and time when the task started, in ISO 8601 format (UTC).
   *
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * The date and time when the task finished, in ISO 8601 format (UTC). The response doesn't include this field while the task is
   * `IN_PROGRESS`.
   *
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * The reasons that the task failed. The response includes this field only when `Status` is `FAILED`.
   *
   * @public
   */
  ErrorDetailList?: BusinessPlanErrorDetail[] | undefined;
}

/**
 * @public
 */
export interface StartBusinessPlanSubmissionTaskRequest {
  /**
   * The catalog of the business plan. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The business plan. Specify one of the following:
   *
   * - The plan ID, for example `bp-a1b2c3d4e5f6g`.
   * - The plan's Amazon Resource Name (ARN). Its catalog must match `Catalog`.
   *
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a
   * request with the same token and the same parameters, the operation doesn't make the change again and returns the result of the first
   * request. If you use the same token with different parameters, the operation returns a `ConflictException`. If you use an AWS SDK and
   * don't provide a token, the SDK generates one.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface StartBusinessPlanSubmissionTaskResponse {
  /**
   * The ID of the business plan that the task submitted. The task's own ID is `TaskId`.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the business plan. Tasks don't have ARNs.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The catalog of the business plan: `AWS` for production or `Sandbox` for testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The ID of the submission task.
   *
   * @public
   */
  TaskId: string | undefined;

  /**
   * The status of the submission task, which is separate from the plan's status. A submission task has one of the following statuses:
   *
   * - `IN_PROGRESS` - AWS is reviewing the plan.
   * - `SUCCEEDED` - AWS approved the plan, and the plan is `ACTIVE`.
   * - `FAILED` - AWS asked for changes, or AWS Partner Central couldn't process the submission. The plan is back in `DRAFT` status.
   * - `CANCELED` - `CancelBusinessPlanSubmissionTask` or `CancelBusinessPlan` canceled the submission.
   *
   * @public
   */
  Status: BusinessPlanSubmissionTaskStatus | undefined;

  /**
   * The date and time when the plan was submitted, in ISO 8601 format (UTC).
   *
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * The date and time when the task finished, in ISO 8601 format (UTC). The response doesn't include this field while the task is
   * `IN_PROGRESS`.
   *
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * The reason that the task failed. The response includes this field only when `Status` is `FAILED`. If the reason is `REWORK_NEEDED`, AWS
   * asked for changes: update the plan and submit it again. If the reason is `INTERNAL_PROCESSING_ERROR`, AWS Partner Central couldn't
   * process the submission: submit the plan again.
   *
   * @public
   */
  ErrorDetailList?: BusinessPlanErrorDetail[] | undefined;
}

/**
 * @public
 */
export interface UpdateBusinessPlanRequest {
  /**
   * The catalog of the business plan. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The business plan. Specify one of the following:
   *
   * - The plan ID, for example `bp-a1b2c3d4e5f6g`.
   * - The plan's Amazon Resource Name (ARN). Its catalog must match `Catalog`.
   *
   * @public
   */
  Identifier: string | undefined;

  /**
   * The new name of the business plan. It must be unique among your business plans in the catalog.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The new end date of the business plan. It must be in the same UTC calendar year as the current end date.
   *
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * The new location of the business plan. It must be the same as, or contain, the location of every item in the plan. For example, if an
   * item's location is `CANADA_SUB_REGION`, the plan's location must be `CANADA_SUB_REGION`, `NORTH_AMERICA`, or `GLOBAL`.
   *
   * @public
   */
  Location?: BusinessPlanLocation | undefined;

  /**
   * The new narrative of the business plan, as Markdown text. It replaces the current narrative.
   *
   * @public
   */
  AnalysisDocument?: string | undefined;
}

/**
 * @public
 */
export interface UpdateBusinessPlanResponse {
  /**
   * The ID of the business plan.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the business plan.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The catalog of the business plan: `AWS` for production or `Sandbox` for testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The name of the business plan.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The end date of the business plan. Its UTC calendar year is the plan year.
   *
   * @public
   */
  EndedAt: Date | undefined;

  /**
   * The location that the business plan covers. Locations have four levels: `GLOBAL`, a geographic region such as `NORTH_AMERICA`, a
   * sub-region such as `CANADA_SUB_REGION`, and a country, as an ISO 3166-1 alpha-2 code such as `CA`. Each level contains the levels below
   * it.
   *
   * @public
   */
  Location: BusinessPlanLocation | undefined;

  /**
   * The narrative of the business plan, as Markdown text.
   *
   * @public
   */
  AnalysisDocument: string | undefined;

  /**
   * The status of the business plan. A plan has one of the following statuses:
   *
   * - `DRAFT` - A new plan, or a plan that AWS asked you to change.
   * - `IN_REVIEW` - You submitted the plan, and AWS is reviewing it.
   * - `ACTIVE` - AWS approved the plan.
   * - `CANCELED` - You or AWS canceled the plan. This status is final.
   * - `COMPLETED` - The plan's end date passed while the plan was `ACTIVE`. This status is final.
   *
   * @public
   */
  Status: BusinessPlanStatus | undefined;

  /**
   * The date and time when the business plan was created, in ISO 8601 format (UTC).
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time when the business plan was last updated, in ISO 8601 format (UTC).
   *
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface UpdateBusinessPlanItemRequest {
  /**
   * The catalog of the business plan. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The business plan. Specify one of the following:
   *
   * - The plan ID, for example `bp-a1b2c3d4e5f6g`.
   * - The plan's Amazon Resource Name (ARN). Its catalog must match `Catalog`.
   *
   * @public
   */
  PlanIdentifier: string | undefined;

  /**
   * The type of the item. You can create items of type `GOAL`, `KPI`, `INITIATIVE`, and `ACTIVITY`. `PARTNERSHIP_GOAL` and `STRATEGIC_GOAL`
   * items come from business plans that AWS migrated to AWS Partner Central. You can't create items of these types. Required when you
   * create an item. When you update an item, the value must match the item's current type.
   *
   * @public
   */
  Type?: BusinessPlanItemType | undefined;

  /**
   * The name that you give the item. Required when you create or update an item of any type. When you update an item, the name that you
   * provide replaces the current name.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The progress status of the item. If you don't provide a status when you create an item, the status is `NOT_STARTED`. You can use the
   * following statuses:
   *
   * - `NOT_STARTED` - Work on the item hasn't started.
   * - `ON_TRACK` - The item is on track.
   * - `AT_RISK` - The item is at risk.
   * - `DROPPED` - You stopped working on the item. You can change the status again later.
   * - `COMPLETED` - The item is complete.
   * - `MISSED` - The item didn't meet its target. Applies only to `GOAL`, `KPI`, `PARTNERSHIP_GOAL`, and `STRATEGIC_GOAL` items.
   * - `NOT_COMPLETE` - The item wasn't completed. Applies only to `INITIATIVE` and `ACTIVITY` items.
   *
   * @public
   */
  Status?: BusinessPlanItemStatus | undefined;

  /**
   * The person in your organization who owns the item. If you don't provide an owner when you create an item, the item has no owner. When
   * you update an item, the owner doesn't change if you don't provide one.
   *
   * @public
   */
  Owner?: string | undefined;

  /**
   * The location of the item. Locations have four levels: `GLOBAL`, a geographic region such as `NORTH_AMERICA`, a sub-region such as
   * `CANADA_SUB_REGION`, and a country, as an ISO 3166-1 alpha-2 code such as `CA`. Each level contains the levels below it. The item's
   * location must be the same as, or within, the location of the plan and of the item's parent initiative. For example, in a plan whose
   * location is `NORTH_AMERICA`, an item can use `NORTH_AMERICA`, `CANADA_SUB_REGION`, or `CA`, but not `GLOBAL` or `EUROPE_NORTH`. If you
   * don't provide a location when you create an item, the item has the plan's location.
   *
   * @public
   */
  Location?: BusinessPlanLocation | undefined;

  /**
   * The stage that the item belongs to: `BUILD`, `MARKET`, `SELL`, or `ONBOARD`. If an activity's stage is `MARKET`, its `Detail` must
   * follow the `MARKETING_ACTIVITY` entry of the plan's item schema.
   *
   * @public
   */
  Stage?: BusinessPlanItemStage | undefined;

  /**
   * The date and time when the item is due, in ISO 8601 format (UTC). Applies only to initiatives and activities. After you set a due date,
   * you can change it but not remove it.
   *
   * @public
   */
  DueAt?: Date | undefined;

  /**
   * The ID of the initiative that contains the activity. The initiative must be in the same plan. Required for activities and not allowed
   * for other item types.
   *
   * @public
   */
  ParentItemId?: string | undefined;

  /**
   * The IDs of the goals and key performance indicators (KPIs) in the same plan that the item contributes to. Applies only to initiatives
   * and activities. You can list up to 10 goals and 10 KPIs.
   *
   * When you update an item, the list that you provide replaces the current list, and an empty list removes all contribution links. If you
   * send two updates to the same item at the same time, the update that AWS Partner Central processes last takes effect.
   *
   * @public
   */
  ContributesToItemIds?: string[] | undefined;

  /**
   * Keywords for the item, up to 20. When you update an item, the list that you provide replaces the current list, and an empty list
   * removes all keywords.
   *
   * @public
   */
  Keywords?: string[] | undefined;

  /**
   * The content of the item, as a JSON document that follows the plan's item schema. Its structure depends on the item's `Type` and, for an
   * activity, its `Stage`. To get the schema, call `GetBusinessPlanItemSchema`. Required when you create an item.
   *
   * @public
   */
  Detail?: __DocumentType | undefined;

  /**
   * The ID of the item to update.
   *
   * @public
   */
  PlanItemId: string | undefined;
}

/**
 * @public
 */
export interface UpdateBusinessPlanItemResponse {
  /**
   * The ID of the business plan that contains the item.
   *
   * @public
   */
  PlanId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the business plan that contains the item. Items don't have ARNs.
   *
   * @public
   */
  PlanArn: string | undefined;

  /**
   * The ID of the item.
   *
   * @public
   */
  PlanItemId: string | undefined;

  /**
   * The catalog of the business plan: `AWS` for production or `Sandbox` for testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The type of the item. An item has one of the following types:
   *
   * - `GOAL` - A revenue objective for the plan year, with a target.
   * - `KPI` - A key performance indicator (KPI) that measures one of the predefined business plan metrics.
   * - `INITIATIVE` - A program that you run during the plan year.
   * - `ACTIVITY` - A task in an initiative.
   * - `PARTNERSHIP_GOAL` - A partnership goal from a business plan that AWS migrated to AWS Partner Central. You can't create items of this
   *   type.
   * - `STRATEGIC_GOAL` - A strategic goal from a business plan that AWS migrated to AWS Partner Central. You can't create items of this
   *   type.
   *
   * @public
   */
  Type: BusinessPlanItemType | undefined;

  /**
   * The name that you give a business plan item.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The person in your organization who owns the item. The response doesn't include this field if the item has no owner.
   *
   * @public
   */
  Owner?: string | undefined;

  /**
   * The progress status of the item. An item has one of the following statuses:
   *
   * - `NOT_STARTED` - Work on the item hasn't started.
   * - `ON_TRACK` - The item is on track.
   * - `AT_RISK` - The item is at risk.
   * - `DROPPED` - You stopped working on the item. You can change the status again later.
   * - `COMPLETED` - The item is complete.
   * - `MISSED` - The item didn't meet its target. Applies only to `GOAL`, `KPI`, `PARTNERSHIP_GOAL`, and `STRATEGIC_GOAL` items.
   * - `NOT_COMPLETE` - The item wasn't completed. Applies only to `INITIATIVE` and `ACTIVITY` items.
   *
   * You set `Status`. For goals and key performance indicators (KPIs), AWS Partner Central also reports whether the item met its target in
   * `CompletionStatus`.
   *
   * @public
   */
  Status: BusinessPlanItemStatus | undefined;

  /**
   * Indicates whether a goal or key performance indicator (KPI) met its target: `COMPLETED` or `DID_NOT_MEET`. AWS Partner Central sets
   * this value from the item's results, and you can't change it. The response doesn't include this field for other item types, or until the
   * outcome is known.
   *
   * @public
   */
  CompletionStatus?: CompletionStatus | undefined;

  /**
   * The stage that the item belongs to: `BUILD`, `MARKET`, `SELL`, or `ONBOARD`.
   *
   * @public
   */
  Stage?: BusinessPlanItemStage | undefined;

  /**
   * The date and time when the initiative or activity is due, in ISO 8601 format (UTC). The response doesn't include this field for other
   * item types, or if no due date is set.
   *
   * @public
   */
  DueAt?: Date | undefined;

  /**
   * The location of the item. If the response doesn't include this field, the item has the plan's location.
   *
   * @public
   */
  Location?: BusinessPlanLocation | undefined;

  /**
   * For an activity, the ID of the initiative that contains it. The response doesn't include this field for other item types.
   *
   * @public
   */
  ParentItemId?: string | undefined;

  /**
   * For an initiative or activity, the IDs of the goals and key performance indicators (KPIs) that it contributes to. The response doesn't
   * include this field for other item types, or if the item has no contribution links.
   *
   * To get the types and names of these items, call `ListBusinessPlanItems` with `ContributionByItemId` set to this item's ID.
   *
   * @public
   */
  ContributesToItemIds?: string[] | undefined;

  /**
   * The keywords of the item.
   *
   * @public
   */
  Keywords?: string[] | undefined;

  /**
   * The content of the item, as a JSON document that follows the plan's item schema. Its structure depends on the item's `Type` and, for an
   * activity, its `Stage`.
   *
   * @public
   */
  Detail: __DocumentType | undefined;

  /**
   * The date and time when the item was created, in ISO 8601 format (UTC).
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time when the item was last updated, in ISO 8601 format (UTC).
   *
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * Contains the business information required for verifying a company's legal status and registration details within AWS Partner Central.
 *
 * @public
 */
export interface BusinessVerificationDetails {
  /**
   * The official legal name of the business as registered with the appropriate government authorities.
   *
   * @public
   */
  LegalName: string | undefined;

  /**
   * The unique business registration identifier assigned by the government or regulatory authority, such as a company registration number
   * or tax identification number.
   *
   * @public
   */
  RegistrationId: string | undefined;

  /**
   * The ISO 3166-1 alpha-2 country code where the business is legally registered and operates.
   *
   * @public
   */
  CountryCode: string | undefined;

  /**
   * The specific legal jurisdiction or state where the business was incorporated or registered, providing additional location context
   * beyond the country code.
   *
   * @public
   */
  JurisdictionOfIncorporation?: string | undefined;
}

/**
 * Contains the response information and results from a business verification process, including any verification-specific data returned
 * by the verification service.
 *
 * @public
 */
export interface BusinessVerificationResponse {
  /**
   * The business verification details that were processed and verified, potentially including additional information discovered during the
   * verification process.
   *
   * @public
   */
  BusinessVerificationDetails: BusinessVerificationDetails | undefined;

  /**
   * A secure URL where the registrant can complete additional verification steps, such as document upload or identity confirmation through
   * a third-party verification service.
   *
   * @public
   */
  CompletionUrl?: string | undefined;

  /**
   * The timestamp when the completion URL expires and is no longer valid for accessing the verification workflow.
   *
   * @public
   */
  CompletionUrlExpiresAt?: Date | undefined;
}

/**
 * @public
 */
export interface CancelConnectionRequest {
  /**
   * The catalog identifier where the connection exists.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The unique identifier of the connection to cancel.
   *
   * @public
   */
  Identifier: string | undefined;

  /**
   * The type of connection to cancel (e.g., reseller, distributor, technology partner).
   *
   * @public
   */
  ConnectionType: ConnectionType | undefined;

  /**
   * The reason for canceling the connection, providing context for the termination.
   *
   * @public
   */
  Reason: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface CancelConnectionResponse {
  /**
   * The catalog identifier where the connection was canceled.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The unique identifier of the canceled connection.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the canceled connection.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The AWS account ID of the other participant in the canceled connection.
   *
   * @public
   */
  OtherParticipantAccountId: string | undefined;

  /**
   * The timestamp when the connection was last updated (canceled).
   *
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * The list of connection types that were active before cancellation.
   *
   * @public
   */
  ConnectionTypes: Partial<Record<ConnectionType, ConnectionTypeDetail>> | undefined;
}

/**
 * @public
 */
export interface CancelConnectionInvitationRequest {
  /**
   * The catalog identifier where the connection invitation exists.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The unique identifier of the connection invitation to cancel.
   *
   * @public
   */
  Identifier: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface CancelConnectionInvitationResponse {
  /**
   * The catalog identifier where the connection invitation was canceled.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The unique identifier of the canceled connection invitation.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the canceled connection invitation.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The identifier of the connection associated with the canceled invitation.
   *
   * @public
   */
  ConnectionId?: string | undefined;

  /**
   * The type of connection that was being invited for.
   *
   * @public
   */
  ConnectionType: ConnectionType | undefined;

  /**
   * The timestamp when the connection invitation was originally created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The timestamp when the connection invitation was last updated (canceled).
   *
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * The timestamp when the connection invitation would have expired if not canceled.
   *
   * @public
   */
  ExpiresAt?: Date | undefined;

  /**
   * The identifier of the other participant who was invited to connect.
   *
   * @public
   */
  OtherParticipantIdentifier: string | undefined;

  /**
   * The type of participant (inviter or invitee) in the connection invitation.
   *
   * @public
   */
  ParticipantType: ParticipantType | undefined;

  /**
   * The current status of the connection invitation (canceled).
   *
   * @public
   */
  Status: InvitationStatus | undefined;

  /**
   * The message that was included with the original connection invitation.
   *
   * @public
   */
  InvitationMessage: string | undefined;

  /**
   * The email address of the person who sent the connection invitation.
   *
   * @public
   */
  InviterEmail: string | undefined;

  /**
   * The name of the person who sent the connection invitation.
   *
   * @public
   */
  InviterName: string | undefined;
}

/**
 * @public
 */
export interface CancelProfileUpdateTaskRequest {
  /**
   * The catalog identifier for the partner account.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The unique identifier of the partner account.
   *
   * @public
   */
  Identifier: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The unique identifier of the profile update task to cancel.
   *
   * @public
   */
  TaskId: string | undefined;
}

/**
 * Contains detailed information about an error that occurred during an operation.
 *
 * @public
 */
export interface ErrorDetail {
  /**
   * The locale or language code for the error message.
   *
   * @public
   */
  Locale: string | undefined;

  /**
   * A human-readable description of the error.
   *
   * @public
   */
  Message: string | undefined;

  /**
   * A machine-readable code or reason for the error.
   *
   * @public
   */
  Reason: ProfileValidationErrorReason | undefined;
}

/**
 * Contains the partner's headquarters location using International Organization for Standardization (ISO) 3166 country and subdivision
 * codes.
 *
 * @public
 */
export interface Headquarters {
  /**
   * The ISO 3166-1 alpha-2 country code of the partner's headquarters. For example, `US`, `BR`, or `DE`.
   *
   * @public
   */
  CountryCode: string | undefined;

  /**
   * The subdivision portion of the ISO 3166-2 code for the partner's headquarters (for example, `SP` from `BR-SP`, `NSW` from `AU-NSW`, or
   * `13` from `JP-13`).
   *
   * @public
   */
  SubdivisionCode: string | undefined;
}

/**
 * Contains localized content for a partner profile in a specific language or locale.
 *
 * @public
 */
export interface LocalizedContent {
  /**
   * The localized display name for the partner.
   *
   * @public
   */
  DisplayName: string | undefined;

  /**
   * The localized description of the partner's business and services.
   *
   * @public
   */
  Description: string | undefined;

  /**
   * The localized website URL for the partner.
   *
   * @public
   */
  WebsiteUrl: string | undefined;

  /**
   * The URL to the partner's logo image for this locale.
   *
   * @public
   */
  LogoUrl: string | undefined;

  /**
   * The locale or language code for the localized content.
   *
   * @public
   */
  Locale: string | undefined;
}

/**
 * Contains detailed information about a profile update task including the changes to be made.
 *
 * @public
 */
export interface TaskDetails {
  /**
   * The updated display name for the partner profile.
   *
   * @public
   */
  DisplayName: string | undefined;

  /**
   * The updated description for the partner profile.
   *
   * @public
   */
  Description: string | undefined;

  /**
   * The updated website URL for the partner profile.
   *
   * @public
   */
  WebsiteUrl: string | undefined;

  /**
   * The updated logo URL for the partner profile.
   *
   * @public
   */
  LogoUrl: string | undefined;

  /**
   * The updated primary solution type for the partner profile.
   *
   * @public
   */
  PrimarySolutionType: PrimarySolutionType | undefined;

  /**
   * The updated industry segments for the partner profile.
   *
   * @public
   */
  IndustrySegments: IndustrySegment[] | undefined;

  /**
   * The updated translation source locale for the partner profile.
   *
   * @public
   */
  TranslationSourceLocale: string | undefined;

  /**
   * The updated localized content for the partner profile.
   *
   * @public
   */
  LocalizedContents?: LocalizedContent[] | undefined;

  /**
   * The ISO 3166 country and subdivision codes for the partner's headquarters location. If you omit this field, the service retains the
   * existing headquarters value.
   *
   * @public
   */
  Headquarters?: Headquarters | undefined;
}

/**
 * @public
 */
export interface CancelProfileUpdateTaskResponse {
  /**
   * The catalog identifier for the partner account.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the canceled profile update task.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The unique identifier of the partner account.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The unique identifier of the canceled profile update task.
   *
   * @public
   */
  TaskId: string | undefined;

  /**
   * The details of the profile update task that was canceled.
   *
   * @public
   */
  TaskDetails: TaskDetails | undefined;

  /**
   * The timestamp when the profile update task was started.
   *
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * The current status of the profile update task (canceled).
   *
   * @public
   */
  Status: ProfileTaskStatus | undefined;

  /**
   * The timestamp when the profile update task was ended (canceled).
   *
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * A list of error details if any errors occurred during the profile update task.
   *
   * @public
   */
  ErrorDetailList?: ErrorDetail[] | undefined;
}

/**
 * @public
 */
export interface CreateConnectionInvitationRequest {
  /**
   * The catalog identifier where the connection invitation will be created.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The type of connection being requested (e.g., reseller, distributor, technology partner).
   *
   * @public
   */
  ConnectionType: ConnectionType | undefined;

  /**
   * The email address of the person to send the connection invitation to.
   *
   * @public
   */
  Email: string | undefined;

  /**
   * A custom message to include with the connection invitation.
   *
   * @public
   */
  Message: string | undefined;

  /**
   * The name of the person sending the connection invitation.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The identifier of the organization or partner to invite for connection.
   *
   * @public
   */
  ReceiverIdentifier: string | undefined;
}

/**
 * @public
 */
export interface CreateConnectionInvitationResponse {
  /**
   * The catalog identifier where the connection invitation was created.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The unique identifier of the created connection invitation.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the created connection invitation.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The identifier of the connection associated with this invitation.
   *
   * @public
   */
  ConnectionId?: string | undefined;

  /**
   * The type of connection being requested in the invitation.
   *
   * @public
   */
  ConnectionType: ConnectionType | undefined;

  /**
   * The timestamp when the connection invitation was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The timestamp when the connection invitation was last updated.
   *
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * The timestamp when the connection invitation will expire if not responded to.
   *
   * @public
   */
  ExpiresAt?: Date | undefined;

  /**
   * The identifier of the organization or partner being invited.
   *
   * @public
   */
  OtherParticipantIdentifier: string | undefined;

  /**
   * The type of participant (inviter or invitee) in the connection invitation.
   *
   * @public
   */
  ParticipantType: ParticipantType | undefined;

  /**
   * The current status of the connection invitation (pending, accepted, rejected, etc.).
   *
   * @public
   */
  Status: InvitationStatus | undefined;

  /**
   * The custom message included with the connection invitation.
   *
   * @public
   */
  InvitationMessage: string | undefined;

  /**
   * The email address of the person who sent the connection invitation.
   *
   * @public
   */
  InviterEmail: string | undefined;

  /**
   * The name of the person who sent the connection invitation.
   *
   * @public
   */
  InviterName: string | undefined;
}

/**
 * @public
 */
export interface GetConnectionInvitationRequest {
  /**
   * The catalog identifier where the connection invitation exists.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The unique identifier of the connection invitation to retrieve.
   *
   * @public
   */
  Identifier: string | undefined;
}

/**
 * @public
 */
export interface GetConnectionInvitationResponse {
  /**
   * The catalog identifier where the connection invitation exists.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The unique identifier of the connection invitation.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the connection invitation.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The identifier of the connection associated with this invitation.
   *
   * @public
   */
  ConnectionId?: string | undefined;

  /**
   * The type of connection being requested in the invitation.
   *
   * @public
   */
  ConnectionType: ConnectionType | undefined;

  /**
   * The timestamp when the connection invitation was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The timestamp when the connection invitation was last updated.
   *
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * The timestamp when the connection invitation will expire.
   *
   * @public
   */
  ExpiresAt?: Date | undefined;

  /**
   * The identifier of the other participant in the connection invitation.
   *
   * @public
   */
  OtherParticipantIdentifier: string | undefined;

  /**
   * The type of participant (inviter or invitee) in the connection invitation.
   *
   * @public
   */
  ParticipantType: ParticipantType | undefined;

  /**
   * The current status of the connection invitation.
   *
   * @public
   */
  Status: InvitationStatus | undefined;

  /**
   * The custom message included with the connection invitation.
   *
   * @public
   */
  InvitationMessage: string | undefined;

  /**
   * The email address of the person who sent the connection invitation.
   *
   * @public
   */
  InviterEmail: string | undefined;

  /**
   * The name of the person who sent the connection invitation.
   *
   * @public
   */
  InviterName: string | undefined;
}

/**
 * @public
 */
export interface ListConnectionInvitationsRequest {
  /**
   * The catalog identifier for the partner account.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The token for retrieving the next page of results in paginated responses.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Filter results by connection type (e.g., reseller, distributor, technology partner).
   *
   * @public
   */
  ConnectionType?: ConnectionType | undefined;

  /**
   * The maximum number of connection invitations to return in a single response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Filter results by specific participant identifiers.
   *
   * @public
   */
  OtherParticipantIdentifiers?: string[] | undefined;

  /**
   * Filter results by participant type (inviter or invitee).
   *
   * @public
   */
  ParticipantType?: ParticipantType | undefined;

  /**
   * Filter results by invitation status (pending, accepted, rejected, canceled, expired).
   *
   * @public
   */
  Status?: InvitationStatus | undefined;
}

/**
 * A summary view of a connection invitation containing key information without full details.
 *
 * @public
 */
export interface ConnectionInvitationSummary {
  /**
   * The catalog identifier where the connection invitation exists.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The unique identifier of the connection invitation.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the connection invitation.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The identifier of the connection associated with this invitation.
   *
   * @public
   */
  ConnectionId?: string | undefined;

  /**
   * The type of connection being requested in the invitation.
   *
   * @public
   */
  ConnectionType: ConnectionType | undefined;

  /**
   * The timestamp when the connection invitation was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The timestamp when the connection invitation was last updated.
   *
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * The timestamp when the connection invitation will expire.
   *
   * @public
   */
  ExpiresAt?: Date | undefined;

  /**
   * The identifier of the other participant in the connection invitation.
   *
   * @public
   */
  OtherParticipantIdentifier: string | undefined;

  /**
   * The type of participant (inviter or invitee) in the connection invitation.
   *
   * @public
   */
  ParticipantType: ParticipantType | undefined;

  /**
   * The current status of the connection invitation.
   *
   * @public
   */
  Status: InvitationStatus | undefined;
}

/**
 * @public
 */
export interface ListConnectionInvitationsResponse {
  /**
   * A list of connection invitation summaries matching the specified criteria.
   *
   * @public
   */
  ConnectionInvitationSummaries: ConnectionInvitationSummary[] | undefined;

  /**
   * The token for retrieving the next page of results if more results are available.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface RejectConnectionInvitationRequest {
  /**
   * The catalog identifier where the connection invitation exists.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The unique identifier of the connection invitation to reject.
   *
   * @public
   */
  Identifier: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The reason for rejecting the connection invitation.
   *
   * @public
   */
  Reason?: string | undefined;
}

/**
 * @public
 */
export interface RejectConnectionInvitationResponse {
  /**
   * The catalog identifier where the connection invitation was rejected.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The unique identifier of the rejected connection invitation.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the rejected connection invitation.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The identifier of the connection associated with the rejected invitation.
   *
   * @public
   */
  ConnectionId?: string | undefined;

  /**
   * The type of connection that was being invited for.
   *
   * @public
   */
  ConnectionType: ConnectionType | undefined;

  /**
   * The timestamp when the connection invitation was originally created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The timestamp when the connection invitation was last updated (rejected).
   *
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * The timestamp when the connection invitation would have expired.
   *
   * @public
   */
  ExpiresAt?: Date | undefined;

  /**
   * The identifier of the other participant who sent the invitation.
   *
   * @public
   */
  OtherParticipantIdentifier: string | undefined;

  /**
   * The type of participant (inviter or invitee) in the connection invitation.
   *
   * @public
   */
  ParticipantType: ParticipantType | undefined;

  /**
   * The current status of the connection invitation (rejected).
   *
   * @public
   */
  Status: InvitationStatus | undefined;

  /**
   * The message that was included with the original connection invitation.
   *
   * @public
   */
  InvitationMessage: string | undefined;

  /**
   * The email address of the person who sent the connection invitation.
   *
   * @public
   */
  InviterEmail: string | undefined;

  /**
   * The name of the person who sent the connection invitation.
   *
   * @public
   */
  InviterName: string | undefined;
}

/**
 * @public
 */
export interface GetConnectionPreferencesRequest {
  /**
   * The catalog identifier for the partner account.
   *
   * @public
   */
  Catalog: string | undefined;
}

/**
 * @public
 */
export interface GetConnectionPreferencesResponse {
  /**
   * The catalog identifier for the partner account.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the connection preferences.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The access type setting for connections (e.g., open, restricted, invitation-only).
   *
   * @public
   */
  AccessType: AccessType | undefined;

  /**
   * A list of participant IDs that are excluded from connection requests or interactions.
   *
   * @public
   */
  ExcludedParticipantIds?: string[] | undefined;

  /**
   * The timestamp when the connection preferences were last updated.
   *
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * The revision number of the connection preferences for optimistic locking.
   *
   * @public
   */
  Revision: number | undefined;
}

/**
 * @public
 */
export interface UpdateConnectionPreferencesRequest {
  /**
   * The catalog identifier for the partner account.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The revision number of the connection preferences for optimistic locking.
   *
   * @public
   */
  Revision: number | undefined;

  /**
   * The access type setting for connections (e.g., open, restricted, invitation-only).
   *
   * @public
   */
  AccessType: AccessType | undefined;

  /**
   * The updated list of participant identifiers to exclude from connections.
   *
   * @public
   */
  ExcludedParticipantIdentifiers?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateConnectionPreferencesResponse {
  /**
   * The catalog identifier for the partner account.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the updated connection preferences.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The updated access type setting for connections.
   *
   * @public
   */
  AccessType: AccessType | undefined;

  /**
   * A list of participant IDs that are excluded from connection requests or interactions.
   *
   * @public
   */
  ExcludedParticipantIds?: string[] | undefined;

  /**
   * The timestamp when the connection preferences were last updated.
   *
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * The updated revision number of the connection preferences.
   *
   * @public
   */
  Revision: number | undefined;
}

/**
 * @public
 */
export interface GetConnectionRequest {
  /**
   * The catalog identifier where the connection exists.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The unique identifier of the connection to retrieve.
   *
   * @public
   */
  Identifier: string | undefined;
}

/**
 * @public
 */
export interface GetConnectionResponse {
  /**
   * The catalog identifier where the connection exists.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The unique identifier of the connection.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the connection.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The AWS account ID of the other participant in the connection.
   *
   * @public
   */
  OtherParticipantAccountId: string | undefined;

  /**
   * The timestamp when the connection was last updated.
   *
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * The list of connection types active between the partners.
   *
   * @public
   */
  ConnectionTypes: Partial<Record<ConnectionType, ConnectionTypeDetail>> | undefined;
}

/**
 * @public
 */
export interface ListConnectionsRequest {
  /**
   * The catalog identifier for the partner account.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The token for retrieving the next page of results in paginated responses.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Filter results by connection type (e.g., reseller, distributor, technology partner).
   *
   * @public
   */
  ConnectionType?: string | undefined;

  /**
   * The maximum number of connections to return in a single response.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * Filter results by specific participant identifiers.
   *
   * @public
   */
  OtherParticipantIdentifiers?: string[] | undefined;
}

/**
 * Summary information about a specific connection type between partners.
 *
 * @public
 */
export interface ConnectionTypeSummary {
  /**
   * The current status of this connection type (active, canceled, etc.).
   *
   * @public
   */
  Status: ConnectionTypeStatus | undefined;

  /**
   * Information about the other participant in this connection type.
   *
   * @public
   */
  OtherParticipant: Participant | undefined;
}

/**
 * A summary view of an active connection between partners containing key information.
 *
 * @public
 */
export interface ConnectionSummary {
  /**
   * The catalog identifier where the connection exists.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The unique identifier of the connection.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the connection.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The AWS account ID of the other participant in the connection.
   *
   * @public
   */
  OtherParticipantAccountId: string | undefined;

  /**
   * The timestamp when the connection was last updated.
   *
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * A map of connection types and their summary information for this connection.
   *
   * @public
   */
  ConnectionTypes: Partial<Record<ConnectionType, ConnectionTypeSummary>> | undefined;
}

/**
 * @public
 */
export interface ListConnectionsResponse {
  /**
   * A list of connection summaries matching the specified criteria.
   *
   * @public
   */
  ConnectionSummaries: ConnectionSummary[] | undefined;

  /**
   * The token for retrieving the next page of results if more results are available.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface CreatePartnerRequest {
  /**
   * The catalog identifier where the partner account will be created.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The legal name of the organization becoming a partner.
   *
   * @public
   */
  LegalName: string | undefined;

  /**
   * The primary type of solution or service the partner provides (e.g., consulting, software, managed services).
   *
   * @public
   */
  PrimarySolutionType: PrimarySolutionType | undefined;

  /**
   * The primary contact person for alliance and partnership matters.
   *
   * @public
   */
  AllianceLeadContact: AllianceLeadContact | undefined;

  /**
   * The verification code sent to the alliance lead contact's email to confirm account creation.
   *
   * @public
   */
  EmailVerificationCode: string | undefined;

  /**
   * A list of tags to associate with the partner account for organization and billing purposes.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * Represents a verified domain associated with a partner account.
 *
 * @public
 */
export interface PartnerDomain {
  /**
   * The domain name that has been verified for the partner account.
   *
   * @public
   */
  DomainName: string | undefined;

  /**
   * The timestamp when the domain was registered and verified for the partner account.
   *
   * @public
   */
  RegisteredAt: Date | undefined;
}

/**
 * Contains comprehensive profile information for a partner including public-facing details.
 *
 * @public
 */
export interface PartnerProfile {
  /**
   * The public display name for the partner organization.
   *
   * @public
   */
  DisplayName: string | undefined;

  /**
   * A description of the partner's business, services, and capabilities.
   *
   * @public
   */
  Description: string | undefined;

  /**
   * The partner's primary website URL.
   *
   * @public
   */
  WebsiteUrl: string | undefined;

  /**
   * The URL to the partner's logo image.
   *
   * @public
   */
  LogoUrl: string | undefined;

  /**
   * The primary type of solution or service the partner provides.
   *
   * @public
   */
  PrimarySolutionType: PrimarySolutionType | undefined;

  /**
   * The industry segments or verticals that the partner serves.
   *
   * @public
   */
  IndustrySegments: IndustrySegment[] | undefined;

  /**
   * The source locale used for automatic translation of profile content.
   *
   * @public
   */
  TranslationSourceLocale: string | undefined;

  /**
   * A list of localized content versions for different languages and regions.
   *
   * @public
   */
  LocalizedContents?: LocalizedContent[] | undefined;

  /**
   * The ISO 3166 country and subdivision codes for the partner's headquarters location. If no headquarters location is set, this field is
   * not included in the response.
   *
   * @public
   */
  Headquarters?: Headquarters | undefined;

  /**
   * The unique identifier of the partner profile.
   *
   * @public
   */
  ProfileId?: string | undefined;
}

/**
 * @public
 */
export interface CreatePartnerResponse {
  /**
   * The catalog identifier where the partner account was created.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the created partner account.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The unique identifier of the created partner account.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The legal name of the partner organization.
   *
   * @public
   */
  LegalName: string | undefined;

  /**
   * The timestamp when the partner account was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The partner profile information including display name, description, and other public details.
   *
   * @public
   */
  Profile: PartnerProfile | undefined;

  /**
   * The list of verified email domains associated with AWS training and certification credentials for the partner organization.
   *
   * @public
   */
  AwsTrainingCertificationEmailDomains?: PartnerDomain[] | undefined;

  /**
   * The alliance lead contact information for the partner account.
   *
   * @public
   */
  AllianceLeadContact: AllianceLeadContact | undefined;
}

/**
 * @public
 */
export interface DisassociateAwsTrainingCertificationEmailDomainRequest {
  /**
   * The catalog identifier for the partner account.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The unique identifier of the partner account.
   *
   * @public
   */
  Identifier: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The domain name to disassociate from AWS training and certification.
   *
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
   * The catalog identifier for the partner account.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The unique identifier of the partner account.
   *
   * @public
   */
  Identifier: string | undefined;
}

/**
 * @public
 */
export interface GetAllianceLeadContactResponse {
  /**
   * The catalog identifier for the partner account.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the partner account.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The unique identifier of the partner account.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The alliance lead contact information including name, email, and business title.
   *
   * @public
   */
  AllianceLeadContact: AllianceLeadContact | undefined;
}

/**
 * @public
 */
export interface GetBusinessPlanSettingsRequest {
  /**
   * The catalog to get the settings for. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;
}

/**
 * @public
 */
export interface GetBusinessPlanSettingsResponse {
  /**
   * Indicates whether you allow AWS to make changes to your business plans in the catalog. The value is `DISABLED` if you have never turned
   * on AWS engagement in the catalog.
   *
   * @public
   */
  AllowAwsEngagement: AwsEngagement | undefined;

  /**
   * The date and time when the setting last changed, in ISO 8601 format (UTC). The response doesn't include this field if you have never
   * turned on AWS engagement in the catalog.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetPartnerRequest {
  /**
   * The catalog identifier for the partner account.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The unique identifier of the partner account to retrieve.
   *
   * @public
   */
  Identifier: string | undefined;
}

/**
 * @public
 */
export interface GetPartnerResponse {
  /**
   * The catalog identifier for the partner account.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the partner account.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The unique identifier of the partner account.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The legal name of the partner organization.
   *
   * @public
   */
  LegalName: string | undefined;

  /**
   * The timestamp when the partner account was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The partner profile information including display name, description, and other public details.
   *
   * @public
   */
  Profile: PartnerProfile | undefined;

  /**
   * The list of verified email domains associated with AWS training and certification credentials for the partner organization.
   *
   * @public
   */
  AwsTrainingCertificationEmailDomains?: PartnerDomain[] | undefined;
}

/**
 * @public
 */
export interface GetProfileUpdateTaskRequest {
  /**
   * The catalog identifier for the partner account.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The unique identifier of the partner account.
   *
   * @public
   */
  Identifier: string | undefined;
}

/**
 * @public
 */
export interface GetProfileUpdateTaskResponse {
  /**
   * The catalog identifier for the partner account.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the profile update task.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The unique identifier of the partner account.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The unique identifier of the profile update task.
   *
   * @public
   */
  TaskId: string | undefined;

  /**
   * The details of the profile update task including what changes are being made.
   *
   * @public
   */
  TaskDetails: TaskDetails | undefined;

  /**
   * The timestamp when the profile update task was started.
   *
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * The current status of the profile update task (in progress, completed, failed, etc.).
   *
   * @public
   */
  Status: ProfileTaskStatus | undefined;

  /**
   * The timestamp when the profile update task was completed or failed.
   *
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * A list of error details if any errors occurred during the profile update task.
   *
   * @public
   */
  ErrorDetailList?: ErrorDetail[] | undefined;
}

/**
 * @public
 */
export interface GetProfileVisibilityRequest {
  /**
   * The catalog identifier for the partner account.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The unique identifier of the partner account.
   *
   * @public
   */
  Identifier: string | undefined;
}

/**
 * @public
 */
export interface GetProfileVisibilityResponse {
  /**
   * The catalog identifier for the partner account.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the partner account.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The unique identifier of the partner account.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The visibility setting for the partner profile (public, private, restricted, etc.).
   *
   * @public
   */
  Visibility: ProfileVisibility | undefined;

  /**
   * The unique identifier of the partner profile.
   *
   * @public
   */
  ProfileId: string | undefined;
}

/**
 * @public
 */
export interface GetQualificationsAssociationDetailsRequest {
  /**
   * The catalog in which to look up the qualifications association. Valid values: `AWS`, `Sandbox`.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * Your partner identifier. You can provide either a partner ID (for example, `partner-abc123`) or a partner ARN. You must own this
   * identifier.
   *
   * @public
   */
  Identifier: string | undefined;
}

/**
 * @public
 */
export interface GetQualificationsAssociationDetailsResponse {
  /**
   * The catalog identifier echoed from the request.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The Amazon Resource Name (ARN) that uniquely identifies your partner resource.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * Your unique partner identifier in the AWS Partner Network.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The current qualifications association status. Valid values: `ASSOCIATED` (the partner is associated with a primary), `NOT_ASSOCIATED`
   * (the partner has no active association).
   *
   * @public
   */
  Status: QualificationsAssociationStatus | undefined;

  /**
   * The primary partner's profile and account identifiers. This field is null when the status is `NOT_ASSOCIATED`.
   *
   * @public
   */
  PrimaryPartner?: QualificationsAssociationPartner | undefined;

  /**
   * The list of all partner profile and account identifiers currently associated under the primary partner. This field is null when the
   * status is `NOT_ASSOCIATED`.
   *
   * @public
   */
  AssociatedPartners?: QualificationsAssociationPartner[] | undefined;

  /**
   * The timestamp when the qualifications association was last updated, in ISO 8601 format. This field is null when the status is
   * `NOT_ASSOCIATED`.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetQualificationsAssociationTaskRequest {
  /**
   * The catalog in which to look up the qualifications association task. Valid values: `AWS`, `Sandbox`.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * Your partner identifier. You can provide either a partner ID (for example, `partner-abc123`) or a partner ARN. You must own this
   * identifier.
   *
   * @public
   */
  Identifier: string | undefined;
}

/**
 * @public
 */
export interface GetQualificationsAssociationTaskResponse {
  /**
   * The catalog identifier echoed from the request.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The Amazon Resource Name (ARN) that uniquely identifies your partner resource.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * Your unique partner identifier in the AWS Partner Network.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The unique identifier of the qualifications association task, in the format `pqatask-[a-z2-7]\{13\}`.
   *
   * @public
   */
  TaskId: string | undefined;

  /**
   * The current status of the qualifications association task. Valid values: `IN_PROGRESS`, `SUCCEEDED`.
   *
   * @public
   */
  Status: QualificationsAssociationTaskStatus | undefined;

  /**
   * The primary partner's profile and account identifiers that the task is associating qualifications with.
   *
   * @public
   */
  PrimaryPartner: QualificationsAssociationPartner | undefined;

  /**
   * The timestamp when the qualifications association task started, in ISO 8601 format.
   *
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * The timestamp when the qualifications association task ended, in ISO 8601 format. This field is present only when the status is
   * `SUCCEEDED`.
   *
   * @public
   */
  EndedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetQualificationsDisassociationTaskRequest {
  /**
   * The catalog in which to look up the qualifications disassociation task. Valid values: `AWS`, `Sandbox`.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * Your partner identifier. You can provide either a partner ID (for example, `partner-abc123`) or a partner ARN. You must own this
   * identifier.
   *
   * @public
   */
  Identifier: string | undefined;
}

/**
 * @public
 */
export interface GetQualificationsDisassociationTaskResponse {
  /**
   * The catalog identifier echoed from the request.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The Amazon Resource Name (ARN) that uniquely identifies your partner resource.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * Your unique partner identifier in the AWS Partner Network.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The unique identifier of the qualifications disassociation task, in the format `pqdtask-[a-z2-7]\{13\}`.
   *
   * @public
   */
  TaskId: string | undefined;

  /**
   * The current status of the qualifications disassociation task. Valid values: `IN_PROGRESS`, `SUCCEEDED`.
   *
   * @public
   */
  Status: QualificationsDisassociationTaskStatus | undefined;

  /**
   * The primary partner's profile and account identifiers that the task is disassociating qualifications from.
   *
   * @public
   */
  AssociatedPartner: QualificationsAssociationPartner | undefined;

  /**
   * The timestamp when the qualifications disassociation task started, in ISO 8601 format.
   *
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * The timestamp when the qualifications disassociation task ended, in ISO 8601 format. This field is present only when the status is
   * `SUCCEEDED`.
   *
   * @public
   */
  EndedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetVerificationRequest {
  /**
   * The type of verification to retrieve information for. Valid values include business verification for company registration details and
   * registrant verification for individual identity confirmation.
   *
   * @public
   */
  VerificationType: VerificationType | undefined;
}

/**
 * Contains the response information from a registrant verification process, including any verification-specific data and next steps for
 * the individual verification workflow.
 *
 * @public
 */
export interface RegistrantVerificationResponse {
  /**
   * A secure URL where the registrant can complete additional verification steps, such as document upload or identity confirmation through
   * a third-party verification service.
   *
   * @public
   */
  CompletionUrl: string | undefined;

  /**
   * The timestamp when the completion URL expires and is no longer valid for accessing the verification workflow.
   *
   * @public
   */
  CompletionUrlExpiresAt: Date | undefined;
}

/**
 * A union structure containing the response details specific to different types of verification processes, providing type-specific
 * information and results.
 *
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
   * The response details from a business verification process, including verification results and any additional business information
   * discovered.
   *
   * @public
   */
  export interface BusinessVerificationResponseMember {
    BusinessVerificationResponse: BusinessVerificationResponse;
    RegistrantVerificationResponse?: never;
    $unknown?: never;
  }

  /**
   * The response details from a registrant verification process, including verification results and any additional steps required for
   * identity confirmation.
   *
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
   * The type of verification that was requested and processed.
   *
   * @public
   */
  VerificationType: VerificationType | undefined;

  /**
   * The current status of the verification process. Possible values include pending, in-progress, completed, failed, or expired.
   *
   * @public
   */
  VerificationStatus: VerificationStatus | undefined;

  /**
   * Additional information explaining the current verification status, particularly useful when the status indicates a failure or requires
   * additional action.
   *
   * @public
   */
  VerificationStatusReason?: string | undefined;

  /**
   * Detailed response information specific to the type of verification performed, including any verification-specific data or results.
   *
   * @public
   */
  VerificationResponseDetails: VerificationResponseDetails | undefined;

  /**
   * The timestamp when the verification process was initiated.
   *
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * The timestamp when the verification process was completed. This field is null if the verification is still in progress.
   *
   * @public
   */
  CompletedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListPartnersRequest {
  /**
   * The catalog identifier to list partners from.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The token for retrieving the next page of results in paginated responses.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * A summary view of a partner account containing basic information for listing purposes.
 *
 * @public
 */
export interface PartnerSummary {
  /**
   * The catalog identifier for the partner account.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the partner account.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The unique identifier of the partner account.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The legal name of the partner organization.
   *
   * @public
   */
  LegalName: string | undefined;

  /**
   * The timestamp when the partner account was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListPartnersResponse {
  /**
   * A list of partner summaries including basic information about each partner account.
   *
   * @public
   */
  PartnerSummaryList: PartnerSummary[] | undefined;

  /**
   * The token for retrieving the next page of results if more results are available.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * The Amazon Resource Name (ARN) of the resource to list tags for.
   *
   * @public
   */
  ResourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * The Amazon Resource Name (ARN) of the resource that the tags are associated with.
   *
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * A list of tags associated with the specified resource.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface PutAllianceLeadContactRequest {
  /**
   * The catalog identifier for the partner account.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The unique identifier of the partner account.
   *
   * @public
   */
  Identifier: string | undefined;

  /**
   * The alliance lead contact information to set for the partner account.
   *
   * @public
   */
  AllianceLeadContact: AllianceLeadContact | undefined;

  /**
   * The verification code sent to the alliance lead contact's email to confirm the update.
   *
   * @public
   */
  EmailVerificationCode?: string | undefined;
}

/**
 * @public
 */
export interface PutAllianceLeadContactResponse {
  /**
   * The catalog identifier for the partner account.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the partner account.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The unique identifier of the partner account.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The updated alliance lead contact information.
   *
   * @public
   */
  AllianceLeadContact: AllianceLeadContact | undefined;
}

/**
 * @public
 */
export interface PutProfileVisibilityRequest {
  /**
   * The catalog identifier for the partner account.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The unique identifier of the partner account.
   *
   * @public
   */
  Identifier: string | undefined;

  /**
   * The visibility setting to apply to the partner profile.
   *
   * @public
   */
  Visibility: ProfileVisibility | undefined;
}

/**
 * @public
 */
export interface PutProfileVisibilityResponse {
  /**
   * The catalog identifier for the partner account.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the partner account.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The unique identifier of the partner account.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The updated visibility setting for the partner profile.
   *
   * @public
   */
  Visibility: ProfileVisibility | undefined;

  /**
   * The unique identifier of the partner profile.
   *
   * @public
   */
  ProfileId: string | undefined;
}

/**
 * @public
 */
export interface StartProfileUpdateTaskRequest {
  /**
   * The catalog identifier for the partner account.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The unique identifier of the partner account.
   *
   * @public
   */
  Identifier: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The details of the profile updates to be performed.
   *
   * @public
   */
  TaskDetails: TaskDetails | undefined;
}

/**
 * @public
 */
export interface StartProfileUpdateTaskResponse {
  /**
   * The catalog identifier for the partner account.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the started profile update task.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The unique identifier of the partner account.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The unique identifier of the started profile update task.
   *
   * @public
   */
  TaskId: string | undefined;

  /**
   * The details of the profile update task that was started.
   *
   * @public
   */
  TaskDetails: TaskDetails | undefined;

  /**
   * The timestamp when the profile update task was started.
   *
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * The current status of the profile update task (in progress).
   *
   * @public
   */
  Status: ProfileTaskStatus | undefined;

  /**
   * The timestamp when the profile update task ended (null for in-progress tasks).
   *
   * @public
   */
  EndedAt?: Date | undefined;

  /**
   * A list of error details if any errors occurred during the profile update task.
   *
   * @public
   */
  ErrorDetailList?: ErrorDetail[] | undefined;
}

/**
 * @public
 */
export interface StartQualificationsAssociationTaskRequest {
  /**
   * The catalog in which to perform the qualifications association. Valid values: `AWS`, `Sandbox`.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * Your partner identifier. You can provide either a partner ID (for example, `partner-abc123`) or a partner ARN. You must own this
   * identifier.
   *
   * @public
   */
  Identifier: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The primary (acquiring) partner's profile and account identifier to associate qualifications with. You must provide at least one of
   * `ProfileId` or `AccountId`. You cannot specify yourself as the primary partner.
   *
   * @public
   */
  PrimaryPartner: QualificationsAssociationPartner | undefined;
}

/**
 * @public
 */
export interface StartQualificationsAssociationTaskResponse {
  /**
   * The catalog identifier echoed from the request.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The Amazon Resource Name (ARN) that uniquely identifies your partner resource.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * Your unique partner identifier in the AWS Partner Network.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The unique identifier of the started qualifications association task, in the format `pqatask-[a-z2-7]\{13\}`.
   *
   * @public
   */
  TaskId: string | undefined;

  /**
   * The current status of the qualifications association task. The initial value is `IN_PROGRESS`.
   *
   * @public
   */
  Status: QualificationsAssociationTaskStatus | undefined;

  /**
   * The resolved primary partner's profile and account identifiers, including both `ProfileId` and `AccountId`.
   *
   * @public
   */
  PrimaryPartner: QualificationsAssociationPartner | undefined;

  /**
   * The timestamp when the qualifications association task started, in ISO 8601 format.
   *
   * @public
   */
  StartedAt: Date | undefined;
}

/**
 * @public
 */
export interface StartQualificationsDisassociationTaskRequest {
  /**
   * The catalog in which to perform the qualifications disassociation. Valid values: `AWS`, `Sandbox`.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * Your partner identifier. You can provide either a partner ID (for example, `partner-abc123`) or a partner ARN. You must own this
   * identifier.
   *
   * @public
   */
  Identifier: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The primary partner's profile and account identifier that you are currently associated with and will disassociate from. You must
   * provide at least one of `ProfileId` or `AccountId`. The specified partner must match your current primary association.
   *
   * @public
   */
  AssociatedPartner: QualificationsAssociationPartner | undefined;
}

/**
 * @public
 */
export interface StartQualificationsDisassociationTaskResponse {
  /**
   * The catalog identifier echoed from the request.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The Amazon Resource Name (ARN) that uniquely identifies your partner resource.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * Your unique partner identifier in the AWS Partner Network.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The unique identifier of the started qualifications disassociation task, in the format `pqdtask-[a-z2-7]\{13\}`.
   *
   * @public
   */
  TaskId: string | undefined;

  /**
   * The current status of the qualifications disassociation task. The initial value is `IN_PROGRESS`.
   *
   * @public
   */
  Status: QualificationsDisassociationTaskStatus | undefined;

  /**
   * The resolved primary partner's profile and account identifiers that the task is disassociating qualifications from.
   *
   * @public
   */
  AssociatedPartner: QualificationsAssociationPartner | undefined;

  /**
   * The timestamp when the qualifications disassociation task started, in ISO 8601 format.
   *
   * @public
   */
  StartedAt: Date | undefined;
}

/**
 * @public
 */
export interface PutBusinessPlanSettingsRequest {
  /**
   * The catalog to update the settings for. The setting applies only to this catalog. Use one of the following values:
   *
   * - `AWS` - For production.
   * - `Sandbox` - For testing.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * Specifies whether you allow AWS to make changes to your business plans in the catalog. If you don't provide a value, the current value
   * doesn't change.
   *
   * @public
   */
  AllowAwsEngagement?: AwsEngagement | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a
   * request with the same token and the same parameters, the operation doesn't make the change again and returns the result of the first
   * request. If you use the same token with different parameters, the operation returns a `ConflictException`. If you use an AWS SDK and
   * don't provide a token, the SDK generates one.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface PutBusinessPlanSettingsResponse {
  /**
   * Indicates whether you allow AWS to make changes to your business plans in the catalog.
   *
   * @public
   */
  AllowAwsEngagement: AwsEngagement | undefined;

  /**
   * The date and time when the setting last changed, in ISO 8601 format (UTC). If the request didn't change the setting, this is the time
   * of the earlier change. The response doesn't include this field if the setting has never been set in the catalog.
   *
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface SendEmailVerificationCodeRequest {
  /**
   * The catalog identifier for the partner account.
   *
   * @public
   */
  Catalog: string | undefined;

  /**
   * The email address to send the verification code to.
   *
   * @public
   */
  Email: string | undefined;
}

/**
 * @public
 */
export interface SendEmailVerificationCodeResponse {}

/**
 * Contains the personal information required for verifying an individual's identity as part of the partner registration process in AWS
 * Partner Central.
 *
 * @public
 */
export interface RegistrantVerificationDetails {}

/**
 * A union structure containing the specific details required for different types of verification processes supported by AWS Partner
 * Central.
 *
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
   * The business verification details to be used when starting a business verification process.
   *
   * @public
   */
  export interface BusinessVerificationDetailsMember {
    BusinessVerificationDetails: BusinessVerificationDetails;
    RegistrantVerificationDetails?: never;
    $unknown?: never;
  }

  /**
   * The registrant verification details to be used when starting an individual identity verification process.
   *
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
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This prevents duplicate verification
   * processes from being started accidentally.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The specific details required for the verification process, including business information for business verification or personal
   * information for registrant verification.
   *
   * @public
   */
  VerificationDetails?: VerificationDetails | undefined;
}

/**
 * @public
 */
export interface StartVerificationResponse {
  /**
   * The type of verification that was started based on the provided verification details.
   *
   * @public
   */
  VerificationType: VerificationType | undefined;

  /**
   * The initial status of the verification process after it has been started. Typically this will be pending or in-progress.
   *
   * @public
   */
  VerificationStatus: VerificationStatus | undefined;

  /**
   * Additional information about the initial verification status, including any immediate feedback about the submitted verification
   * details.
   *
   * @public
   */
  VerificationStatusReason?: string | undefined;

  /**
   * Initial response details specific to the type of verification started, which may include next steps or additional requirements.
   *
   * @public
   */
  VerificationResponseDetails: VerificationResponseDetails | undefined;

  /**
   * The timestamp when the verification process was successfully initiated.
   *
   * @public
   */
  StartedAt: Date | undefined;

  /**
   * The timestamp when the verification process was completed. This field is typically null for newly started verifications unless they
   * complete immediately.
   *
   * @public
   */
  CompletedAt?: Date | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * The Amazon Resource Name (ARN) of the resource to tag.
   *
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * A list of tags to add or update for the specified resource.
   *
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
   * The Amazon Resource Name (ARN) of the resource to remove tags from.
   *
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * A list of tag keys to remove from the specified resource.
   *
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceResponse {}
