// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetDocumentInsightsRequest, GetDocumentInsightsResponse } from "../models/models_0";
import { GetDocumentInsights$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetDocumentInsightsCommand}.
 */
export interface GetDocumentInsightsCommandInput extends GetDocumentInsightsRequest {}
/**
 * @public
 *
 * The output of {@link GetDocumentInsightsCommand}.
 */
export interface GetDocumentInsightsCommandOutput extends GetDocumentInsightsResponse, __MetadataBearer {}

/**
 * Gets the status and results of a document insights job that was started by StartDocumentInsights.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { TextractClient, GetDocumentInsightsCommand } from "@aws-sdk/client-textract"; // ES Modules import
 * // const { TextractClient, GetDocumentInsightsCommand } = require("@aws-sdk/client-textract"); // CommonJS import
 * // import type { TextractClientConfig } from "@aws-sdk/client-textract";
 * const config = {}; // type is TextractClientConfig
 * const client = new TextractClient(config);
 * const input = { // GetDocumentInsightsRequest
 *   JobArn: "STRING_VALUE", // required
 * };
 * const command = new GetDocumentInsightsCommand(input);
 * const response = await client.send(command);
 * // { // GetDocumentInsightsResponse
 * //   Status: "IN_PROGRESS" || "SUCCEEDED" || "FAILED" || "PARTIAL_SUCCESS", // required
 * //   OutputConfiguration: { // OutputConfiguration
 * //     S3Uri: "STRING_VALUE", // required
 * //   },
 * //   ErrorType: "STRING_VALUE",
 * //   ErrorMessage: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param GetDocumentInsightsCommandInput - {@link GetDocumentInsightsCommandInput}
 * @returns {@link GetDocumentInsightsCommandOutput}
 * @see {@link GetDocumentInsightsCommandInput} for command's `input` shape.
 * @see {@link GetDocumentInsightsCommandOutput} for command's `response` shape.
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
 * @throws {@link InvalidJobIdException} (client fault)
 *
 * An invalid job identifier was passed to an asynchronous analysis operation.
 *
 * @throws {@link InvalidParameterException} (client fault)
 *
 * An input parameter violated a constraint. For example, in synchronous operations, an `InvalidParameterException` exception occurs when
 * neither of the `S3Object` or `Bytes` values are supplied in the `Document` request parameter. Validate your parameter before calling
 * the API operation again.
 *
 * @throws {@link ProvisionedThroughputExceededException} (client fault)
 *
 * The number of requests exceeded your throughput limit. If you want to increase this limit, contact Amazon Textract.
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
export class GetDocumentInsightsCommand extends command<GetDocumentInsightsCommandInput, GetDocumentInsightsCommandOutput>(
  _ep0,
  _mw0,
  "GetDocumentInsights",
  GetDocumentInsights$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetDocumentInsightsRequest;
      output: GetDocumentInsightsResponse;
    };
    sdk: {
      input: GetDocumentInsightsCommandInput;
      output: GetDocumentInsightsCommandOutput;
    };
  };
}
