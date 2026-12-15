// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListMetricsRequest, ListMetricsResponse } from "../models/models_0";
import { ListMetrics$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListMetricsCommand}.
 */
export interface ListMetricsCommandInput extends ListMetricsRequest {}
/**
 * @public
 *
 * The output of {@link ListMetricsCommand}.
 */
export interface ListMetricsCommandOutput extends ListMetricsResponse, __MetadataBearer {}

/**
 * Returns the metrics for an app. Returns a paginated list; we recommend using pagination to
 * ensure that the operation returns quickly and successfully.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, ListMetricsCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, ListMetricsCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // ListMetricsRequest
 *   appId: "STRING_VALUE", // required
 *   stage: "DRAFT" || "PUBLISHED",
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 *   scope: "sandbox" || "live", // required
 * };
 * const command = new ListMetricsCommand(input);
 * const response = await client.send(command);
 * // { // ListMetricsResponse
 * //   metrics: [ // MetricList // required
 * //     { // Metric
 * //       appId: "STRING_VALUE", // required
 * //       metricId: "STRING_VALUE", // required
 * //       name: "STRING_VALUE", // required
 * //       description: "STRING_VALUE", // required
 * //       eventType: "STRING_VALUE", // required
 * //       unitName: "STRING_VALUE", // required
 * //       definition: { // MetricDefinition
 * //         filters: [ // MetricFilterList // required
 * //           { // MetricFilter
 * //             field: "STRING_VALUE", // required
 * //             operator: "EQUALS" || "NOT_EQUALS" || "IN" || "NOT_IN", // required
 * //             values: [ // FilterValueList // required
 * //               "STRING_VALUE",
 * //             ],
 * //           },
 * //         ],
 * //         function: "SUM" || "COUNT" || "MAX", // required
 * //         functionField: "STRING_VALUE",
 * //         groupBy: [ // GroupByFieldList // required
 * //           "STRING_VALUE",
 * //         ],
 * //         period: "MONTHLY", // required
 * //       },
 * //       arn: "STRING_VALUE",
 * //       stage: "DRAFT" || "PUBLISHED",
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListMetricsCommandInput - {@link ListMetricsCommandInput}
 * @returns {@link ListMetricsCommandOutput}
 * @see {@link ListMetricsCommandInput} for command's `input` shape.
 * @see {@link ListMetricsCommandOutput} for command's `response` shape.
 * @see {@link AppMonetizationClientResolvedConfig | config} for AppMonetizationClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller does not have sufficient permission to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The referenced resource does not exist.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was denied due to request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *  The request failed input validation.
 *
 * @throws {@link AppMonetizationServiceException}
 * <p>Base exception class for all service exceptions from AppMonetization service.</p>
 *
 *
 * @public
 */
export class ListMetricsCommand extends command<ListMetricsCommandInput, ListMetricsCommandOutput>(
  _ep0,
  _mw0,
  "ListMetrics",
  ListMetrics$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListMetricsRequest;
      output: ListMetricsResponse;
    };
    sdk: {
      input: ListMetricsCommandInput;
      output: ListMetricsCommandOutput;
    };
  };
}
