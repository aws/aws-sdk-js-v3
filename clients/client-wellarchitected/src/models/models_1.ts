// smithy-typescript generated code
import type { PermissionType, ShareStatus } from "./enums";
import type { Workload } from "./models_0";

/**
 * Output of an update workload call.
 *
 * @public
 */
export interface UpdateWorkloadOutput {
  /**
   * A workload return object.
   *
   * @public
   */
  Workload?: Workload | undefined;
}

/**
 * Input for Update Workload Share
 *
 * @public
 */
export interface UpdateWorkloadShareInput {
  /**
   * The ID associated with the share.
   *
   * @public
   */
  ShareId: string | undefined;

  /**
   * The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.
   *
   * @public
   */
  WorkloadId: string | undefined;

  /**
   * Permission granted on a share request.
   *
   * @public
   */
  PermissionType: PermissionType | undefined;
}

/**
 * A workload share return object.
 *
 * @public
 */
export interface WorkloadShare {
  /**
   * The ID associated with the share.
   *
   * @public
   */
  ShareId?: string | undefined;

  /**
   * An Amazon Web Services account ID.
   *
   * @public
   */
  SharedBy?: string | undefined;

  /**
   * The Amazon Web Services account ID, organization ID, or organizational unit (OU) ID with which the workload, lens, profile, or review
   * template is shared.
   *
   * @public
   */
  SharedWith?: string | undefined;

  /**
   * Permission granted on a share request.
   *
   * @public
   */
  PermissionType?: PermissionType | undefined;

  /**
   * The status of the share request.
   *
   * @public
   */
  Status?: ShareStatus | undefined;

  /**
   * The name of the workload.
   *
   * The name must be unique within an account within an Amazon Web Services Region. Spaces and capitalization are ignored when checking for
   * uniqueness.
   *
   * @public
   */
  WorkloadName?: string | undefined;

  /**
   * The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.
   *
   * @public
   */
  WorkloadId?: string | undefined;
}

/**
 * Input for Update Workload Share
 *
 * @public
 */
export interface UpdateWorkloadShareOutput {
  /**
   * The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.
   *
   * @public
   */
  WorkloadId?: string | undefined;

  /**
   * A workload share return object.
   *
   * @public
   */
  WorkloadShare?: WorkloadShare | undefined;
}

/**
 * @public
 */
export interface UpgradeLensReviewInput {
  /**
   * The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.
   *
   * @public
   */
  WorkloadId: string | undefined;

  /**
   * The alias of the lens.
   *
   * For Amazon Web Services official lenses, this is either the lens alias, such as `serverless`, or the lens ARN, such as
   * `arn:aws:wellarchitected:us-east-1::lens/serverless`. Note that some operations (such as ExportLens and CreateLensShare) are not
   * permitted on Amazon Web Services official lenses.
   *
   * For custom lenses, this is the lens ARN, such as
   * `arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef`.
   *
   * Each lens is identified by its LensSummary$LensAlias.
   *
   * @public
   */
  LensAlias: string | undefined;

  /**
   * The name of the milestone in a workload.
   *
   * Milestone names must be unique within a workload.
   *
   * @public
   */
  MilestoneName: string | undefined;

  /**
   * A unique case-sensitive string used to ensure that this request is idempotent (executes only once).
   *
   * You should not reuse the same token for other requests. If you retry a request with the same client request token and the same
   * parameters after the original request has completed successfully, the result of the original request is returned.
   *
   * > **Important:** This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically
   * > generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will
   * > fail.
   *
   * @public
   */
  ClientRequestToken?: string | undefined;
}

/**
 * @public
 */
export interface UpgradeProfileVersionInput {
  /**
   * The ID assigned to the workload. This ID is unique within an Amazon Web Services Region.
   *
   * @public
   */
  WorkloadId: string | undefined;

  /**
   * The profile ARN.
   *
   * @public
   */
  ProfileArn: string | undefined;

  /**
   * The name of the milestone in a workload.
   *
   * Milestone names must be unique within a workload.
   *
   * @public
   */
  MilestoneName?: string | undefined;

  /**
   * A unique case-sensitive string used to ensure that this request is idempotent (executes only once).
   *
   * You should not reuse the same token for other requests. If you retry a request with the same client request token and the same
   * parameters after the original request has completed successfully, the result of the original request is returned.
   *
   * > **Important:** This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically
   * > generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will
   * > fail.
   *
   * @public
   */
  ClientRequestToken?: string | undefined;
}

/**
 * @public
 */
export interface UpgradeReviewTemplateLensReviewInput {
  /**
   * The ARN of the review template.
   *
   * @public
   */
  TemplateArn: string | undefined;

  /**
   * The alias of the lens.
   *
   * For Amazon Web Services official lenses, this is either the lens alias, such as `serverless`, or the lens ARN, such as
   * `arn:aws:wellarchitected:us-east-1::lens/serverless`. Note that some operations (such as ExportLens and CreateLensShare) are not
   * permitted on Amazon Web Services official lenses.
   *
   * For custom lenses, this is the lens ARN, such as
   * `arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef`.
   *
   * Each lens is identified by its LensSummary$LensAlias.
   *
   * @public
   */
  LensAlias: string | undefined;

  /**
   * A unique case-sensitive string used to ensure that this request is idempotent (executes only once).
   *
   * You should not reuse the same token for other requests. If you retry a request with the same client request token and the same
   * parameters after the original request has completed successfully, the result of the original request is returned.
   *
   * > **Important:** This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically
   * > generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will
   * > fail.
   *
   * @public
   */
  ClientRequestToken?: string | undefined;
}
