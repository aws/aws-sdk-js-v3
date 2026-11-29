// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep3, _mw3, command } from "../commandBuilder";
import type { PutBucketDefaultStorageClassRequest } from "../models/models_0";
import { PutBucketDefaultStorageClass$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutBucketDefaultStorageClassCommand}.
 */
export interface PutBucketDefaultStorageClassCommandInput extends PutBucketDefaultStorageClassRequest {}
/**
 * @public
 *
 * The output of {@link PutBucketDefaultStorageClassCommand}.
 */
export interface PutBucketDefaultStorageClassCommandOutput extends __MetadataBearer {}

/**
 * <note>
 *             <p>This operation is not supported for directory buckets.</p>
 *          </note>
 *          <p>Sets the default storage class of the general purpose bucket. Amazon S3 uses the default storage class for new objects that you write to the bucket without the <code>x-amz-storage-class</code> request header. A storage class that you specify on the write request takes precedence over the bucket default. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-default-storage-class.html">Setting the default storage class for a bucket</a> in the <i>Amazon S3 User Guide</i>.</p>
 *          <p>Changing the default storage class applies only to objects that you write after you change it. Amazon S3 doesn't change the storage class of objects that are already in the bucket. There is no operation to delete the default storage class. To revert the bucket to its original default, set the storage class to <code>STANDARD</code>.</p>
 *          <p>To use this operation, you must have the <code>s3:PutBucketDefaultStorageClass</code> permission.</p>
 *          <p>The following operations are related to <code>PutBucketDefaultStorageClass</code>:</p>
 *          <ul>
 *             <li>
 *                <p>
 *                   <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetBucketDefaultStorageClass.html">GetBucketDefaultStorageClass</a>
 *                </p>
 *             </li>
 *             <li>
 *                <p>
 *                   <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutObject.html">PutObject</a>
 *                </p>
 *             </li>
 *             <li>
 *                <p>
 *                   <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_CopyObject.html">CopyObject</a>
 *                </p>
 *             </li>
 *             <li>
 *                <p>
 *                   <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_CreateMultipartUpload.html">CreateMultipartUpload</a>
 *                </p>
 *             </li>
 *          </ul>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { S3Client, PutBucketDefaultStorageClassCommand } from "@aws-sdk/client-s3"; // ES Modules import
 * // const { S3Client, PutBucketDefaultStorageClassCommand } = require("@aws-sdk/client-s3"); // CommonJS import
 * // import type { S3ClientConfig } from "@aws-sdk/client-s3";
 * const config = {}; // type is S3ClientConfig
 * const client = new S3Client(config);
 * const input = { // PutBucketDefaultStorageClassRequest
 *   Bucket: "STRING_VALUE", // required
 *   ContentMD5: "STRING_VALUE",
 *   ChecksumAlgorithm: "CRC32" || "CRC32C" || "SHA1" || "SHA256" || "CRC64NVME" || "SHA512" || "MD5" || "XXHASH64" || "XXHASH3" || "XXHASH128",
 *   ExpectedBucketOwner: "STRING_VALUE",
 *   DefaultStorageClassConfiguration: { // DefaultStorageClassConfiguration
 *     DefaultStorageClass: "STANDARD" || "INTELLIGENT_TIERING", // required
 *   },
 * };
 * const command = new PutBucketDefaultStorageClassCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param PutBucketDefaultStorageClassCommandInput - {@link PutBucketDefaultStorageClassCommandInput}
 * @returns {@link PutBucketDefaultStorageClassCommandOutput}
 * @see {@link PutBucketDefaultStorageClassCommandInput} for command's `input` shape.
 * @see {@link PutBucketDefaultStorageClassCommandOutput} for command's `response` shape.
 * @see {@link S3ClientResolvedConfig | config} for S3Client's `config` shape.
 *
 * @throws {@link S3ServiceException}
 * <p>Base exception class for all service exceptions from S3 service.</p>
 *
 *
 * @public
 */
export class PutBucketDefaultStorageClassCommand extends command<PutBucketDefaultStorageClassCommandInput, PutBucketDefaultStorageClassCommandOutput>(
  _ep3,
  _mw3,
  "PutBucketDefaultStorageClass",
  PutBucketDefaultStorageClass$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutBucketDefaultStorageClassRequest;
      output: {};
    };
    sdk: {
      input: PutBucketDefaultStorageClassCommandInput;
      output: PutBucketDefaultStorageClassCommandOutput;
    };
  };
}
