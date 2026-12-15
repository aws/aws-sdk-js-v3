// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep3, _mw0, command } from "../commandBuilder";
import type { GetBucketDefaultStorageClassOutput, GetBucketDefaultStorageClassRequest } from "../models/models_0";
import { GetBucketDefaultStorageClass$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetBucketDefaultStorageClassCommand}.
 */
export interface GetBucketDefaultStorageClassCommandInput extends GetBucketDefaultStorageClassRequest {}
/**
 * @public
 *
 * The output of {@link GetBucketDefaultStorageClassCommand}.
 */
export interface GetBucketDefaultStorageClassCommandOutput extends GetBucketDefaultStorageClassOutput, __MetadataBearer {}

/**
 * > **Note:** This operation is not supported for directory buckets.
 *
 * Returns the default storage class of the general purpose bucket. Amazon S3 uses the default storage class for new objects that you
 * write to the bucket without the `x-amz-storage-class` request header. If you haven't set a default storage class for the bucket, Amazon
 * S3 returns `STANDARD`. For more information, see [Setting the default storage class for a
 * bucket](https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-default-storage-class.html) in the *Amazon S3 User Guide*.
 *
 * To use this operation, you must have the `s3:GetBucketDefaultStorageClass` permission.
 *
 * The following operations are related to `GetBucketDefaultStorageClass`:
 *
 * - [PutBucketDefaultStorageClass](https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutBucketDefaultStorageClass.html)
 * - [PutObject](https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutObject.html)
 * - [CopyObject](https://docs.aws.amazon.com/AmazonS3/latest/API/API_CopyObject.html)
 * - [CreateMultipartUpload](https://docs.aws.amazon.com/AmazonS3/latest/API/API_CreateMultipartUpload.html)
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { S3Client, GetBucketDefaultStorageClassCommand } from "@aws-sdk/client-s3"; // ES Modules import
 * // const { S3Client, GetBucketDefaultStorageClassCommand } = require("@aws-sdk/client-s3"); // CommonJS import
 * // import type { S3ClientConfig } from "@aws-sdk/client-s3";
 * const config = {}; // type is S3ClientConfig
 * const client = new S3Client(config);
 * const input = { // GetBucketDefaultStorageClassRequest
 *   Bucket: "STRING_VALUE", // required
 *   ExpectedBucketOwner: "STRING_VALUE",
 * };
 * const command = new GetBucketDefaultStorageClassCommand(input);
 * const response = await client.send(command);
 * // { // GetBucketDefaultStorageClassOutput
 * //   DefaultStorageClassConfiguration: { // DefaultStorageClassConfiguration
 * //     DefaultStorageClass: "STANDARD" || "INTELLIGENT_TIERING", // required
 * //   },
 * // };
 *
 * ```
 *
 * @param GetBucketDefaultStorageClassCommandInput - {@link GetBucketDefaultStorageClassCommandInput}
 * @returns {@link GetBucketDefaultStorageClassCommandOutput}
 * @see {@link GetBucketDefaultStorageClassCommandInput} for command's `input` shape.
 * @see {@link GetBucketDefaultStorageClassCommandOutput} for command's `response` shape.
 * @see {@link S3ClientResolvedConfig | config} for S3Client's `config` shape.
 *
 * @throws {@link S3ServiceException}
 *
 * Base exception class for all service exceptions from S3 service.
 *
 * @public
 */
export class GetBucketDefaultStorageClassCommand extends command<GetBucketDefaultStorageClassCommandInput, GetBucketDefaultStorageClassCommandOutput>(
  _ep3,
  _mw0,
  "GetBucketDefaultStorageClass",
  GetBucketDefaultStorageClass$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetBucketDefaultStorageClassRequest;
      output: GetBucketDefaultStorageClassOutput;
    };
    sdk: {
      input: GetBucketDefaultStorageClassCommandInput;
      output: GetBucketDefaultStorageClassCommandOutput;
    };
  };
}
