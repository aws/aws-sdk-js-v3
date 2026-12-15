// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateIngestionStreamRequest, CreateIngestionStreamResponse } from "../models/models_0";
import { CreateIngestionStream$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateIngestionStreamCommand}.
 */
export interface CreateIngestionStreamCommandInput extends CreateIngestionStreamRequest {}
/**
 * @public
 *
 * The output of {@link CreateIngestionStreamCommand}.
 */
export interface CreateIngestionStreamCommandOutput extends CreateIngestionStreamResponse, __MetadataBearer {}

/**
 * <p>Creates an ingestion stream that continuously ingests data from Amazon S3 buckets
 *             into an index in an OpenSearch Service domain. An ingestion stream processes Amazon S3
 *             event notifications delivered to an Amazon SQS queue and ingests new objects as they
 *             arrive. The stream continues to ingest data until you delete it. To perform a one-time
 *             bulk ingestion instead, use <code>CreateIngestionJob</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { OpenSearchClient, CreateIngestionStreamCommand } from "@aws-sdk/client-opensearch"; // ES Modules import
 * // const { OpenSearchClient, CreateIngestionStreamCommand } = require("@aws-sdk/client-opensearch"); // CommonJS import
 * // import type { OpenSearchClientConfig } from "@aws-sdk/client-opensearch";
 * const config = {}; // type is OpenSearchClientConfig
 * const client = new OpenSearchClient(config);
 * const input = { // CreateIngestionStreamRequest
 *   DomainName: "STRING_VALUE", // required
 *   IngestionStreamName: "STRING_VALUE", // required
 *   IndexName: "STRING_VALUE", // required
 *   FailureIndexName: "STRING_VALUE",
 *   Source: { // IngestionStreamSource
 *     S3: { // IngestionStreamS3Source
 *       SqsArn: "STRING_VALUE", // required
 *       Buckets: [ // IngestionStreamBucketConfigs
 *         { // IngestionStreamBucketConfig
 *           Bucket: "STRING_VALUE", // required
 *           BucketOwnerAccountId: "STRING_VALUE",
 *           InitialScan: "ENABLED" || "DISABLED",
 *         },
 *       ],
 *     },
 *   },
 *   RoleArn: "STRING_VALUE", // required
 *   TagList: [ // TagList
 *     { // Tag
 *       Key: "STRING_VALUE", // required
 *       Value: "STRING_VALUE", // required
 *     },
 *   ],
 * };
 * const command = new CreateIngestionStreamCommand(input);
 * const response = await client.send(command);
 * // { // CreateIngestionStreamResponse
 * //   IngestionStreamDetail: { // IngestionStreamDetail
 * //     IngestionStreamId: "STRING_VALUE",
 * //     Arn: "STRING_VALUE",
 * //     DomainArn: "STRING_VALUE",
 * //     DomainName: "STRING_VALUE",
 * //     IngestionStreamName: "STRING_VALUE",
 * //     IndexName: "STRING_VALUE",
 * //     FailureIndexName: "STRING_VALUE",
 * //     Source: { // IngestionStreamSource
 * //       S3: { // IngestionStreamS3Source
 * //         SqsArn: "STRING_VALUE", // required
 * //         Buckets: [ // IngestionStreamBucketConfigs
 * //           { // IngestionStreamBucketConfig
 * //             Bucket: "STRING_VALUE", // required
 * //             BucketOwnerAccountId: "STRING_VALUE",
 * //             InitialScan: "ENABLED" || "DISABLED",
 * //           },
 * //         ],
 * //       },
 * //     },
 * //     RoleArn: "STRING_VALUE",
 * //     Status: "CREATING" || "ACTIVE" || "DELETING" || "DELETED" || "CREATE_FAILED" || "DELETE_FAILED",
 * //     CreatedAt: new Date("TIMESTAMP"),
 * //     UpdatedAt: new Date("TIMESTAMP"),
 * //     State: "STARTING" || "SCANNING" || "INGESTION_IN_PROGRESS" || "INGESTION_COMPLETE" || "STOPPED" || "FAILED",
 * //     Statistics: { // IngestionStatistics
 * //       S3: { // IngestionS3Statistics
 * //         ObjectsDiscovered: Number("long"),
 * //         ObjectsIngested: Number("long"),
 * //         ObjectsFailed: Number("long"),
 * //       },
 * //     },
 * //     FailureReasons: [ // IngestionIssues
 * //       { // IngestionIssue
 * //         Code: "SOURCE_ACCESS_DENIED" || "SOURCE_RESOURCE_NOT_FOUND" || "DESTINATION_ACCESS_DENIED" || "DESTINATION_RESOURCE_NOT_FOUND" || "INTERNAL_SERVER_ERROR",
 * //         Message: "STRING_VALUE",
 * //       },
 * //     ],
 * //     ActiveAlerts: [
 * //       {
 * //         Code: "SOURCE_ACCESS_DENIED" || "SOURCE_RESOURCE_NOT_FOUND" || "DESTINATION_ACCESS_DENIED" || "DESTINATION_RESOURCE_NOT_FOUND" || "INTERNAL_SERVER_ERROR",
 * //         Message: "STRING_VALUE",
 * //       },
 * //     ],
 * //   },
 * // };
 *
 * ```
 *
 * @param CreateIngestionStreamCommandInput - {@link CreateIngestionStreamCommandInput}
 * @returns {@link CreateIngestionStreamCommandOutput}
 * @see {@link CreateIngestionStreamCommandInput} for command's `input` shape.
 * @see {@link CreateIngestionStreamCommandOutput} for command's `response` shape.
 * @see {@link OpenSearchClientResolvedConfig | config} for OpenSearchClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>An error occurred because you don't have permissions to access the resource.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>An error occurred because the client attempts to remove a resource that is currently in use.</p>
 *
 * @throws {@link DependencyFailureException} (client fault)
 *  <p>An exception for when a failure in one of the dependencies results in the service being unable to fetch details about the resource.</p>
 *
 * @throws {@link DisabledOperationException} (client fault)
 *  <p>An error occured because the client wanted to access an unsupported operation.</p>
 *
 * @throws {@link InternalException} (server fault)
 *  <p>Request processing failed because of an unknown error, exception, or internal failure.</p>
 *
 * @throws {@link LimitExceededException} (client fault)
 *  <p>An exception for trying to create more than the allowed number of resources or sub-resources.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>An exception for accessing or deleting a resource that doesn't exist.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>An exception for when a request would cause a service quota to be exceeded.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied due to request throttling. Reduce the frequency of your requests and try again.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>An exception for accessing or deleting a resource that doesn't exist.</p>
 *
 * @throws {@link OpenSearchServiceException}
 * <p>Base exception class for all service exceptions from OpenSearch service.</p>
 *
 *
 * @public
 */
export class CreateIngestionStreamCommand extends command<CreateIngestionStreamCommandInput, CreateIngestionStreamCommandOutput>(
  _ep0,
  _mw0,
  "CreateIngestionStream",
  CreateIngestionStream$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateIngestionStreamRequest;
      output: CreateIngestionStreamResponse;
    };
    sdk: {
      input: CreateIngestionStreamCommandInput;
      output: CreateIngestionStreamCommandOutput;
    };
  };
}
