// smithy-typescript generated code
import type {
  DeliveryOptionType,
  DeploymentConfigurationJobErrorCode,
  DeploymentConfigurationJobStatus,
} from "./enums";

/**
 * @public
 */
export interface GetDeploymentConfigurationRequest {
  /**
   * The catalog related to the request. Fixed value: `AWSMarketplace`
   *
   * @public
   */
  catalog: string | undefined;

  /**
   * The ID of the AWS Marketplace product, for example `prod-1234567890abc`.
   *
   * @public
   */
  productId: string | undefined;

  /**
   * The delivery option type of the deployment configuration.
   *
   * @public
   */
  deliveryOptionType: DeliveryOptionType | undefined;
}

/**
 * Contains the deployment configuration settings for the Data as a Service delivery option, including the fulfillment URL that AWS
 * Marketplace redirects buyers to after they subscribe.
 *
 * @public
 */
export interface DataAsAServiceConfigurationDetail {
  /**
   * The HTTPS URL that AWS Marketplace redirects buyers to after they subscribe to the product. The value must be a valid URI that uses the
   * HTTPS scheme. Maximum length: 2,048 characters.
   *
   * @public
   */
  fulfillmentUrl: string | undefined;
}

/**
 * The deployment configuration. Exactly one member must be set, and it must match the delivery option type.
 *
 * @public
 */
export type DeploymentConfigurationDetail =
  | DeploymentConfigurationDetail.DataAsAServiceMember
  | DeploymentConfigurationDetail.$UnknownMember;

/**
 * @public
 */
export namespace DeploymentConfigurationDetail {
  /**
   * The deployment configuration settings for the Data as a Service delivery option, including the fulfillment URL that AWS Marketplace
   * redirects buyers to after they subscribe.
   *
   * @public
   */
  export interface DataAsAServiceMember {
    dataAsAService: DataAsAServiceConfigurationDetail;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    dataAsAService?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    dataAsAService: (value: DataAsAServiceConfigurationDetail) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface GetDeploymentConfigurationResponse {
  /**
   * The active deployment configuration.
   *
   * @public
   */
  configuration: DeploymentConfigurationDetail | undefined;
}

/**
 * The shape containing the requested deployment parameter name and secretString.
 *
 * > **Note:** To support AWS CloudFormation dynamic references to this resource using Quick Launch, this value must match a parameter
 * > defined in the CloudFormation template provided to buyers.
 *
 * @public
 */
export interface DeploymentParameterInput {
  /**
   * The desired name of the deployment parameter. This is the identifier on which deployment parameters are keyed for a given buyer and
   * product. If this name matches an existing deployment parameter, this request will update the existing resource.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The text to encrypt and store in the secret.
   *
   * @public
   */
  secretString: string | undefined;
}

/**
 * @public
 */
export interface PutDeploymentParameterRequest {
  /**
   * The catalog related to the request. Fixed value: `AWSMarketplace`
   *
   * @public
   */
  catalog: string | undefined;

  /**
   * The product for which AWS Marketplace will save secrets for the buyer’s account.
   *
   * @public
   */
  productId: string | undefined;

  /**
   * The unique identifier of the agreement.
   *
   * @public
   */
  agreementId: string | undefined;

  /**
   * The deployment parameter targeted to the acceptor of an agreement for which to create the AWS Secrets Manager resource.
   *
   * @public
   */
  deploymentParameter: DeploymentParameterInput | undefined;

  /**
   * A map of key-value pairs, where each pair represents a tag saved to the resource. Tags will only be applied for create operations, and
   * they'll be ignored if the resource already exists.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * The date when deployment parameters expire and are scheduled for deletion.
   *
   * @public
   */
  expirationDate?: Date | undefined;

  /**
   * The idempotency token for deployment parameters. A unique identifier for the new version.
   *
   * > **Note:** This field is not required if you're calling using an AWS SDK. Otherwise, a `clientToken` must be provided with the
   * > request.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface PutDeploymentParameterResponse {
  /**
   * The Amazon Resource Name (ARN) associated with the deployment parameter resource you want to create or update.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The unique identifier of the agreement.
   *
   * @public
   */
  agreementId: string | undefined;

  /**
   * The unique identifier of the deployment parameter.
   *
   * @public
   */
  deploymentParameterId: string | undefined;

  /**
   * A map of key-value pairs, where each pair represents a tag saved to the resource. Tags will only be applied for create operations, and
   * they'll be ignored if the resource already exists.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface GetDeploymentConfigurationJobRequest {
  /**
   * The catalog related to the request. Fixed value: `AWSMarketplace`
   *
   * @public
   */
  catalog: string | undefined;

  /**
   * The ID of the AWS Marketplace product, for example `prod-1234567890abc`.
   *
   * @public
   */
  productId: string | undefined;

  /**
   * The delivery option type of the deployment configuration.
   *
   * @public
   */
  deliveryOptionType: DeliveryOptionType | undefined;

