// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const DeliveryMethod = {
  S3: "S3",
} as const;
/**
 * @public
 */
export type DeliveryMethod = (typeof DeliveryMethod)[keyof typeof DeliveryMethod];

/**
 * @public
 * @enum
 */
export const DeliveryState = {
  /**
   * The last write to your bucket was refused. Fix the bucket policy or the KMS key policy; deliveryStateMessage explains the refusal.
   */
  ACTION_NEEDED: "ACTION_NEEDED",
  /**
   * Data is being delivered normally and your bucket is current.
   */
  ACTIVE: "ACTIVE",
  /**
   * The subscription was deleted and no further data is delivered.
   */
  CANCELLED: "CANCELLED",
  /**
   * Delivery is more than 48 hours behind. No action is needed from you.
   */
  DELAYED: "DELAYED",
  /**
   * The first fill of the dataset's history is in progress. initialDeliveryProgress reports how many days have been delivered.
   */
  INITIAL_DELIVERY: "INITIAL_DELIVERY",
} as const;
/**
 * @public
 */
export type DeliveryState = (typeof DeliveryState)[keyof typeof DeliveryState];

/**
 * @public
 * @enum
 */
export const DeliveryStatus = {
  CREATED: "Created",
  CREATE_FAILED: "Create_Failed",
  DELETED: "Deleted",
  DELETE_FAILED: "Delete_Failed",
  INITIATED: "Initiated",
  PENDING: "Pending",
} as const;
/**
 * @public
 */
export type DeliveryStatus = (typeof DeliveryStatus)[keyof typeof DeliveryStatus];
