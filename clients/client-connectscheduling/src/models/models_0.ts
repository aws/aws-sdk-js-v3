// smithy-typescript generated code
import type {
  ApprovalType,
  DurationUnit,
  RuleFailureAction,
  TimeOffStatus,
  TimeOffValidationCode,
  TimeOffValidationSeverity,
} from "./enums";

/**
 * Information about the identity that performed an action on a time off request: a Connect Customer user or an IAM or AWS STS identity.
 * Exactly one member is set.
 *
 * @public
 */
export type ActorInfo =
  | ActorInfo.AWSIdentityArnMember
  | ActorInfo.ConnectUserArnMember
  | ActorInfo.$UnknownMember;

/**
 * @public
 */
export namespace ActorInfo {
  /**
   * The ARN of the Connect Customer user who performed the action.
   *
   * @public
   */
  export interface ConnectUserArnMember {
    ConnectUserArn: string;
    AWSIdentityArn?: never;
    $unknown?: never;
  }

  /**
   * The IAM or AWS STS ARN of the identity that performed the action. Present when that identity is not a Connect Customer user.
   *
   * @public
   */
  export interface AWSIdentityArnMember {
    ConnectUserArn?: never;
    AWSIdentityArn: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    ConnectUserArn?: never;
    AWSIdentityArn?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    ConnectUserArn: (value: string) => T;
    AWSIdentityArn: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The request for `ApproveTimeOff`.
 *
 * @public
 */
export interface ApproveTimeOffRequest {
  /**
   * The identifier of the Connect Customer instance. This can be the ID or the ARN of the instance. You can [find the instance
   * ID](https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html) in the Amazon Resource Name (ARN) of the instance.
   *
   * @public
   */
  InstanceId: string | undefined;

  /**
   * The identifier of the user who the time off request belongs to. This can be the ID or the ARN of the user.
   *
   * @public
   */
  UserId: string | undefined;

  /**
   * The unique identifier of the time off request to approve. If the time off request doesn't belong to `UserId`, the operation returns
   * `ResourceNotFoundException`.
   *
   * @public
   */
  TimeOffId: string | undefined;

  /**
   * A description recorded with the approval. `GetTimeOff` doesn't return it.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Controls what happens when a configured rule fails. `REJECT`, the default, records an `ERROR` and leaves the request `REJECTED`.
   * `OVERRIDE` records a `WARNING` and approves the request, like the *Override time off rules* option in the Connect Customer admin
   * website. `OVERRIDE` never waives `CONFLICTING_TIME_OFF_REQUEST`.
   *
   * @public
   */
  RuleFailureAction?: RuleFailureAction | undefined;
}

/**
 * The response for `ApproveTimeOff`.
 *
 * @public
 */
export interface ApproveTimeOffResponse {}

/**
 * An input field that failed validation.
 *
 * @public
 */
export interface ValidationExceptionField {
  /**
   * The path to the field that failed validation, using JSON pointer-style dotted notation for nested members.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * A message describing why the field failed validation.
   *
   * @public
   */
  Message: string | undefined;
}

/**
 * The request for `CancelTimeOff`.
 *
 * @public
 */
export interface CancelTimeOffRequest {
  /**
   * The identifier of the Connect Customer instance. This can be the ID or the ARN of the instance. You can [find the instance
   * ID](https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html) in the Amazon Resource Name (ARN) of the instance.
   *
   * @public
   */
  InstanceId: string | undefined;

  /**
   * The identifier of the user who the time off request belongs to. This can be the ID or the ARN of the user.
   *
   * @public
   */
  UserId: string | undefined;

  /**
   * The unique identifier of the time off request to cancel. If the time off request doesn't belong to `UserId`, the operation returns
   * `ResourceNotFoundException`.
   *
   * @public
   */
  TimeOffId: string | undefined;

  /**
   * A description recorded with the cancellation. It replaces the description of the time off request. If you omit it, the request's
   * description is removed.
   *
   * @public
   */
  Description?: string | undefined;
}

/**
 * The response for `CancelTimeOff`.
 *
 * @public
 */
export interface CancelTimeOffResponse {}

/**
 * The request for `CreateTimeOff`.
 *
 * @public
 */
export interface CreateTimeOffRequest {
  /**
   * The identifier of the Connect Customer instance. This can be the ID or the ARN of the instance. You can [find the instance
   * ID](https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html) in the Amazon Resource Name (ARN) of the instance.
   *
   * @public
   */
  InstanceId: string | undefined;

  /**
   * The identifier of the user who the time off request is for. This can be the ID or the ARN of the user.
   *
   * @public
   */
  UserId: string | undefined;

  /**
   * The identifier of the shift activity that defines the type of time off being requested. This can be the ID or the ARN of the shift
   * activity. It must be a time off activity. Activities that aren't set as *Requestable* are accepted.
   *
   * @public
   */
  ShiftActivityId: string | undefined;