  /**
   * The unique identifier of the deployment configuration job.
   *
   * @public
   */
  jobId: string | undefined;
}

/**
 * @public
 */
export interface GetDeploymentConfigurationJobResponse {
  /**
   * The unique identifier of the deployment configuration job.
   *
   * @public
   */
  jobId: string | undefined;

  /**
   * The deployment configuration submitted with the job.
   *
   * @public
   */
  configuration: DeploymentConfigurationDetail | undefined;

  /**
   * The status of the deployment configuration job.
   *
   * @public
   */
  status: DeploymentConfigurationJobStatus | undefined;

  /**
   * The date and time when the job was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The Amazon Resource Name (ARN) of the deployment configuration. This field is present only when the job status is `SUCCEEDED`.
   *
   * @public
   */
  configurationArn?: string | undefined;

  /**
   * The date and time when the job reached the `SUCCEEDED` or `FAILED` status.
   *
   * @public
   */
  endedAt?: Date | undefined;

  /**
   * The error code that describes why the job failed. This field is present only when the job status is `FAILED`.
   *
   * @public
   */
  errorCode?: DeploymentConfigurationJobErrorCode | undefined;

  /**
   * A message that describes why the job failed. This field is present only when the job status is `FAILED`.
   *
   * @public
   */
  message?: string | undefined;
}

/**
 * @public
 */
export interface ListDeploymentConfigurationJobsRequest {
  /**
   * The catalog related to the request. Fixed value: `AWSMarketplace`
   *
   * @public
   */
  catalog: string | undefined;

  /**
   * The ID of the AWS Marketplace product, for example `prod-1234567890abc`.
   *
   * @public
   */
  productId: string | undefined;

  /**
   * The delivery option type of the deployment configuration.
   *
   * @public
   */
  deliveryOptionType: DeliveryOptionType | undefined;

  /**
   * The maximum number of jobs to return in a single page. Valid values are 1 through 100. The default is 20.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token for the next page of results. Use the value returned in the previous response.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Contains summary information about a deployment configuration job, including its identifier, status, configuration, and creation time.
 *
 * @public
 */
export interface DeploymentConfigurationJobSummary {
  /**
   * The unique identifier of the deployment configuration job.
   *
   * @public
   */
  jobId: string | undefined;

  /**
   * The status of the deployment configuration job.
   *
   * @public
   */
  status: DeploymentConfigurationJobStatus | undefined;

  /**
   * The deployment configuration submitted with the job.
   *
   * @public
   */
  configuration: DeploymentConfigurationDetail | undefined;

  /**
   * The date and time when the job was created.
   *
   * @public
   */
  createdAt: Date | undefined;
}

/**
 * @public
 */
export interface ListDeploymentConfigurationJobsResponse {
  /**
   * A list of deployment configuration job summaries, ordered from newest to oldest.
   *
   * @public
   */
  jobs: DeploymentConfigurationJobSummary[] | undefined;

  /**
   * The token for the next page of results. This value is absent when there are no more results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * The Amazon Resource Name (ARN) of the resource you want to list tags on.
   *
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * A map of key-value pairs, where each pair represents a tag present on the resource.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface StartDeploymentConfigurationJobRequest {
  /**
   * The catalog related to the request. Fixed value: `AWSMarketplace`
   *
   * @public
   */
  catalog: string | undefined;

  /**
   * The ID of the AWS Marketplace product, for example `prod-1234567890abc`.
   *
   * @public
   */
  productId: string | undefined;

  /**
   * The delivery option type of the deployment configuration.
   *
   * @public
   */
  deliveryOptionType: DeliveryOptionType | undefined;

  /**
   * The deployment configuration to publish.
   *
   * @public
   */
  configuration: DeploymentConfigurationDetail | undefined;

  /**
   * A map of key-value pairs, where each pair represents a tag to apply to the deployment configuration. Only the request that creates the
   * deployment configuration can apply tags. If the deployment configuration already exists, a request that includes one or more tags fails
   * with a `ValidationException`. To change tags on an existing deployment configuration, use `TagResource` and `UntagResource`.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If you retry a
   * request with the same token and the same input, the service returns the original job instead of starting a new one. If you reuse a
   * token with different input, the request fails with a `ConflictException`.
   *
   * > **Note:** This field is not required if you're calling using an AWS SDK. Otherwise, a `clientToken` must be provided with the
   * > request.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface StartDeploymentConfigurationJobResponse {
  /**
   * The unique identifier of the deployment configuration job.
   *
   * @public
   */
  jobId: string | undefined;

  /**
   * The deployment configuration submitted with the job.
   *
   * @public
   */
  configuration: DeploymentConfigurationDetail | undefined;

  /**
   * The status of the deployment configuration job. The value is `IN_PROGRESS`.
   *
   * @public
   */
  status: DeploymentConfigurationJobStatus | undefined;

  /**
   * The date and time when the job was created.
   *
   * @public
   */
  createdAt: Date | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * The Amazon Resource Name (ARN) associated with the resource you want to tag.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * A map of key-value pairs, where each pair represents a tag present on the resource.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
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
   * The Amazon Resource Name (ARN) associated with the resource you want to remove the tag from.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * A list of key names of tags to be removed.
   *
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceResponse {}
