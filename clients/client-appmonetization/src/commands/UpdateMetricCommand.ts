// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateMetricRequest, UpdateMetricResponse } from "../models/models_0";
import { UpdateMetric$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateMetricCommand}.
 */
export interface UpdateMetricCommandInput extends UpdateMetricRequest {}
/**
 * @public
 *
 * The output of {@link UpdateMetricCommand}.
 */
export interface UpdateMetricCommandOutput extends UpdateMetricResponse, __MetadataBearer {}

/**
 * Updates an existing metric. Only a draft metric, one that has never been published, can be
 * modified. After a metric is published, every field is frozen and any update is rejected with a
 * ConflictException. To change a published metric, archive it and create a new metric.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, UpdateMetricCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, UpdateMetricCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // UpdateMetricRequest
 *   appId: "STRING_VALUE", // required
 *   metricId: "STRING_VALUE", // required
 *   name: "STRING_VALUE",
 *   description: "STRING_VALUE",
 *   eventType: "STRING_VALUE",
 *   unitName: "STRING_VALUE",
 *   definition: { // MetricDefinition
 *     filters: [ // MetricFilterList // required
 *       { // MetricFilter
 *         field: "STRING_VALUE", // required
 *         operator: "EQUALS" || "NOT_EQUALS" || "IN" || "NOT_IN", // required
 *         values: [ // FilterValueList // required
 *           "STRING_VALUE",
 *         ],
 *       },
 *     ],
 *     function: "SUM" || "COUNT" || "MAX", // required
 *     functionField: "STRING_VALUE",
 *     groupBy: [ // GroupByFieldList // required
 *       "STRING_VALUE",
 *     ],
 *     period: "MONTHLY", // required
 *   },
 * };
 * const command = new UpdateMetricCommand(input);
 * const response = await client.send(command);
 * // { // UpdateMetricResponse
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
 * @param UpdateMetricCommandInput - {@link UpdateMetricCommandInput}
 * @returns {@link UpdateMetricCommandOutput}
 * @see {@link UpdateMetricCommandInput} for command's `input` shape.
 * @see {@link UpdateMetricCommandOutput} for command's `response` shape.
 * @see {@link AppMonetizationClientResolvedConfig | config} for AppMonetizationClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller does not have sufficient permission to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *  The request conflicts with the current state of the resource, such as a duplicate identifier or a version mismatch. Retrieve the current state of the resource and retry the request.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link InvalidConfigurationException} (client fault)
 *  The requested configuration is not valid.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The referenced resource does not exist.
 *
 * @throws {@link RevisionConflictException} (client fault)
 *  The request's revision does not match the resource's current revision. Retry with the current revision.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  The request would cause a service quota to be exceeded.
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
export class UpdateMetricCommand extends command<UpdateMetricCommandInput, UpdateMetricCommandOutput>(
  _ep0,
  _mw0,
  "UpdateMetric",
  UpdateMetric$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateMetricRequest;
      output: UpdateMetricResponse;
    };
    sdk: {
      input: UpdateMetricCommandInput;
      output: UpdateMetricCommandOutput;
    };
  };
}
