// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutVectorBucketLoggingInput, PutVectorBucketLoggingOutput } from "../models/models_0";
import { PutVectorBucketLogging$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutVectorBucketLoggingCommand}.
 */
export interface PutVectorBucketLoggingCommandInput extends PutVectorBucketLoggingInput {}
/**
 * @public
 *
 * The output of {@link PutVectorBucketLoggingCommand}.
 */
export interface PutVectorBucketLoggingCommandOutput extends PutVectorBucketLoggingOutput, __MetadataBearer {}

/**
 * Sets, updates, or removes the server access logging configuration for a vector bucket. When logging is enabled, Amazon S3 delivers a
 * record of the requests made to the vector bucket and its vector indexes to the target general purpose bucket that you specify. To
 * disable logging, call this operation with an empty `vectorBucketLoggingStatus`. For more information, see [Server access logging for
 * vector buckets](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-server-logs.html) in the *Amazon Simple Storage
 * Service User Guide*.
 *
 * To specify the vector bucket, use either the vector bucket name or the vector bucket Amazon Resource Name (ARN).
 *
 * When you enable or update logging, `PutVectorBucketLogging` checks that the target bucket is in the same Amazon Web Services Region and
 * owned by the same Amazon Web Services account as the vector bucket, doesn't use SSE-KMS or DSSE-KMS default encryption, and doesn't
 * have S3 Object Lock enabled. If a check fails, the request returns a `ValidationException` that identifies the failed requirement.
 *
 * - **Permissions**
 *
 *   You must have the `s3vectors:PutVectorBucketLogging` permission to use this operation.
 *
 *   To enable or update logging, you also need the `s3:ListBucket`, `s3:GetBucketLocation`, `s3:GetEncryptionConfiguration`, and
 *   `s3:GetBucketObjectLockConfiguration` permissions on the target bucket. S3 Vectors uses your permissions to check the target bucket
 *   requirements.
 *
 *   To deliver logs, the target bucket must have a bucket policy that grants `s3:PutObject` to the logging service principal
 *   (`logging.s3.amazonaws.com`). If you enable logging with the Amazon Web Services SDKs, the Amazon Web Services CLI, or the S3 Vectors
 *   API, you must add this bucket policy. For more information, see [Server access logging for vector
 *   buckets](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-server-logs.html) in the *Amazon Simple Storage Service
 *   User Guide*.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { S3VectorsClient, PutVectorBucketLoggingCommand } from "@aws-sdk/client-s3vectors"; // ES Modules import
 * // const { S3VectorsClient, PutVectorBucketLoggingCommand } = require("@aws-sdk/client-s3vectors"); // CommonJS import
 * // import type { S3VectorsClientConfig } from "@aws-sdk/client-s3vectors";
 * const config = {}; // type is S3VectorsClientConfig
 * const client = new S3VectorsClient(config);
 * const input = { // PutVectorBucketLoggingInput
 *   vectorBucketName: "STRING_VALUE",
 *   vectorBucketArn: "STRING_VALUE",
 *   vectorBucketLoggingStatus: { // VectorBucketLoggingStatus
 *     loggingEnabled: { // LoggingEnabled
 *       targetBucket: "STRING_VALUE", // required
 *       targetPrefix: "STRING_VALUE", // required
 *       targetObjectKeyFormat: { // TargetObjectKeyFormat
 *         partitionedPrefix: { // PartitionedPrefix
 *           partitionDateSource: "EventTime" || "DeliveryTime", // required
 *         },
 *       },
 *     },
 *   },
 * };
 * const command = new PutVectorBucketLoggingCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param PutVectorBucketLoggingCommandInput - {@link PutVectorBucketLoggingCommandInput}
 * @returns {@link PutVectorBucketLoggingCommandOutput}
 * @see {@link PutVectorBucketLoggingCommandInput} for command's `input` shape.
 * @see {@link PutVectorBucketLoggingCommandOutput} for command's `response` shape.
 * @see {@link S3VectorsClientResolvedConfig | config} for S3VectorsClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request failed because a vector bucket name or a vector index name already exists. Vector bucket names must be unique within your
 * Amazon Web Services account for each Amazon Web Services Region. Vector index names must be unique within your vector bucket. Choose a
 * different vector bucket name or vector index name, and try again.
 *
 * @throws {@link NotFoundException} (client fault)
 *
 * The request was rejected because the specified resource can't be found.
 *
 * @throws {@link ServiceUnavailableException} (server fault)
 *
 * The service is unavailable. Wait briefly and retry your request. If it continues to fail, increase your waiting time between retries.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * Access denied.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * The request failed due to an internal server error.
 *
 * @throws {@link RequestTimeoutException} (client fault)
 *
 * The request timed out. Retry your request.
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *
 * The request was denied due to request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The requested action isn't valid.
 *
 * @throws {@link S3VectorsServiceException}
 *
 * Base exception class for all service exceptions from S3Vectors service.
 *
 * @public
 */
export class PutVectorBucketLoggingCommand extends command<PutVectorBucketLoggingCommandInput, PutVectorBucketLoggingCommandOutput>(
  _ep0,
  _mw0,
  "PutVectorBucketLogging",
  PutVectorBucketLogging$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutVectorBucketLoggingInput;
      output: {};
    };
    sdk: {
      input: PutVectorBucketLoggingCommandInput;
      output: PutVectorBucketLoggingCommandOutput;
    };
  };
}
