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
 * Gets the server access logging configuration for a vector bucket. To specify the bucket, use either the vector bucket name or the
 * vector bucket Amazon Resource Name (ARN). For more information, see [Server access logging for vector
 * buckets](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-server-logs.html) in the *Amazon Simple Storage Service User
 * Guide*.
 *
 * - **Permissions**
 *
 *   You must have the `s3vectors:GetVectorBucketLogging` permission to use this operation.
 *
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
