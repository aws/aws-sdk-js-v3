// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { QueryVectorsInput, QueryVectorsOutput } from "../models/models_0";
import { QueryVectors$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link QueryVectorsCommand}.
 */
export interface QueryVectorsCommandInput extends QueryVectorsInput {}
/**
 * @public
 *
 * The output of {@link QueryVectorsCommand}.
 */
export interface QueryVectorsCommandOutput extends QueryVectorsOutput, __MetadataBearer {}

/**
 * Returns matching vector keys from a vector index ranked by vector similarity, full-text relevance, or both. Specify `queryVector` to
 * perform a vector search, specify `queryTexts` to perform a full-text search, or specify both to perform a hybrid search. Full-text
 * search ranks results using BM25. Hybrid search combines the vector and full-text rankings using Reciprocal Rank Fusion (RRF).
 *
 * Amazon S3 Vectors ranks results by distance for a vector-only search, by BM25 score for a full-text-only search, and by RRF score for a
 * hybrid search. You can optionally include computed distances, relevance scores, and vector metadata in the response. Full-text and
 * hybrid searches require a vector index in `ENHANCED` mode.
 *
 * To specify the vector index, you can either use both the vector bucket name and the vector index name, or use the vector index Amazon
 * Resource Name (ARN).
 *
 * - **Permissions**
 *
 *   You must have the `s3vectors:QueryVectors` permission to use this operation. Additional permissions are required based on the request
 *   parameters you specify:
 *
 *   - With only `s3vectors:QueryVectors` permission, you can retrieve vector keys of approximate nearest neighbors and computed distances
 *     between these vectors. This permission is sufficient only when you don't set `queryTexts`, don't set any metadata filters, and
 *     don't request metadata (by keeping the `returnMetadata` parameter set to `false` or not specified).
 *   - To use `queryTexts`, a metadata filter, or `returnMetadata` set to `true` with this operation, you must have both the
 *     `s3vectors:QueryVectors` and `s3vectors:GetVectors` permissions. If you use any of these options without the `s3vectors:GetVectors`
 *     permission, Amazon S3 Vectors returns an `AccessDeniedException`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { S3VectorsClient, QueryVectorsCommand } from "@aws-sdk/client-s3vectors"; // ES Modules import
 * // const { S3VectorsClient, QueryVectorsCommand } = require("@aws-sdk/client-s3vectors"); // CommonJS import
 * // import type { S3VectorsClientConfig } from "@aws-sdk/client-s3vectors";
 * const config = {}; // type is S3VectorsClientConfig
 * const client = new S3VectorsClient(config);
 * const input = { // QueryVectorsInput
 *   vectorBucketName: "STRING_VALUE",
 *   indexName: "STRING_VALUE",
 *   indexArn: "STRING_VALUE",
 *   topK: Number("int"), // required
 *   queryVector: { // VectorData Union: only one key present
 *     float32: [ // Float32VectorData
 *       Number("float"),
 *     ],
 *   },
 *   filter: "DOCUMENT_VALUE",
 *   queryMode: "CLASSIC" || "ENHANCED",
 *   returnMetadata: true || false,
 *   returnDistance: true || false,
 *   queryTexts: [ // QueryTextList
 *     { // QueryText
 *       text: "STRING_VALUE", // required
 *       metadataKey: "STRING_VALUE", // required
 *     },
 *   ],
 *   returnScores: true || false,
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new QueryVectorsCommand(input);
 * const response = await client.send(command);
 * // { // QueryVectorsOutput
 * //   vectors: [ // QueryVectorsOutputList // required
 * //     { // QueryOutputVector
 * //       distance: Number("float"),
 * //       scores: { // QueryScores
 * //         fused: Number("float"),
 * //         bm25Scores: [ // Bm25ScoreList
 * //           { // Bm25Score
 * //             metadataKey: "STRING_VALUE", // required
 * //             score: Number("float"), // required
 * //           },
 * //         ],
 * //         vectorDistance: Number("float"),
 * //       },
 * //       key: "STRING_VALUE", // required
 * //       metadata: "DOCUMENT_VALUE",
 * //     },
 * //   ],
 * //   distanceMetric: "euclidean" || "cosine", // required
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param QueryVectorsCommandInput - {@link QueryVectorsCommandInput}
 * @returns {@link QueryVectorsCommandOutput}
 * @see {@link QueryVectorsCommandInput} for command's `input` shape.
 * @see {@link QueryVectorsCommandOutput} for command's `response` shape.
 * @see {@link S3VectorsClientResolvedConfig | config} for S3VectorsClient's `config` shape.
 *
 * @throws {@link KmsDisabledException} (client fault)
 *
 * The specified Amazon Web Services KMS key isn't enabled.
 *
 * @throws {@link KmsInvalidKeyUsageException} (client fault)
 *
 * The request was rejected for one of the following reasons:
 *
 * - The `KeyUsage` value of the KMS key is incompatible with the API operation.
 * - The encryption algorithm or signing algorithm specified for the operation is incompatible with the type of key material in the KMS
 *   key (`KeySpec`).
 *
 * For more information, see
 * [InvalidKeyUsageException](https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html#API_Encrypt_Errors) in the *Amazon Web
 * Services Key Management Service API Reference*.
 *
 * @throws {@link KmsInvalidStateException} (client fault)
 *
 * The key state of the KMS key isn't compatible with the operation.
 *
 * For more information, see
 * [KMSInvalidStateException](https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html#API_Encrypt_Errors) in the *Amazon Web
 * Services Key Management Service API Reference*.
 *
 * @throws {@link KmsNotFoundException} (client fault)
 *
 * The KMS key can't be found.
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
export class QueryVectorsCommand extends command<QueryVectorsCommandInput, QueryVectorsCommandOutput>(
  _ep0,
  _mw0,
  "QueryVectors",
  QueryVectors$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: QueryVectorsInput;
      output: QueryVectorsOutput;
    };
    sdk: {
      input: QueryVectorsCommandInput;
      output: QueryVectorsCommandOutput;
    };
  };
}
