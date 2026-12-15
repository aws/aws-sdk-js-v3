// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetIngestionJobRequest, GetIngestionJobResponse } from "../models/models_0";
import { GetIngestionJob$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetIngestionJobCommand}.
 */
export interface GetIngestionJobCommandInput extends GetIngestionJobRequest {}
/**
 * @public
 *
 * The output of {@link GetIngestionJobCommand}.
 */
export interface GetIngestionJobCommandOutput extends GetIngestionJobResponse, __MetadataBearer {}

/**
 * <p>Returns information about an ingestion job, including its configuration, status, and
 *             processing state.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { OpenSearchClient, GetIngestionJobCommand } from "@aws-sdk/client-opensearch"; // ES Modules import
 * // const { OpenSearchClient, GetIngestionJobCommand } = require("@aws-sdk/client-opensearch"); // CommonJS import
 * // import type { OpenSearchClientConfig } from "@aws-sdk/client-opensearch";
 * const config = {}; // type is OpenSearchClientConfig
 * const client = new OpenSearchClient(config);
 * const input = { // GetIngestionJobRequest
 *   DomainName: "STRING_VALUE", // required
 *   IngestionJobId: "STRING_VALUE", // required
 * };
 * const command = new GetIngestionJobCommand(input);
 * const response = await client.send(command);
 * // { // GetIngestionJobResponse
 * //   IngestionJobDetail: { // IngestionJobDetail
 * //     IngestionJobId: "STRING_VALUE",
 * //     Arn: "STRING_VALUE",
 * //     DomainArn: "STRING_VALUE",
 * //     DomainName: "STRING_VALUE",
 * //     IngestionJobName: "STRING_VALUE",
 * //     IndexName: "STRING_VALUE",
 * //     FailureIndexName: "STRING_VALUE",
 * //     Source: { // IngestionJobSource
 * //       S3: { // IngestionJobS3Source
 * //         Bucket: "STRING_VALUE", // required
 * //         BucketOwnerAccountId: "STRING_VALUE",
 * //         KeyPrefix: "STRING_VALUE",
 * //       },
 * //     },
 * //     Status: "CREATING" || "ACTIVE" || "COMPLETED" || "CANCELLING" || "CANCELLED" || "FAILED" || "CREATE_FAILED" || "CANCEL_FAILED",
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
 * @param GetIngestionJobCommandInput - {@link GetIngestionJobCommandInput}
 * @returns {@link GetIngestionJobCommandOutput}
 * @see {@link GetIngestionJobCommandInput} for command's `input` shape.
 * @see {@link GetIngestionJobCommandOutput} for command's `response` shape.
 * @see {@link OpenSearchClientResolvedConfig | config} for OpenSearchClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>An error occurred because you don't have permissions to access the resource.</p>
 *
 * @throws {@link DisabledOperationException} (client fault)
 *  <p>An error occured because the client wanted to access an unsupported operation.</p>
 *
 * @throws {@link InternalException} (server fault)
 *  <p>Request processing failed because of an unknown error, exception, or internal failure.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>An exception for accessing or deleting a resource that doesn't exist.</p>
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
export class GetIngestionJobCommand extends command<GetIngestionJobCommandInput, GetIngestionJobCommandOutput>(
  _ep0,
  _mw0,
  "GetIngestionJob",
  GetIngestionJob$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetIngestionJobRequest;
      output: GetIngestionJobResponse;
    };
    sdk: {
      input: GetIngestionJobCommandInput;
      output: GetIngestionJobCommandOutput;
    };
  };
}
