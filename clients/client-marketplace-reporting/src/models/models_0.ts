// smithy-typescript generated code
import type { DeliveryMethod, DeliveryStatus } from "./enums";

/**
 * @public
 */
export interface GetBuyerDashboardInput {
  /**
   * <p>The ARN of the requested dashboard.</p>
   * @public
   */
  dashboardIdentifier: string | undefined;

  /**
   * <p>Fully qualified domains that you add to the allow list for access to the generated URL that is then embedded. You can list up to two domains or subdomains in each API call. To include all subdomains under a specific domain, use <code>*</code>. For example, <code>https://*.amazon.com</code> includes all subdomains under <code>https://aws.amazon.com</code>.</p>
   * @public
   */
  embeddingDomains: string[] | undefined;
}

/**
 * @public
 */
export interface GetBuyerDashboardOutput {
  /**
   * <p>The dashboard's embedding URL.</p>
   * @public
   */
  embedUrl: string | undefined;

  /**
   * <p>The ARN of the returned dashboard.</p>
   * @public
   */
  dashboardIdentifier: string | undefined;

  /**
   * <p>The fully qualified domains specified in the request. The domains enable access to the generated URL that is then embedded. You can list up to two domains or subdomains in each API call. To include all subdomains under a specific domain, use <code>*</code>. For example, <code>https://*.amazon.com</code> includes all subdomains under <code>https://aws.amazon.com</code>.</p>
   * @public
   */
  embeddingDomains: string[] | undefined;
}

/**
 * @public
 */
export interface CreateDataSubscriptionInput {
  /**
   * The ARN of the seller dataset to subscribe to. The account in the ARN must be the calling account.
   * @public
   */
  datasetIdentifier: string | undefined;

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
   * A unique, case-sensitive identifier that ensures the idempotency of the request. Reusing a token within 24 hours with the same parameters returns the original subscription; reusing it with different parameters is rejected.
   * @public
   */
  clientToken?: string | undefined;

  /**
   * Tags to apply to the new subscription. Up to 50 tags; key length 1-128, value length 0-256; keys beginning with the reserved `aws:` prefix are rejected.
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
   * The ARN of the data subscription.
   * @public
   */
  dataSubscriptionIdentifier: string | undefined;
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
   * The ARN of a seller dataset.
   * @public
   */
  datasetIdentifier: string | undefined;

  /**
   * How a dataset is delivered. Only S3 is available at launch.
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
}

/**
 * @public
 */
export interface ListDataSubscriptionsInput {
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
   * The ARN of a seller dataset.
   * @public
   */
  datasetIdentifier: string | undefined;
}

/**
 * @public
 */
export interface ListDataSubscriptionsOutput {
  /**
   * The data subscriptions owned by the calling account, one summary per subscription. Empty when the account has no active subscriptions.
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
   * The tags to add or overwrite. Up to 50 tags; key length 1-128, value length 0-256; keys beginning with the reserved `aws:` prefix are rejected.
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
   * The tag keys to remove.
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceOutput {}
