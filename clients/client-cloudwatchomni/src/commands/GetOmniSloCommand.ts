// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetOmniSloInput, GetOmniSloOutput } from "../models/models_0";
import { GetOmniSlo$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetOmniSloCommand}.
 */
export interface GetOmniSloCommandInput extends GetOmniSloInput {}
/**
 * @public
 *
 * The output of {@link GetOmniSloCommand}.
 */
export interface GetOmniSloCommandOutput extends GetOmniSloOutput, __MetadataBearer {}

/**
 * Retrieves a single service level objective (SLO) by its identifier, including
 * its definition and its current state.
 *
 * The state reports the measurement taken when the state last changed, not a
 * live figure. Use ListOmniSlos to enumerate the SLOs in a space.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchOmniClient, GetOmniSloCommand } from "@aws-sdk/client-cloudwatchomni"; // ES Modules import
 * // const { CloudWatchOmniClient, GetOmniSloCommand } = require("@aws-sdk/client-cloudwatchomni"); // CommonJS import
 * // import type { CloudWatchOmniClientConfig } from "@aws-sdk/client-cloudwatchomni";
 * const config = {}; // type is CloudWatchOmniClientConfig
 * const client = new CloudWatchOmniClient(config);
 * const input = { // GetOmniSloInput
 *   spaceId: "STRING_VALUE", // required
 *   sloId: "STRING_VALUE", // required
 * };
 * const command = new GetOmniSloCommand(input);
 * const response = await client.send(command);
 * // { // GetOmniSloOutput
 * //   slo: { // OmniSlo
 * //     name: "STRING_VALUE", // required
 * //     sloId: "STRING_VALUE", // required
 * //     description: "STRING_VALUE",
 * //     accountId: "STRING_VALUE", // required
 * //     spaceId: "STRING_VALUE", // required
 * //     serviceAttributes: { // SloServiceAttributes
 * //       serviceName: "STRING_VALUE", // required
 * //       serviceNamespace: "STRING_VALUE",
 * //       cloudProvider: "STRING_VALUE",
 * //       cloudAccountId: "STRING_VALUE",
 * //       cloudRegion: "STRING_VALUE",
 * //       deploymentEnvironmentName: "STRING_VALUE",
 * //     },
 * //     sli: { // Sli Union: only one key present
 * //       events: { // SliEvents
 * //         bad: { // AlertRuleQuery
 * //           language: "SQL" || "PROMQL", // required
 * //           expression: "STRING_VALUE", // required
 * //         },
 * //         good: {
 * //           language: "SQL" || "PROMQL", // required
 * //           expression: "STRING_VALUE", // required
 * //         },
 * //         total: {
 * //           language: "SQL" || "PROMQL", // required
 * //           expression: "STRING_VALUE", // required
 * //         },
 * //       },
 * //       periods: { // SliPeriods
 * //         periodMinutes: Number("int"),
 * //         query: {
 * //           language: "SQL" || "PROMQL", // required
 * //           expression: "STRING_VALUE", // required
 * //         },
 * //         good: { // SliPeriodCondition
 * //           comparator: "GT" || "LT" || "GTE" || "LTE", // required
 * //           threshold: Number("double"), // required
 * //         },
 * //         bad: {
 * //           comparator: "GT" || "LT" || "GTE" || "LTE", // required
 * //           threshold: Number("double"), // required
 * //         },
 * //       },
 * //     },
 * //     objective: { // SloObjective
 * //       target: Number("double"), // required
 * //       warningBudgetConsumedRatio: Number("double"),
 * //       timeWindow: { // SloTimeWindow Union: only one key present
 * //         rolling: { // SloRollingWindow
 * //           days: Number("int"), // required
 * //         },
 * //         calendar: { // SloCalendarWindow
 * //           unit: "WEEK" || "MONTH", // required
 * //           weekStartDay: "MONDAY" || "TUESDAY" || "WEDNESDAY" || "THURSDAY" || "FRIDAY" || "SATURDAY" || "SUNDAY",
 * //           timeZone: "STRING_VALUE",
 * //         },
 * //       },
 * //     },
 * //     revision: Number("int"), // required
 * //     state: { // SloStateInfo
 * //       value: "OK" || "WARNING" || "CRITICAL" || "NODATA", // required
 * //       noDataReason: "STRING_VALUE",
 * //       transitionedAt: new Date("TIMESTAMP"),
 * //       stateTransitionMeasurement: { // SloStateTransitionMeasurement
 * //         attainment: Number("double"),
 * //         errorBudgetConsumedRatio: Number("double"),
 * //         errorBudget: { // SloErrorBudget
 * //           unit: "EVENTS" || "PERIODS", // required
 * //           total: Number("double"),
 * //           consumed: Number("double"),
 * //         },
 * //       },
 * //     },
 * //     updatedAt: new Date("TIMESTAMP"), // required
 * //     sloArn: "STRING_VALUE", // required
 * //   },
 * // };
 *
 * ```
 *
 * @param GetOmniSloCommandInput - {@link GetOmniSloCommandInput}
 * @returns {@link GetOmniSloCommandOutput}
 * @see {@link GetOmniSloCommandInput} for command's `input` shape.
 * @see {@link GetOmniSloCommandOutput} for command's `response` shape.
 * @see {@link CloudWatchOmniClientResolvedConfig | config} for CloudWatchOmniClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller is not authorized to perform this action.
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
 * @example Retrieve an SLO
 * ```javascript
 * // The following example retrieves a request-based SLO by its identifier. The state reports the measurement taken when the state last changed: 75.1 percent of the error budget, counted in events, had been consumed, which reached the warning ratio of 0.75, so the SLO entered the WARNING state. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   sloId: "9f8e7d6c5b4a49382716051a2b3c4d5e",
 *   spaceId: "a1b2c3d4-5e6f-4a3b-8c9d-0e1f2a3b4c5d"
 * };
 * const command = new GetOmniSloCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   slo: {
 *     accountId: "123456789012",
 *     description: "99.9 percent of checkout API requests succeed over a rolling 30 days.",
 *     name: "checkout-api-availability",
 *     objective: {
 *       target: 99.9,
 *       timeWindow: {
 *         rolling: {
 *           days: 30
 *         }
 *       },
 *       warningBudgetConsumedRatio: 0.75
 *     },
 *     revision: 1,
 *     serviceAttributes: {
 *       cloudAccountId: "123456789012",
 *       cloudProvider: "aws",
 *       cloudRegion: "us-east-1",
 *       deploymentEnvironmentName: "prod",
 *       serviceName: "checkout-api",
 *       serviceNamespace: "retail"
 *     },
 *     sli: {
 *       events: {
 *         good: {
 *           expression: `sum(increase({"http.server.request.duration_count", "service.name"="checkout-api", "http.response.status_code"!~"5.."}[$__interval]))`,
 *           language: "PROMQL"
 *         },
 *         total: {
 *           expression: `sum(increase({"http.server.request.duration_count", "service.name"="checkout-api"}[$__interval]))`,
 *           language: "PROMQL"
 *         }
 *       }
 *     },
 *     sloArn: "arn:aws:cloudwatch:us-east-1:123456789012:omni-slo/9f8e7d6c5b4a49382716051a2b3c4d5e",
 *     sloId: "9f8e7d6c5b4a49382716051a2b3c4d5e",
 *     spaceId: "a1b2c3d4-5e6f-4a3b-8c9d-0e1f2a3b4c5d",
 *     state: {
 *       stateTransitionMeasurement: {
 *         attainment: 99.925,
 *         errorBudget: {
 *           consumed: 931.0,
 *           total: 1240.0,
 *           unit: "EVENTS"
 *         },
 *         errorBudgetConsumedRatio: 0.751
 *       },
 *       transitionedAt: "2026-11-15T21:04:00Z",
 *       value: "WARNING"
 *     },
 *     updatedAt: "2026-11-02T09:15:42Z"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetOmniSloCommand extends command<GetOmniSloCommandInput, GetOmniSloCommandOutput>(
  _ep0,
  _mw0,
  "GetOmniSlo",
  GetOmniSlo$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetOmniSloInput;
      output: GetOmniSloOutput;
    };
    sdk: {
      input: GetOmniSloCommandInput;
      output: GetOmniSloCommandOutput;
    };
  };
}
