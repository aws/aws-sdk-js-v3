// smithy-typescript generated code
import type { DeliveryMethod, DeliveryState, DeliveryStatus } from "./enums";

/**
 * @public
 */
export interface CreateDataSubscriptionInput {
  /**
   * The catalog the subscription belongs to.
   * @public
   */
  catalog: string | undefined;

  /**
   * The name of the dataset to subscribe to.
   * @public
   */
  datasetName: string | undefined;

  /**
   * How the dataset is delivered.
   * @public
   */
  deliveryMethod: DeliveryMethod | undefined;

  /**
   * The ARN of the S3 bucket in the caller's account that receives deliveries.
   * @public
   */
  s3Arn: string | undefined;

  /**
   * The ARN of the caller-owned KMS key used to encrypt delivered objects.
   * @public
   */
  kmsKeyArn: string | undefined;

  /**
   * A unique, case-sensitive identifier that ensures the idempotency of the request. Reusing a token within 24 hours with the same
   * parameters returns the original subscription; reusing it with different parameters is rejected.
   * @public
   */
  clientToken?: string | undefined;

  /**
   * Optional tags to apply to the subscription at creation (tag-on-create). Up to 50 tags; key length 1-128, value length 0-256; keys
   * beginning with the reserved `aws:` prefix are rejected. The backend authorizes the tags (aws:RequestTag / aws:TagKeys) and registers
   * them with Tagris as part of the create.
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateDataSubscriptionOutput {
  /**
   * The ARN of the created data subscription.
   * @public
   */
  dataSubscriptionIdentifier: string | undefined;
}

/**
 * @public
 */
export interface DeleteDataSubscriptionInput {
  /**
   * The catalog the subscription belongs to.
   * @public
   */
  catalog: string | undefined;

  /**
   * The ARN of the data subscription to delete.
   * @public
   */
  dataSubscriptionIdentifier: string | undefined;
}

/**
 * @public
 */
export interface DeleteDataSubscriptionOutput {}

/**
 * @public
 */
export interface GetDataSubscriptionInput {
  /**
   * The catalog the subscription belongs to.
   * @public
   */
  catalog: string | undefined;

  /**
   * The ARN of the data subscription.
   * @public
   */
  dataSubscriptionIdentifier: string | undefined;
}

/**
 * Progress of the initial delivery, which is the first fill of the dataset's history. Present while deliveryState is INITIAL_DELIVERY.
 * Delivery is complete when daysDelivered equals daysTotal.
 * @public
 */
export interface InitialDeliveryProgress {
  /**
   * The number of days of history delivered to your bucket so far. Zero before the first day is delivered.
   * @public
   */
  daysDelivered?: number | undefined;

  /**
   * The total number of days of history the initial delivery covers, from the dataset's first available date up to the most recent complete
   * day.
   * @public
   */
  daysTotal?: number | undefined;
}

/**
 * @public
 */
export interface GetDataSubscriptionOutput {
  /**
   * The ARN of a data subscription.
   * @public
   */
  dataSubscriptionIdentifier: string | undefined;

  /**
   * Specifies the catalog associated with the request.
   * @public
   */
  catalog: string | undefined;

  /**
   * Specifies the name of a dataset. A bare dataset name (not an ARN); the resource ARN is composed by the runtime/authorizer.
   * @public
   */
  datasetName: string | undefined;

  /**
   * How a dataset is delivered.
   * @public
   */
  deliveryMethod: DeliveryMethod | undefined;

  /**
   * The ARN of an S3 bucket.
   * @public
   */
  s3Arn: string | undefined;

  /**
   * The ARN of a KMS key.
   * @public
   */
  kmsKeyArn: string | undefined;

  /**
   * When the subscription was created.
   * @public
   */
  createTimestamp: Date | undefined;

  /**
   * The extract date through which data has been delivered. Absent until the first successful delivery.
   * @public
   */
  deliveryCompleteness?: Date | undefined;

  /**
   * The lifecycle state of the subscription.
   * @public
   */
  deliveryStatus: DeliveryStatus | undefined;

  /**
   * Additional detail about the delivery status, when available.
   * @public
   */
  deliveryStatusMessage?: string | undefined;