  /**
   * The start of the time off window, inclusive. It must be no earlier than one year before the current date. Connect Customer stores the
   * value as sent, to the millisecond.
   *
   * @public
   */
  StartAt: Date | undefined;

  /**
   * The end of the time off window, exclusive. It must be after `StartAt` and no later than 24 months after the current date. Connect
   * Customer stores the value as sent, to the millisecond.
   *
   * @public
   */
  EndAt: Date | undefined;

  /**
   * A description recorded on the time off request. If you omit it, the request has no description.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Controls who approves the request. `AWAIT_APPROVAL` waits for an `ApproveTimeOff` or `RejectTimeOff` call. `AUTOMATIC` has Connect
   * Customer decide the request. For details, see `CreateTimeOff`.
   *
   * @public
   */
  ApprovalType: ApprovalType | undefined;

  /**
   * Controls what happens when a configured rule fails. `REJECT`, the default, records an `ERROR` and ends the request `REJECTED`, unless
   * the whole window is in the past. `OVERRIDE` records a `WARNING` and ends the request `APPROVED`, like the *Override time off rules*
   * option in the Connect Customer admin website. `OVERRIDE` requires `AUTOMATIC`. With `AWAIT_APPROVAL`, `OVERRIDE` fails with
   * `ValidationException`. Set it on `ApproveTimeOff` instead. `OVERRIDE` never waives `CONFLICTING_TIME_OFF_REQUEST`.
   *
   * @public
   */
  RuleFailureAction?: RuleFailureAction | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If this token
   * matches a previous request, Connect Customer returns the result of that request and doesn't create another time off request. If you
   * don't provide a token, the AWS SDK populates this field. If you reuse a client token with a different request body, the request fails
   * with `ValidationException`. For more information about idempotency, see [Making retries safe with idempotent
   * APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/).
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * The response for `CreateTimeOff`.
 *
 * @public
 */
export interface CreateTimeOffResponse {
  /**
   * The identifier of the time off request.
   *
   * @public
   */
  TimeOffId: string | undefined;
}

/**
 * The request for `GetTimeOff`.
 *
 * @public
 */
export interface GetTimeOffRequest {
  /**
   * The identifier of the Connect Customer instance. This can be the ID or the ARN of the instance. You can [find the instance
   * ID](https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html) in the Amazon Resource Name (ARN) of the instance.
   *
   * @public
   */
  InstanceId: string | undefined;

  /**
   * The identifier of the user who the time off request belongs to. This can be the ID or the ARN of the user.
   *
   * @public
   */
  UserId: string | undefined;

  /**
   * The identifier of the time off request. If the time off request doesn't belong to `UserId`, the operation returns
   * `ResourceNotFoundException`.
   *
   * @public
   */
  TimeOffId: string | undefined;
}

/**
 * A warning or failure produced while processing the time off request.
 *
 * @public
 */
export interface TimeOffValidationResult {
  /**
   * The severity of the validation result. `WARNING` is a breach of the configured rules that is not enough to reject the request, either
   * because of the rules configuration or because the caller sent `RuleFailureAction` `OVERRIDE`. `ERROR` is a reason the request was
   * rejected.
   *
   * @public
   */
  Severity: TimeOffValidationSeverity | undefined;

  /**
   * The specific reason for the validation result. New values may be added, so treat an unrecognized value as a generic failure of the
   * reported severity.
   *
   * - `INSUFFICIENT_USER_TIME_OFF_BALANCE`: the user's time off balance for the activity is less than the time this request deducts.
   *   Connect Customer deducts only working time in the window. For details, see [How the system calculates time off
   *   deductions](https://docs.aws.amazon.com/connect/latest/adminguide/upload-timeoff-balance.html#how-system-calculates-time-off-deductions)
   *   in the *Connect Customer Administrator Guide*.
   * - `INSUFFICIENT_GROUP_TIME_OFF_ALLOWANCE`: the time off allowance of the user's forecast group or demand group for the activity is too
   *   low for this request.
   * - `INSUFFICIENT_STAFFING_GROUP_TIME_OFF_ALLOWANCE`: the daily time off allowance of the user's staffing group for the activity is too
   *   low for this request.
   * - `CONFLICTING_TIME_OFF_REQUEST`: the request overlaps another time off request for the user that is `APPROVED` or being approved.
   *   Requests in `AWAITING_APPROVAL` don't count. For `CreateTimeOff` with `AUTOMATIC`, overlapping overtime and voluntary time off also
   *   count.
   *
   * @public
   */
  Code: TimeOffValidationCode | undefined;
}

/**
 * The response for `GetTimeOff`.
 *
 * @public
 */
export interface GetTimeOffResponse {
  /**
   * The identifier of the time off request.
   *
   * @public
   */
  TimeOffId: string | undefined;

