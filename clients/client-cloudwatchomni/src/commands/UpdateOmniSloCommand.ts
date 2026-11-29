// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateOmniSloInput, UpdateOmniSloOutput } from "../models/models_1";
import { UpdateOmniSlo$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateOmniSloCommand}.
 */
export interface UpdateOmniSloCommandInput extends UpdateOmniSloInput {}
/**
 * @public
 *
 * The output of {@link UpdateOmniSloCommand}.
 */
export interface UpdateOmniSloCommandOutput extends UpdateOmniSloOutput, __MetadataBearer {}

/**
 * Updates an existing SLO.
 *
 * Omitted members are left unchanged, and a member that is present replaces that
 * block whole, so read the SLO, change it, and write it back. Changing the SLI
 * starts a new revision, which restarts the window totals.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchOmniClient, UpdateOmniSloCommand } from "@aws-sdk/client-cloudwatchomni"; // ES Modules import
 * // const { CloudWatchOmniClient, UpdateOmniSloCommand } = require("@aws-sdk/client-cloudwatchomni"); // CommonJS import
 * // import type { CloudWatchOmniClientConfig } from "@aws-sdk/client-cloudwatchomni";
 * const config = {}; // type is CloudWatchOmniClientConfig
 * const client = new CloudWatchOmniClient(config);
 * const input = { // UpdateOmniSloInput
 *   spaceId: "STRING_VALUE", // required
 *   sloId: "STRING_VALUE", // required
 *   name: "STRING_VALUE",
 *   description: "STRING_VALUE",
 *   serviceAttributes: { // SloServiceAttributes
 *     serviceName: "STRING_VALUE", // required
 *     serviceNamespace: "STRING_VALUE",
 *     cloudProvider: "STRING_VALUE",
 *     cloudAccountId: "STRING_VALUE",
 *     cloudRegion: "STRING_VALUE",
 *     deploymentEnvironmentName: "STRING_VALUE",
 *   },
 *   sli: { // Sli Union: only one key present
 *     events: { // SliEvents
 *       bad: { // AlertRuleQuery
 *         language: "SQL" || "PROMQL", // required
 *         expression: "STRING_VALUE", // required
 *       },
 *       good: {
 *         language: "SQL" || "PROMQL", // required
 *         expression: "STRING_VALUE", // required
 *       },
 *       total: {
 *         language: "SQL" || "PROMQL", // required
 *         expression: "STRING_VALUE", // required
 *       },
 *     },
 *     periods: { // SliPeriods
 *       periodMinutes: Number("int"),
 *       query: {
 *         language: "SQL" || "PROMQL", // required
 *         expression: "STRING_VALUE", // required
 *       },
 *       good: { // SliPeriodCondition
 *         comparator: "GT" || "LT" || "GTE" || "LTE", // required
 *         threshold: Number("double"), // required
 *       },
 *       bad: {
 *         comparator: "GT" || "LT" || "GTE" || "LTE", // required
 *         threshold: Number("double"), // required
 *       },
 *     },
 *   },
 *   objective: { // SloObjective
 *     target: Number("double"), // required
 *     warningBudgetConsumedRatio: Number("double"),
 *     timeWindow: { // SloTimeWindow Union: only one key present
 *       rolling: { // SloRollingWindow
 *         days: Number("int"), // required
 *       },
 *       calendar: { // SloCalendarWindow
 *         unit: "WEEK" || "MONTH", // required
 *         weekStartDay: "MONDAY" || "TUESDAY" || "WEDNESDAY" || "THURSDAY" || "FRIDAY" || "SATURDAY" || "SUNDAY",
 *         timeZone: "STRING_VALUE",
 *       },
 *     },
 *   },
 * };
 * const command = new UpdateOmniSloCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param UpdateOmniSloCommandInput - {@link UpdateOmniSloCommandInput}
 * @returns {@link UpdateOmniSloCommandOutput}
 * @see {@link UpdateOmniSloCommandInput} for command's `input` shape.
 * @see {@link UpdateOmniSloCommandOutput} for command's `response` shape.
 * @see {@link CloudWatchOmniClientResolvedConfig | config} for CloudWatchOmniClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller is not authorized to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *  The operation could not be completed because of a conflict with the current
 * state of the resource.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The specified resource does not exist.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was throttled due to exceeding the allowed request rate.
 *
 * @throws {@link ValidationException} (client fault)
 *  A parameter is specified incorrectly.
 *
 * @throws {@link CloudWatchOmniServiceException}
 * <p>Base exception class for all service exceptions from CloudWatchOmni service.</p>
 *
 *
 * @example Lower the target of an SLO
 * ```javascript
 * // The following example lowers the target of an SLO from 99.9 to 99.5 percent. A supplied objective is replaced whole, so the warning ratio and the time window to keep are sent again. The SLI is not changed, so no new revision starts and the error budget is recomputed from the stored window totals. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   objective: {
 *     target: 99.5,
 *     timeWindow: {
 *       rolling: {
 *         days: 30
 *       }
 *     },
 *     warningBudgetConsumedRatio: 0.75
 *   },
 *   sloId: "9f8e7d6c5b4a49382716051a2b3c4d5e",
 *   spaceId: "a1b2c3d4-5e6f-4a3b-8c9d-0e1f2a3b4c5d"
 * };
 * const command = new UpdateOmniSloCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @example Change the SLI of an SLO
 * ```javascript
 * // The following example changes the good condition of a time-slice SLI to a p99 latency of at most 250 milliseconds. A supplied SLI is replaced whole, so the period length and the query are sent again. Changing the SLI starts a new revision, and the window totals restart. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   sli: {
 *     periods: {
 *       good: {
 *         comparator: "LTE",
 *         threshold: 0.25
 *       },
 *       periodMinutes: 1,
 *       query: {
 *         expression: `histogram_quantile(0.99, sum by (le) (rate({"http.server.request.duration_bucket", "service.name"="checkout-api"}[$__interval])))`,
 *         language: "PROMQL"
 *       }
 *     }
 *   },
 *   sloId: "7a6b5c4d3e2f41a0b9c8d7e6f5a4b3c2",
 *   spaceId: "a1b2c3d4-5e6f-4a3b-8c9d-0e1f2a3b4c5d"
 * };
 * const command = new UpdateOmniSloCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class UpdateOmniSloCommand extends command<UpdateOmniSloCommandInput, UpdateOmniSloCommandOutput>(
  _ep0,
  _mw0,
  "UpdateOmniSlo",
  UpdateOmniSlo$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateOmniSloInput;
      output: {};
    };
    sdk: {
      input: UpdateOmniSloCommandInput;
      output: UpdateOmniSloCommandOutput;
    };
  };
}