  /**
   * When the subscription was deleted. Present only on deleted subscriptions.
   * @public
   */
  deleteTimestamp?: Date | undefined;

  /**
   * The delivery state of the subscription, summarizing whether data is arriving in your bucket as expected. See DeliveryState for what
   * each value means. Absent when the service cannot determine it.
   * @public
   */
  deliveryState?: DeliveryState | undefined;

  /**
   * The extract date through which data has been delivered to your bucket. Same value as deliveryCompleteness; prefer this member. Absent
   * until the first successful delivery.
   * @public
   */
  deliveredThrough?: Date | undefined;

  /**
   * When the most recent delivery cycle finished. Absent until a delivery cycle has finished.
   * @public
   */
  lastDeliveryTime?: Date | undefined;

  /**
   * A message that explains the delivery state. Present when deliveryState is ACTION_NEEDED, where it describes why the last write to your
   * bucket was refused so you can fix the bucket policy or KMS key.
   * @public
   */
  deliveryStateMessage?: string | undefined;

  /**
   * How far the first fill of the dataset's history has progressed. Present only when deliveryState is INITIAL_DELIVERY.
   * @public
   */
  initialDeliveryProgress?: InitialDeliveryProgress | undefined;
}

/**
 * @public
 */
export interface ListDataSubscriptionsInput {
  /**
   * The catalog whose subscriptions to list.
   * @public
   */
  catalog: string | undefined;

  /**
   * The maximum number of subscriptions to return per page.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Opaque pagination token from a previous response.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A summary of a data subscription.
 * @public
 */
export interface DataSubscriptionSummary {
  /**
   * The ARN of a data subscription.
   * @public
   */
  dataSubscriptionIdentifier: string | undefined;

  /**
   * Specifies the name of a dataset. A bare dataset name (not an ARN); the resource ARN is composed by the runtime/authorizer.
   * @public
   */
  datasetName: string | undefined;

  /**
   * The delivery state of the subscription, summarizing whether data is arriving in your bucket as expected. See DeliveryState for what
   * each value means. Absent when the service cannot determine it.
   * @public
   */
  deliveryState?: DeliveryState | undefined;

  /**
   * The extract date through which data has been delivered to your bucket. Same value as deliveryCompleteness; prefer this member. Absent
   * until the first successful delivery.
   * @public
   */
  deliveredThrough?: Date | undefined;

  /**
   * When the most recent delivery cycle finished. Absent until a delivery cycle has finished.
   * @public
   */
  lastDeliveryTime?: Date | undefined;

  /**
   * A message that explains the delivery state. Present when deliveryState is ACTION_NEEDED, where it describes why the last write to your
   * bucket was refused so you can fix the bucket policy or KMS key.
   * @public
   */
  deliveryStateMessage?: string | undefined;

  /**
   * How far the first fill of the dataset's history has progressed. Present only when deliveryState is INITIAL_DELIVERY.
   * @public
   */
  initialDeliveryProgress?: InitialDeliveryProgress | undefined;
}

/**
 * @public
 */
export interface ListDataSubscriptionsOutput {
  /**
   * The data subscriptions owned by the caller, as summaries. Empty when the caller has no subscriptions. Call GetDataSubscription for the
   * full detail of an entry.
   * @public
   */
  dataSubscriptions: DataSubscriptionSummary[] | undefined;

  /**
   * Opaque pagination token to fetch the next page. Absent when no more results exist.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceInput {
  /**
   * The ARN of the data subscription.
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The catalog the subscription belongs to.
   * @public
   */
  catalog: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceOutput {
  /**
   * The tags on the subscription.
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface TagResourceInput {
  /**
   * The ARN of the data subscription to tag.
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The catalog the subscription belongs to.
   * @public
   */
  catalog: string | undefined;

  /**
   * The tags to add or overwrite. Up to 50 tags; key length 1-128, value length 0-256; keys beginning with the reserved `aws:` prefix are
   * rejected.
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface TagResourceOutput {}

/**
 * @public
 */
export interface UntagResourceInput {
  /**
   * The ARN of the data subscription to untag.
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The catalog the subscription belongs to.
   * @public
   */
  catalog: string | undefined;

  /**
   * The tag keys to remove.
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceOutput {}