  /**
   * The identifier of the user the time off is for.
   *
   * @public
   */
  UserId: string | undefined;

  /**
   * The identifier of the shift activity for the time off request.
   *
   * @public
   */
  ShiftActivityId: string | undefined;

  /**
   * The start of the time off window, inclusive, as sent to `CreateTimeOff`.
   *
   * @public
   */
  StartAt: Date | undefined;

  /**
   * The end of the time off window, exclusive, as sent to `CreateTimeOff`.
   *
   * @public
   */
  EndAt: Date | undefined;

  /**
   * The status of the time off request.
   *
   * - `PENDING`: Connect Customer is processing a change to the request, which then changes to another status. An edit in the Connect
   *   Customer admin website can also make a request `PENDING`, so an `APPROVED` request can become `PENDING` and then end `APPROVED` or
   *   `REJECTED`.
   * - `AWAITING_APPROVAL`: the request is waiting for an `ApproveTimeOff` or `RejectTimeOff` call.
   *
   * @public
   */
  Status: TimeOffStatus | undefined;

  /**
   * The description of the time off request. `CreateTimeOff` sets it, and `CancelTimeOff` replaces or removes it. An edit in the Connect
   * Customer admin website can also change it. `GetTimeOff` doesn't return descriptions sent with `ApproveTimeOff` or `RejectTimeOff`.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Warnings or failures produced while processing the time off request.
   *
   * @public
   */
  ValidationResults?: TimeOffValidationResult[] | undefined;

  /**
   * The identity that created the request. Immutable for the life of the request.
   *
   * @public
   */
  CreatedBy: ActorInfo | undefined;

  /**
   * The timestamp when the time off request was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The identity that made the most recent `ApproveTimeOff`, `RejectTimeOff`, or `CancelTimeOff` call on the request, or took the same
   * action in the Connect Customer admin website. Absent until one of those actions is taken, including after Connect Customer decides an
   * `AUTOMATIC` request. `UpdatedAt` also changes when a `PENDING` request changes to another status and for other edits, which don't set
   * `UpdatedBy`.
   *
   * @public
   */
  UpdatedBy?: ActorInfo | undefined;

  /**
   * The timestamp when the time off request was last modified.
   *
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * A length of time, expressed as a value and the unit it is counted in.
 *
 * @public
 */
export interface Duration {
  /**
   * The number of units of time. You can use a negative value to report an overdrawn balance. The value must be within 876,000 hours (100
   * years) of zero: at most 52,560,000 `MINUTES`, 876,000 `HOURS`, or 36,500 `DAYS`.
   *
   * @public
   */
  Value: number | undefined;

  /**
   * The unit the value is counted in.
   *
   * @public
   */
  Unit: DurationUnit | undefined;
}

/**
 * The request for `PutTimeOffBalance`.
 *
 * @public
 */
export interface PutTimeOffBalanceRequest {
  /**
   * The identifier of the Connect Customer instance. This can be the ID or the ARN of the instance. You can [find the instance
   * ID](https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html) in the Amazon Resource Name (ARN) of the instance.
   *
   * @public
   */
  InstanceId: string | undefined;

  /**
   * The identifier of the user whose balance is being updated. This can be the ID or the ARN of the user.
   *
   * @public
   */
  UserId: string | undefined;

  /**
   * The identifier of the shift activity that the balance applies to. This can be the ID or the ARN of the shift activity.
   *
   * @public
   */
  ShiftActivityId: string | undefined;

  /**
   * The new time off balance for the user and activity. It replaces the existing balance.
   *
   * @public
   */
  Balance: Duration | undefined;
}

/**
 * The response for `PutTimeOffBalance`.
 *
 * @public
 */
export interface PutTimeOffBalanceResponse {}

/**
 * The request for `RejectTimeOff`.
 *
 * @public
 */
export interface RejectTimeOffRequest {
  /**
   * The identifier of the Connect Customer instance. This can be the ID or the ARN of the instance. You can [find the instance
   * ID](https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html) in the Amazon Resource Name (ARN) of the instance.
   *
   * @public
   */
  InstanceId: string | undefined;

  /**
   * The identifier of the user who the time off request belongs to. This can be the ID or the ARN of the user.
   *
   * @public
   */
  UserId: string | undefined;

  /**
   * The unique identifier of the time off request to reject. If the time off request doesn't belong to `UserId`, the operation returns
   * `ResourceNotFoundException`.
   *
   * @public
   */
  TimeOffId: string | undefined;

  /**
   * A description recorded with the rejection, such as the reason. `GetTimeOff` doesn't return it.
   *
   * @public
   */
  Description?: string | undefined;
}

/**
 * The response for `RejectTimeOff`.
 *
 * @public
 */
export interface RejectTimeOffResponse {}
