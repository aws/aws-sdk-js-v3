// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateOmniSloInput, CreateOmniSloOutput } from "../models/models_0";
import { CreateOmniSlo$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateOmniSloCommand}.
 */
export interface CreateOmniSloCommandInput extends CreateOmniSloInput {}
/**
 * @public
 *
 * The output of {@link CreateOmniSloCommand}.
 */
export interface CreateOmniSloCommandOutput extends CreateOmniSloOutput, __MetadataBearer {}

/**
 * Creates a service level objective (SLO) within a space.
 *
 * The SLO measures a service against a reliability target over a time window.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchOmniClient, CreateOmniSloCommand } from "@aws-sdk/client-cloudwatchomni"; // ES Modules import
 * // const { CloudWatchOmniClient, CreateOmniSloCommand } = require("@aws-sdk/client-cloudwatchomni"); // CommonJS import
 * // import type { CloudWatchOmniClientConfig } from "@aws-sdk/client-cloudwatchomni";
 * const config = {}; // type is CloudWatchOmniClientConfig
 * const client = new CloudWatchOmniClient(config);
 * const input = { // CreateOmniSloInput
 *   spaceId: "STRING_VALUE", // required
 *   name: "STRING_VALUE", // required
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
 *   tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new CreateOmniSloCommand(input);
 * const response = await client.send(command);
 * // { // CreateOmniSloOutput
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
 * @param CreateOmniSloCommandInput - {@link CreateOmniSloCommandInput}
 * @returns {@link CreateOmniSloCommandOutput}
 * @see {@link CreateOmniSloCommandInput} for command's `input` shape.
 * @see {@link CreateOmniSloCommandOutput} for command's `response` shape.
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
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  A service quota was exceeded.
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
 * @example Create a request-based SLO
 * ```javascript
 * // The following example creates an SLO that 99.9 percent of checkout API requests succeed over a rolling 30 days, and enters the WARNING state once 75 percent of the error budget is consumed. The good and total queries count events over the range the service substitutes for $__interval. The client token makes a retry return this SLO instead of creating a second one. A new SLO has not been evaluated yet, so the response has no state. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   clientToken: "3f1c9a2e-7b4d-4e8a-9c6f-1d2e3f4a5b6c",
 *   description: "99.9 percent of checkout API requests succeed over a rolling 30 days.",
 *   name: "checkout-api-availability",
 *   objective: {
 *     target: 99.9,
 *     timeWindow: {
 *       rolling: {
 *         days: 30
 *       }
 *     },
 *     warningBudgetConsumedRatio: 0.75
 *   },
 *   serviceAttributes: {
 *     cloudAccountId: "123456789012",
 *     cloudProvider: "aws",
 *     cloudRegion: "us-east-1",
 *     deploymentEnvironmentName: "prod",
 *     serviceName: "checkout-api",
 *     serviceNamespace: "retail"
 *   },
 *   sli: {
 *     events: {
 *       good: {
 *         expression: `sum(increase({"http.server.request.duration_count", "service.name"="checkout-api", "http.response.status_code"!~"5.."}[$__interval]))`,
 *         language: "PROMQL"
 *       },
 *       total: {
 *         expression: `sum(increase({"http.server.request.duration_count", "service.name"="checkout-api"}[$__interval]))`,
 *         language: "PROMQL"
 *       }
 *     }
 *   },
 *   spaceId: "a1b2c3d4-5e6f-4a3b-8c9d-0e1f2a3b4c5d",
 *   tags: {
 *     team: "payments"
 *   }
 * };
 * const command = new CreateOmniSloCommand(input);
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
 *     updatedAt: "2026-11-02T09:15:42Z"
 *   }
 * }
 * *\/
 * ```
 *
 * @example Create a time-slice SLO over a calendar week
 * ```javascript
 * // The following example creates an SLO that judges each 1-minute period good when its p99 latency is at most 300 milliseconds, with a target of 99.9 percent of periods in each calendar week, starting on Monday in the America/New_York time zone. The error budget is counted in periods and restarts at each week boundary. No warning ratio is set, so the SLO is never in the WARNING state. A new SLO has not been evaluated yet, so the response has no state. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   name: "checkout-api-latency-p99",
 *   objective: {
 *     target: 99.9,
 *     timeWindow: {
 *       calendar: {
 *         timeZone: "America/New_York",
 *         unit: "WEEK",
 *         weekStartDay: "MONDAY"
 *       }
 *     }
 *   },
 *   serviceAttributes: {
 *     deploymentEnvironmentName: "prod",
 *     serviceName: "checkout-api"
 *   },
 *   sli: {
 *     periods: {
 *       good: {
 *         comparator: "LTE",
 *         threshold: 0.3
 *       },
 *       periodMinutes: 1,
 *       query: {
 *         expression: `histogram_quantile(0.99, sum by (le) (rate({"http.server.request.duration_bucket", "service.name"="checkout-api"}[$__interval])))`,
 *         language: "PROMQL"
 *       }
 *     }
 *   },
 *   spaceId: "a1b2c3d4-5e6f-4a3b-8c9d-0e1f2a3b4c5d"
 * };
 * const command = new CreateOmniSloCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   slo: {
 *     accountId: "123456789012",
 *     name: "checkout-api-latency-p99",
 *     objective: {
 *       target: 99.9,
 *       timeWindow: {
 *         calendar: {
 *           timeZone: "America/New_York",
 *           unit: "WEEK",
 *           weekStartDay: "MONDAY"
 *         }
 *       }
 *     },
 *     revision: 1,
 *     serviceAttributes: {
 *       deploymentEnvironmentName: "prod",
 *       serviceName: "checkout-api"
 *     },
 *     sli: {
 *       periods: {
 *         good: {
 *           comparator: "LTE",
 *           threshold: 0.3
 *         },
 *         periodMinutes: 1,
 *         query: {
 *           expression: `histogram_quantile(0.99, sum by (le) (rate({"http.server.request.duration_bucket", "service.name"="checkout-api"}[$__interval])))`,
 *           language: "PROMQL"
 *         }
 *       }
 *     },
 *     sloArn: "arn:aws:cloudwatch:us-east-1:123456789012:omni-slo/7a6b5c4d3e2f41a0b9c8d7e6f5a4b3c2",
 *     sloId: "7a6b5c4d3e2f41a0b9c8d7e6f5a4b3c2",
 *     spaceId: "a1b2c3d4-5e6f-4a3b-8c9d-0e1f2a3b4c5d",
 *     updatedAt: "2026-11-02T09:20:05Z"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateOmniSloCommand extends command<CreateOmniSloCommandInput, CreateOmniSloCommandOutput>(
  _ep0,
  _mw0,
  "CreateOmniSlo",
  CreateOmniSlo$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateOmniSloInput;
      output: CreateOmniSloOutput;
    };
    sdk: {
      input: CreateOmniSloCommandInput;
      output: CreateOmniSloCommandOutput;
    };
  };
}
