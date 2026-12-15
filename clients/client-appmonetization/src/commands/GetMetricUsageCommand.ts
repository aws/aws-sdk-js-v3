// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetMetricUsageRequest, GetMetricUsageResponse } from "../models/models_0";
import { GetMetricUsage$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetMetricUsageCommand}.
 */
export interface GetMetricUsageCommandInput extends GetMetricUsageRequest {}
/**
 * @public
 *
 * The output of {@link GetMetricUsageCommand}.
 */
export interface GetMetricUsageCommandOutput extends GetMetricUsageResponse, __MetadataBearer {}

/**
 * Returns a user's raw per-metric usage over a caller-supplied window. Usage is aggregated
 * by event time with each metric's aggregation function: summed or counted, or the largest value
 * for a MAX metric, in the environment the scope selects (the live app or its sandbox).
 * It returns usage only: it does not resolve the user's plan, apply quota, or attribute usage
 * to a plan. Combine it with GetSubscriptionHistory to compute charges for each plan the user
 * was on, or compare it against a plan's allowance to make an entitlement decision.
 *
 * Usage is read at hour resolution: startedAt is floored to its hour and endedAt is rounded
 * up to the next hour boundary, so the window read can be wider than the requested one.
 *
 * Paginated over the app's metric set: one page of per-metric usage per call, continued
 * with nextToken. The window is fixed across a pagination sequence.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, GetMetricUsageCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, GetMetricUsageCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // GetMetricUsageRequest
 *   appId: "STRING_VALUE", // required
 *   userId: "STRING_VALUE", // required
 *   startedAt: new Date("TIMESTAMP"), // required
 *   endedAt: new Date("TIMESTAMP"), // required
 *   scope: "sandbox" || "live", // required
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new GetMetricUsageCommand(input);
 * const response = await client.send(command);
 * // { // GetMetricUsageResponse
 * //   usage: [ // MetricUsageList // required
 * //     { // MetricUsage
 * //       metricId: "STRING_VALUE", // required
 * //       quantity: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param GetMetricUsageCommandInput - {@link GetMetricUsageCommandInput}
 * @returns {@link GetMetricUsageCommandOutput}
 * @see {@link GetMetricUsageCommandInput} for command's `input` shape.
 * @see {@link GetMetricUsageCommandOutput} for command's `response` shape.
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
export class GetMetricUsageCommand extends command<GetMetricUsageCommandInput, GetMetricUsageCommandOutput>(
  _ep0,
  _mw0,
  "GetMetricUsage",
  GetMetricUsage$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetMetricUsageRequest;
      output: GetMetricUsageResponse;
    };
    sdk: {
      input: GetMetricUsageCommandInput;
      output: GetMetricUsageCommandOutput;
    };
  };
}
