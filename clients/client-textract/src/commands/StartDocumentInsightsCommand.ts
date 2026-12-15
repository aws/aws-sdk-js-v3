// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { StartDocumentInsightsRequest, StartDocumentInsightsResponse } from "../models/models_0";
import { StartDocumentInsights$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StartDocumentInsightsCommand}.
 */
export interface StartDocumentInsightsCommandInput extends StartDocumentInsightsRequest {}
/**
 * @public
 *
 * The output of {@link StartDocumentInsightsCommand}.
 */
export interface StartDocumentInsightsCommandOutput extends StartDocumentInsightsResponse, __MetadataBearer {}

/**
 * Starts an asynchronous job that analyzes a document using the configuration defined by a project or a set of blueprints. Use
 * GetDocumentInsights to retrieve the results of the job.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { TextractClient, StartDocumentInsightsCommand } from "@aws-sdk/client-textract"; // ES Modules import
 * // const { TextractClient, StartDocumentInsightsCommand } = require("@aws-sdk/client-textract"); // CommonJS import
 * // import type { TextractClientConfig } from "@aws-sdk/client-textract";
 * const config = {}; // type is TextractClientConfig
 * const client = new TextractClient(config);
 * const input = { // StartDocumentInsightsRequest
 *   InputConfiguration: { // InputConfiguration
 *     S3Uri: "STRING_VALUE", // required
 *   },
 *   OutputConfiguration: { // OutputConfiguration
 *     S3Uri: "STRING_VALUE", // required
 *   },
 *   ProjectArn: "STRING_VALUE",
 *   Blueprints: [ // BlueprintItems
 *     { // BlueprintItem
 *       BlueprintArn: "STRING_VALUE", // required
 *       BlueprintVersion: "STRING_VALUE",
 *     },
 *   ],
 *   EncryptionConfiguration: { // EncryptionConfiguration
 *     KmsKeyId: "STRING_VALUE", // required
 *     KmsEncryptionContext: { // KmsEncryptionContext
 *       "<keys>": "STRING_VALUE",
 *     },
 *   },
 *   NotificationConfiguration: { // NotificationConfiguration
 *     EventBridgeConfiguration: { // EventBridgeConfiguration
 *       State: "ENABLED" || "DISABLED", // required
 *     },
 *   },
 *   Tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new StartDocumentInsightsCommand(input);
 * const response = await client.send(command);
 * // { // StartDocumentInsightsResponse
 * //   JobArn: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param StartDocumentInsightsCommandInput - {@link StartDocumentInsightsCommandInput}
 * @returns {@link StartDocumentInsightsCommandOutput}
 * @see {@link StartDocumentInsightsCommandInput} for command's `input` shape.
 * @see {@link StartDocumentInsightsCommandOutput} for command's `response` shape.
 * @see {@link TextractClientResolvedConfig | config} for TextractClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You aren't authorized to perform the action. Use the Amazon Resource Name (ARN) of an authorized user or IAM role to perform the
 * operation.
 *
 * @throws {@link InternalServerError} (server fault)
 *
 * Amazon Textract experienced a service issue. Try your call again.
 *
 * @throws {@link InvalidParameterException} (client fault)
 *
 * An input parameter violated a constraint. For example, in synchronous operations, an `InvalidParameterException` exception occurs when
 * neither of the `S3Object` or `Bytes` values are supplied in the `Document` request parameter. Validate your parameter before calling
 * the API operation again.
 *
 * @throws {@link LimitExceededException} (client fault)
 *
 * An Amazon Textract service limit was exceeded. For example, if you start too many asynchronous jobs concurrently, calls to start
 * operations (`StartDocumentTextDetection`, for example) raise a LimitExceededException exception (HTTP status code: 400) until the
 * number of concurrently running jobs is below the Amazon Textract service limit.
 *
 * @throws {@link ProvisionedThroughputExceededException} (client fault)
 *
 * The number of requests exceeded your throughput limit. If you want to increase this limit, contact Amazon Textract.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * Returned when an operation tried to access a nonexistent resource.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * Indicates that a request was not valid. Check request for proper formatting.
 *
 * @throws {@link TextractServiceException}
 *
 * Base exception class for all service exceptions from Textract service.
 *
 * @public
 */
export class StartDocumentInsightsCommand extends command<StartDocumentInsightsCommandInput, StartDocumentInsightsCommandOutput>(
  _ep0,
  _mw0,
  "StartDocumentInsights",
  StartDocumentInsights$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StartDocumentInsightsRequest;
      output: StartDocumentInsightsResponse;
    };
    sdk: {
      input: StartDocumentInsightsCommandInput;
      output: StartDocumentInsightsCommandOutput;
    };
  };
}
