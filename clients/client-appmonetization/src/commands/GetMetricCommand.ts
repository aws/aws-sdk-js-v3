// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetMetricRequest, GetMetricResponse } from "../models/models_0";
import { GetMetric$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetMetricCommand}.
 */
export interface GetMetricCommandInput extends GetMetricRequest {}
/**
 * @public
 *
 * The output of {@link GetMetricCommand}.
 */
export interface GetMetricCommandOutput extends GetMetricResponse, __MetadataBearer {}

/**
 * Returns the details of a metric.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, GetMetricCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, GetMetricCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // GetMetricRequest
 *   appId: "STRING_VALUE", // required
 *   metricId: "STRING_VALUE", // required
 *   stage: "DRAFT" || "PUBLISHED",
 *   scope: "sandbox" || "live", // required
 * };
 * const command = new GetMetricCommand(input);
 * const response = await client.send(command);
 * // { // GetMetricResponse
 * //   metric: { // Metric
 * //     appId: "STRING_VALUE", // required
 * //     metricId: "STRING_VALUE", // required
 * //     name: "STRING_VALUE", // required
 * //     description: "STRING_VALUE", // required
 * //     eventType: "STRING_VALUE", // required
 * //     unitName: "STRING_VALUE", // required
 * //     definition: { // MetricDefinition
 * //       filters: [ // MetricFilterList // required
 * //         { // MetricFilter
 * //           field: "STRING_VALUE", // required
 * //           operator: "EQUALS" || "NOT_EQUALS" || "IN" || "NOT_IN", // required
 * //           values: [ // FilterValueList // required
 * //             "STRING_VALUE",
 * //           ],
 * //         },
 * //       ],
 * //       function: "SUM" || "COUNT" || "MAX", // required
 * //       functionField: "STRING_VALUE",
 * //       groupBy: [ // GroupByFieldList // required
 * //         "STRING_VALUE",
 * //       ],
 * //       period: "MONTHLY", // required
 * //     },
 * //     arn: "STRING_VALUE",
 * //     stage: "DRAFT" || "PUBLISHED",
 * //   },
 * // };
 *
 * ```
 *
 * @param GetMetricCommandInput - {@link GetMetricCommandInput}
 * @returns {@link GetMetricCommandOutput}
 * @see {@link GetMetricCommandInput} for command's `input` shape.
 * @see {@link GetMetricCommandOutput} for command's `response` shape.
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
export class GetMetricCommand extends command<GetMetricCommandInput, GetMetricCommandOutput>(
  _ep0,
  _mw0,
  "GetMetric",
  GetMetric$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetMetricRequest;
      output: GetMetricResponse;
    };
    sdk: {
      input: GetMetricCommandInput;
      output: GetMetricCommandOutput;
    };
  };
}
