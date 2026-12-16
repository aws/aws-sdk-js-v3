// smithy-typescript generated code
import type { DestinationConfig } from "./models_0";

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * The resource's Amazon Resource Name (ARN). Note: Lambda does not support adding tags to versions or aliases, for example function
   * versions or function aliases.
   *
   * @public
   */
  Resource: string | undefined;

  /**
   * A list of tags to apply to the resource.
   *
   * @public
   */
  Tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface UntagResourceRequest {
  /**
   * The resource's Amazon Resource Name (ARN). Note: Lambda does not support removing tags from versions or aliases, for example function
   * versions or function aliases.
   *
   * @public
   */
  Resource: string | undefined;

  /**
   * A list of tag keys to remove from the resource.
   *
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateFunctionEventInvokeConfigRequest {
  /**
   * The name or ARN of the Lambda function, version, or alias.
   *
   * **Name formats**
   *
   * - **Function name** - `my-function` (name-only), `my-function:v1` (with alias).
   * - **Function ARN** - `arn:aws:lambda:us-west-2:123456789012:function:my-function`.
   * - **Partial ARN** - `123456789012:function:my-function`.
   *
   * You can append a version number or alias to any of the formats. The length constraint applies only to the full ARN. If you specify only
   * the function name, it is limited to 64 characters in length.
   *
   * @public
   */
  FunctionName: string | undefined;

  /**
   * A version number or alias name.
   *
   * @public
   */
  Qualifier?: string | undefined;

  /**
   * The maximum number of times to retry when the function returns an error.
   *
   * @public
   */
  MaximumRetryAttempts?: number | undefined;

  /**
   * The maximum age of a request that Lambda sends to a function for processing.
   *
   * @public
   */
  MaximumEventAgeInSeconds?: number | undefined;

  /**
   * A destination for events after they have been sent to a function for processing.
   *
   * **Destinations**
   *
   * - **Function** - The Amazon Resource Name (ARN) of a Lambda function.
   * - **Queue** - The ARN of a standard SQS queue.
   * - **Bucket** - The ARN of an Amazon S3 bucket.
   * - **Topic** - The ARN of a standard SNS topic.
   * - **Event Bus** - The ARN of an Amazon EventBridge event bus.
   *
   * > **Note:** S3 buckets are supported only for on-failure destinations. To retain records of successful invocations, use another
   * > destination type.
   *
   * @public
   */
  DestinationConfig?: DestinationConfig | undefined;
}
