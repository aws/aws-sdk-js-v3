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
 * <p>Sets, updates, or removes the server access logging configuration for a vector bucket. When logging is enabled, Amazon S3 delivers a record of the requests made to the vector bucket and its vector indexes to the target general purpose bucket that you specify. To disable logging, call this operation with an empty <code>vectorBucketLoggingStatus</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-server-logs.html">Server access logging for vector buckets</a> in the <i>Amazon Simple Storage Service User Guide</i>.</p> <p>To specify the vector bucket, use either the vector bucket name or the vector bucket Amazon Resource Name (ARN).</p> <p>When you enable or update logging, <code>PutVectorBucketLogging</code> checks that the target bucket is in the same Amazon Web Services Region and owned by the same Amazon Web Services account as the vector bucket, doesn't use SSE-KMS or DSSE-KMS default encryption, and doesn't have S3 Object Lock enabled. If a check fails, the request returns a <code>ValidationException</code> that identifies the failed requirement.</p> <dl> <dt>Permissions</dt> <dd> <p>You must have the <code>s3vectors:PutVectorBucketLogging</code> permission to use this operation.</p> <p>To enable or update logging, you also need the <code>s3:ListBucket</code>, <code>s3:GetBucketLocation</code>, <code>s3:GetEncryptionConfiguration</code>, and <code>s3:GetBucketObjectLockConfiguration</code> permissions on the target bucket. S3 Vectors uses your permissions to check the target bucket requirements.</p> <p>To deliver logs, the target bucket must have a bucket policy that grants <code>s3:PutObject</code> to the logging service principal (<code>logging.s3.amazonaws.com</code>). If you enable logging with the Amazon Web Services SDKs, the Amazon Web Services CLI, or the S3 Vectors API, you must add this bucket policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-server-logs.html">Server access logging for vector buckets</a> in the <i>Amazon Simple Storage Service User Guide</i>.</p> </dd> </dl>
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
 *  <p>The request failed because a vector bucket name or a vector index name already exists. Vector bucket names must be unique within your Amazon Web Services account for each Amazon Web Services Region. Vector index names must be unique within your vector bucket. Choose a different vector bucket name or vector index name, and try again.</p>
 *
 * @throws {@link NotFoundException} (client fault)
 *  <p>The request was rejected because the specified resource can't be found.</p>
 *
 * @throws {@link ServiceUnavailableException} (server fault)
 *  <p>The service is unavailable. Wait briefly and retry your request. If it continues to fail, increase your waiting time between retries.</p>
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>Access denied.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed due to an internal server error.</p>
 *
 * @throws {@link RequestTimeoutException} (client fault)
 *  <p>The request timed out. Retry your request.</p>
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *  <p>The request was denied due to request throttling.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The requested action isn't valid.</p>
 *
 * @throws {@link S3VectorsServiceException}
 * <p>Base exception class for all service exceptions from S3Vectors service.</p>
 *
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
