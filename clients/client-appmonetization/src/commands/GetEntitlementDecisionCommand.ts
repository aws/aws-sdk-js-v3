// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetEntitlementDecisionRequest, GetEntitlementDecisionResponse } from "../models/models_0";
import { GetEntitlementDecision$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetEntitlementDecisionCommand}.
 */
export interface GetEntitlementDecisionCommandInput extends GetEntitlementDecisionRequest {}
/**
 * @public
 *
 * The output of {@link GetEntitlementDecisionCommand}.
 */
export interface GetEntitlementDecisionCommandOutput extends GetEntitlementDecisionResponse, __MetadataBearer {}

/**
 * Returns an entitlement decision for a user action, indicating whether the action is allowed and
 * why. It takes the pending event's quantity and properties so the check sizes the decision per
 * metric the way PutEvent counts the event: it applies each metric's filter to the properties,
 * counts 1 for a COUNT metric, and reads the summed or maxed field value for a SUM or MAX metric.
 * The decision is DENY when usage already reached the limit, or when folding this event in would
 * push it past (a SUM or COUNT metric adds the increment to current usage, a MAX metric takes the
 * larger of the two). Send the same eventType, quantity and properties you will send on the event:
 * the check applies the rules PutEvent applies to that event. A SUM or MAX metric that reads a
 * property rejects the check with a ValidationException when the property is missing or not a plain
 * decimal, including when properties are omitted or sent as \{\}; a metric filter matches only
 * properties that are present, so a filtered metric is skipped for an event with no properties, as
 * PutEvent skips it. It is idempotent, and it may create the user's default-plan subscription on
 * first use.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, GetEntitlementDecisionCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, GetEntitlementDecisionCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // GetEntitlementDecisionRequest
 *   appId: "STRING_VALUE", // required
 *   userId: "STRING_VALUE", // required
 *   eventType: "STRING_VALUE", // required
 *   scope: "sandbox" || "live", // required
 *   quantity: "STRING_VALUE", // required
 *   properties: { // EventProperties
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new GetEntitlementDecisionCommand(input);
 * const response = await client.send(command);
 * // { // GetEntitlementDecisionResponse
 * //   decision: "ALLOW" || "DENY", // required
 * //   reason: { // EntitlementReason
 * //     category: "CAPABILITY" || "USAGE" || "SYSTEM", // required
 * //     code: "ALLOWED" || "WITHIN_QUOTA" || "NO_QUOTA_RESTRICTION" || "OVERAGE_ACCRUING" || "SERVICE_DEGRADED" || "PAYMENT_PAST_DUE" || "COVERED_BY_PURCHASED_UNITS" || "NO_SUBSCRIPTION" || "SUBSCRIPTION_INACTIVE" || "CAPABILITY_NOT_INCLUDED" || "QUOTA_EXCEEDED" || "SUBSCRIPTION_SUSPENDED" || "OUT_OF_UNITS", // required
 * //   },
 * //   planId: "STRING_VALUE",
 * //   metrics: [ // EntitlementMetricsList
 * //     { // EntitlementMetricStatus
 * //       metricId: "STRING_VALUE", // required
 * //       usedQuantity: Number("long"), // required
 * //       includedQuantity: Number("long"), // required
 * //       remainingQuantity: Number("long"), // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param GetEntitlementDecisionCommandInput - {@link GetEntitlementDecisionCommandInput}
 * @returns {@link GetEntitlementDecisionCommandOutput}
 * @see {@link GetEntitlementDecisionCommandInput} for command's `input` shape.
 * @see {@link GetEntitlementDecisionCommandOutput} for command's `response` shape.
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
export class GetEntitlementDecisionCommand extends command<GetEntitlementDecisionCommandInput, GetEntitlementDecisionCommandOutput>(
  _ep0,
  _mw0,
  "GetEntitlementDecision",
  GetEntitlementDecision$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetEntitlementDecisionRequest;
      output: GetEntitlementDecisionResponse;
    };
    sdk: {
      input: GetEntitlementDecisionCommandInput;
      output: GetEntitlementDecisionCommandOutput;
    };
  };
}
