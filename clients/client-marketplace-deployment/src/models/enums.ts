// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const DeliveryOptionType = {
  /**
   * The Data as a Service delivery option.
   */
  DATA_AS_A_SERVICE: "data-as-a-service",
} as const;
/**
 * @public
 */
export type DeliveryOptionType = (typeof DeliveryOptionType)[keyof typeof DeliveryOptionType];

/**
 * @public
 * @enum
 */
export const DeploymentConfigurationJobErrorCode = {
  /**
   * The fulfillment URL isn't a valid absolute HTTPS URL, or it points to a network location that AWS Marketplace doesn't allow, such as a
   * private or loopback address. Correct the fulfillment URL, and then start a new job. A new job with the same URL fails again.
   */
  ENDPOINT_INVALID: "ENDPOINT_INVALID",
  /**
   * AWS Marketplace couldn't reach the fulfillment URL when it validated the deployment configuration. The URL returned no HTTP response,
   * for example because of a Domain Name System (DNS) failure, a refused connection, an untrusted or mismatched Transport Layer Security
   * (TLS) certificate, or a timeout. Verify that the fulfillment URL is publicly reachable over HTTPS and responding, and then start a new
   * job.
   */
  FULFILLMENT_URL_UNREACHABLE: "FULFILLMENT_URL_UNREACHABLE",
  /**
   * An internal error occurred. Start a new job.
   */
  INTERNAL_ERROR: "INTERNAL_ERROR",
} as const;
/**
 * @public
 */
export type DeploymentConfigurationJobErrorCode =
  (typeof DeploymentConfigurationJobErrorCode)[keyof typeof DeploymentConfigurationJobErrorCode];

/**
 * @public
 * @enum
 */
export const DeploymentConfigurationJobStatus = {
  /**
   * The job failed. The active deployment configuration didn't change. For details, see `errorCode` and `message`.
   */
  FAILED: "FAILED",
  /**
   * The job is running.
   */
  IN_PROGRESS: "IN_PROGRESS",
  /**
   * The job finished, and its configuration is now the active deployment configuration.
   */
  SUCCEEDED: "SUCCEEDED",
} as const;
/**
 * @public
 */
export type DeploymentConfigurationJobStatus =
  (typeof DeploymentConfigurationJobStatus)[keyof typeof DeploymentConfigurationJobStatus];
