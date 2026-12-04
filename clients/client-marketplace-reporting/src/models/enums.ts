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
