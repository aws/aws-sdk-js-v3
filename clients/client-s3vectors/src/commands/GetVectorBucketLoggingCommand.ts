// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetVectorBucketLoggingInput, GetVectorBucketLoggingOutput } from "../models/models_0";
import { GetVectorBucketLogging$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetVectorBucketLoggingCommand}.
 */
export interface GetVectorBucketLoggingCommandInput extends GetVectorBucketLoggingInput {}
/**
 * @public
 *
 * The output of {@link GetVectorBucketLoggingCommand}.
 */
export interface GetVectorBucketLoggingCommandOutput extends GetVectorBucketLoggingOutput, __MetadataBearer {}

/**
 * <p>Gets the server access logging configuration for a vector bucket. To specify the bucket, use either the vector bucket name or the vector bucket Amazon Resource Name (ARN). For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-server-logs.html">Server access logging for vector buckets</a> in the <i>Amazon Simple Storage Service User Guide</i>.</p> <dl> <dt>Permissions</dt> <dd> <p>You must have the <code>s3vectors:GetVectorBucketLogging</code> permission to use this operation.</p> </dd> </dl>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { S3VectorsClient, GetVectorBucketLoggingCommand } from "@aws-sdk/client-s3vectors"; // ES Modules import
 * // const { S3VectorsClient, GetVectorBucketLoggingCommand } = require("@aws-sdk/client-s3vectors"); // CommonJS import
 * // import type { S3VectorsClientConfig } from "@aws-sdk/client-s3vectors";
 * const config = {}; // type is S3VectorsClientConfig
 * const client = new S3VectorsClient(config);
 * const input = { // GetVectorBucketLoggingInput
 *   vectorBucketName: "STRING_VALUE",
 *   vectorBucketArn: "STRING_VALUE",
 * };
 * const command = new GetVectorBucketLoggingCommand(input);
 * const response = await client.send(command);
 * // { // GetVectorBucketLoggingOutput
 * //   vectorBucketLoggingStatus: { // VectorBucketLoggingStatus
 * //     loggingEnabled: { // LoggingEnabled
 * //       targetBucket: "STRING_VALUE", // required
 * //       targetPrefix: "STRING_VALUE", // required
 * //       targetObjectKeyFormat: { // TargetObjectKeyFormat
 * //         partitionedPrefix: { // PartitionedPrefix
 * //           partitionDateSource: "EventTime" || "DeliveryTime", // required
 * //         },
 * //       },
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param GetVectorBucketLoggingCommandInput - {@link GetVectorBucketLoggingCommandInput}
 * @returns {@link GetVectorBucketLoggingCommandOutput}
 * @see {@link GetVectorBucketLoggingCommandInput} for command's `input` shape.
 * @see {@link GetVectorBucketLoggingCommandOutput} for command's `response` shape.
 * @see {@link S3VectorsClientResolvedConfig | config} for S3VectorsClient's `config` shape.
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
export class GetVectorBucketLoggingCommand extends command<GetVectorBucketLoggingCommandInput, GetVectorBucketLoggingCommandOutput>(
  _ep0,
  _mw0,
  "GetVectorBucketLogging",
  GetVectorBucketLogging$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetVectorBucketLoggingInput;
      output: GetVectorBucketLoggingOutput;
    };
    sdk: {
      input: GetVectorBucketLoggingCommandInput;
      output: GetVectorBucketLoggingCommandOutput;
    };
  };
}
