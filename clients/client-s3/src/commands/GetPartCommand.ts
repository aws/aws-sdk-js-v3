// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer, StreamingBlobPayloadOutputTypes } from "@smithy/types";

import { _ep0, _mw6, command } from "../commandBuilder";
import type { GetPartOutput, GetPartRequest } from "../models/models_0";
import { GetPart$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetPartCommand}.
 */
export interface GetPartCommandInput extends GetPartRequest {}
/**
 * @public
 *
 * The output of {@link GetPartCommand}.
 */
export interface GetPartCommandOutput extends Omit<GetPartOutput, "Body">, __MetadataBearer {
  Body?: StreamingBlobPayloadOutputTypes;
}

/**
 * <p>Retrieves a single part of an in-progress or completed multipart upload.</p>
 *          <p>Before retrieving any part corresponding to an upload ID, a multipart upload must be
 *       initiated (see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_CreateMultipartUpload.html">CreateMultipartUpload</a>).
 *       In response to the initiate request, S3 returns an upload ID, a unique identifier that
 *       must be included in the <code>GetPart</code> request.</p>
 *          <p>Part numbers can be any number from 1 to 10,000, inclusive. A part number uniquely
 *       identifies a part and also defines its position within the object being created.</p>
 *          <p>The <code>GetPart</code> request must specify the full key name for the object. To retrieve a
 *       specific range of bytes from a part, use the <code>Range</code> header to specify the byte range (for
 *       example, <code>bytes=0-9</code>).</p>
 *          <p>Both the virtual-hosted-style requests and the path-style requests are supported. For a virtual
 *       hosted-style request example, the object <code>photos/2006/February/sample.jpg</code> is
 *       specified as <code>/photos/2006/February/sample.jpg</code>. For a path-style request example,
 *       the object <code>photos/2006/February/sample.jpg</code> in the bucket named
 *         <code>examplebucket</code> is specified as
 *         <code>/examplebucket/photos/2006/February/sample.jpg</code>. For more
 *       information about request types, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/VirtualHosting.html#VirtualHostingSpecifyBucket">HTTP Host Header Bucket
 *         Specification</a> in the <i>Amazon S3 User Guide</i>.</p>
 *          <dl>
 *             <dt>Permissions</dt>
 *             <dd>
 *                <p>
 *                   <b>General purpose bucket permissions</b> - The
 *               <code>s3:GetObject</code> permission is required to use <code>GetPart</code> for
 *             unversioned objects or uploads. For versioned objects or uploads, the
 *             <code>s3:GetObjectVersion</code> permission is required instead. For all requests to
 *             in-progress multipart uploads, the <code>s3:GetIncompleteUpload</code> permission is
 *             also required. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/using-with-s3-actions.html">Specifying permissions in a
 *               policy</a> in the <i>Amazon S3 User Guide</i>.</p>
 *             </dd>
 *             <dt>Storage classes</dt>
 *             <dd>
 *                <p>For completed multipart uploads, <code>GetPart</code> does not support retrieving a part from an object that is stored in the
 *             S3 Glacier Flexible Retrieval storage class, the S3 Glacier Deep Archive storage class, or objects in the Archive Access tier or Deep Archive Access tier of the S3 Intelligent-Tiering storage class.
 *             Such requests will return an <code>InvalidObjectState</code> error. Restoring is not supported for <code>GetPart</code>. For more information about storage classes, see
 *             <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html">Using Amazon S3 storage classes</a> in the <i>Amazon S3 User Guide</i>.
 *           </p>
 *             </dd>
 *             <dt>Encryption</dt>
 *             <dd>
 *                <p>Encryption request headers, like <code>x-amz-server-side-encryption</code>, should not be sent
 *             for the <code>GetPart</code> requests, if your object uses server-side encryption with Amazon S3
 *             managed encryption keys (SSE-S3), server-side encryption with Key Management Service (KMS) keys (SSE-KMS), or
 *             dual-layer server-side encryption with Amazon Web Services KMS keys (DSSE-KMS). If you include the header in
 *             your <code>GetPart</code> requests for the object that uses these types of keys, you’ll get an
 *             HTTP <code>400 Bad Request</code> error.</p>
 *                <p>Server-side encryption with customer-provided keys (SSE-C) is not supported for
 *             <code>GetPart</code>.</p>
 *             </dd>
 *          </dl>
 *          <note>
 *             <p>
 *                <code>GetPart</code> is only supported for Amazon S3 general purpose buckets. It is not supported for
 *         <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/S3onOutposts.html">Amazon S3 on Outposts</a>,
 *         <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/directory-buckets-overview.html">S3 directory buckets</a>, and <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points.html">S3 Access Points</a>.</p>
 *             <p>
 *                <code>GetPart</code> is only supported for multipart uploads that were initiated after
 *         November 29, 2026, 00:00 UTC. <code>GetPart</code> is also not supported for multipart uploads completed with
 *         non-consecutive part numbers. Use <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetObject.html">GetObject</a> instead.</p>
 *          </note>
 *          <p>The following operations are related to <code>GetPart</code>:</p>
 *          <ul>
 *             <li>
 *                <p>
 *                   <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_CreateMultipartUpload.html">CreateMultipartUpload</a>
 *                </p>
 *             </li>
 *             <li>
 *                <p>
 *                   <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_UploadPart.html">UploadPart</a>
 *                </p>
 *             </li>
 *             <li>
 *                <p>
 *                   <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_CompleteMultipartUpload.html">CompleteMultipartUpload</a>
 *                </p>
 *             </li>
 *             <li>
 *                <p>
 *                   <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_AbortMultipartUpload.html">AbortMultipartUpload</a>
 *                </p>
 *             </li>
 *             <li>
 *                <p>
 *                   <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_ListParts.html">ListParts</a>
 *                </p>
 *             </li>
 *             <li>
 *                <p>
 *                   <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_ListMultipartUploads.html">ListMultipartUploads</a>
 *                </p>
 *             </li>
 *          </ul>
 *          <important>
 *             <p>You must URL encode any signed header values that contain spaces. For example, if your header value is <code>my  file.txt</code>, containing two spaces after <code>my</code>, you must URL encode this value to <code>my%20%20file.txt</code>.</p>
 *          </important>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { S3Client, GetPartCommand } from "@aws-sdk/client-s3"; // ES Modules import
 * // const { S3Client, GetPartCommand } = require("@aws-sdk/client-s3"); // CommonJS import
 * // import type { S3ClientConfig } from "@aws-sdk/client-s3";
 * const config = {}; // type is S3ClientConfig
 * const client = new S3Client(config);
 * const input = { // GetPartRequest
 *   Bucket: "STRING_VALUE", // required
 *   Key: "STRING_VALUE", // required
 *   Range: "STRING_VALUE",
 *   RequestPayer: "requester",
 *   UploadId: "STRING_VALUE", // required
 *   PartNumber: Number("int"), // required
 *   ExpectedBucketOwner: "STRING_VALUE",
 *   ChecksumMode: "ENABLED",
 * };
 * const command = new GetPartCommand(input);
 * const response = await client.send(command);
 * // consume or destroy the stream to free the socket.
 * const bytes = await response.Body.transformToByteArray();
 * // const str = await response.Body.transformToString();
 * // response.Body.destroy(); // only applicable to Node.js Readable streams.
 *
 * // { // GetPartOutput
 * //   Body: "<SdkStream>", // see \@smithy/types -> StreamingBlobPayloadOutputTypes
 * //   AcceptRanges: "STRING_VALUE",
 * //   ContentLength: Number("long"),
 * //   ETag: "STRING_VALUE",
 * //   MultipartUploadStatus: "IN_PROGRESS" || "COMPLETED",
 * //   ChecksumCRC32: "STRING_VALUE",
 * //   ChecksumCRC32C: "STRING_VALUE",
 * //   ChecksumCRC64NVME: "STRING_VALUE",
 * //   ChecksumSHA1: "STRING_VALUE",
 * //   ChecksumSHA256: "STRING_VALUE",
 * //   ChecksumSHA512: "STRING_VALUE",
 * //   ChecksumMD5: "STRING_VALUE",
 * //   ChecksumXXHASH64: "STRING_VALUE",
 * //   ChecksumXXHASH3: "STRING_VALUE",
 * //   ChecksumXXHASH128: "STRING_VALUE",
 * //   VersionId: "STRING_VALUE",
 * //   ContentRange: "STRING_VALUE",
 * //   ServerSideEncryption: "AES256" || "aws:fsx" || "aws:backup" || "aws:kms" || "aws:kms:dsse",
 * //   SSEKMSKeyId: "STRING_VALUE",
 * //   BucketKeyEnabled: true || false,
 * //   StorageClass: "STANDARD" || "REDUCED_REDUNDANCY" || "STANDARD_IA" || "ONEZONE_IA" || "INTELLIGENT_TIERING" || "GLACIER" || "DEEP_ARCHIVE" || "OUTPOSTS" || "GLACIER_IR" || "SNOW" || "EXPRESS_ONEZONE" || "FSX_OPENZFS" || "FSX_ONTAP" || "AWS_BACKUP_WARM" || "AWS_BACKUP_LOW_COST_WARM",
 * //   RequestCharged: "requester",
 * // };
 *
 * ```
 *
 * @param GetPartCommandInput - {@link GetPartCommandInput}
 * @returns {@link GetPartCommandOutput}
 * @see {@link GetPartCommandInput} for command's `input` shape.
 * @see {@link GetPartCommandOutput} for command's `response` shape.
 * @see {@link S3ClientResolvedConfig | config} for S3Client's `config` shape.
 *
 * @throws {@link InvalidObjectState} (client fault)
 *  <p>Object is archived and inaccessible until restored. Use <code>GetObject</code> to retrieve once
 *       restored.</p>
 *          <p>If the object you are retrieving is stored in the S3 Glacier Flexible Retrieval storage class, the
 *       S3 Glacier Deep Archive storage class, the S3 Intelligent-Tiering Archive Access tier, or the
 *       S3 Intelligent-Tiering Deep Archive Access tier, before you can retrieve the object you must first restore a copy
 *       using <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_RestoreObject.html">RestoreObject</a>. Otherwise, this operation returns an <code>InvalidObjectState</code> error. For
 *       information about restoring archived objects, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/restoring-objects.html">Restoring Archived Objects</a> in the
 *         <i>Amazon S3 User Guide</i>.</p>
 *
 * @throws {@link NoSuchBucket} (client fault)
 *  <p>The specified bucket does not exist.</p>
 *
 * @throws {@link NoSuchPart} (client fault)
 *  <p>The specified multipart upload part does not exist. Either the part has not been
 *       uploaded, or the part number exceeds the number of parts in the completed object.</p>
 *
 * @throws {@link NoSuchUpload} (client fault)
 *  <p>The specified multipart upload does not exist. The upload ID might be invalid, or the multipart
 *       upload might have been aborted or completed.</p>
 *
 * @throws {@link S3ServiceException}
 * <p>Base exception class for all service exceptions from S3 service.</p>
 *
 *
 * @public
 */
export class GetPartCommand extends command<GetPartCommandInput, GetPartCommandOutput>(
  _ep0,
  _mw6,
  "GetPart",
  GetPart$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetPartRequest;
      output: GetPartOutput;
    };
    sdk: {
      input: GetPartCommandInput;
      output: GetPartCommandOutput;
    };
  };
}
