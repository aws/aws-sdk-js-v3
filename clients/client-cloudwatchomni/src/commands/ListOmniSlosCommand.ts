// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListOmniSlosInput, ListOmniSlosOutput } from "../models/models_0";
import { ListOmniSlos$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListOmniSlosCommand}.
 */
export interface ListOmniSlosCommandInput extends ListOmniSlosInput {}
/**
 * @public
 *
 * The output of {@link ListOmniSlosCommand}.
 */
export interface ListOmniSlosCommandOutput extends ListOmniSlosOutput, __MetadataBearer {}

/**
 * Lists the SLOs in a space, with their current state, optionally filtered and
 * sorted, with pagination.
 *
 * Each item reports the measurement taken when its state last changed.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchOmniClient, ListOmniSlosCommand } from "@aws-sdk/client-cloudwatchomni"; // ES Modules import
 * // const { CloudWatchOmniClient, ListOmniSlosCommand } = require("@aws-sdk/client-cloudwatchomni"); // CommonJS import
 * // import type { CloudWatchOmniClientConfig } from "@aws-sdk/client-cloudwatchomni";
 * const config = {}; // type is CloudWatchOmniClientConfig
 * const client = new CloudWatchOmniClient(config);
 * const input = { // ListOmniSlosInput
 *   spaceId: "STRING_VALUE", // required
 *   filterCriteria: { // SloFilterCriteria
 *     namePrefix: "STRING_VALUE",
 *     names: [ // SloNameFilterList
 *       "STRING_VALUE",
 *     ],
 *     ids: [ // SloIdFilterList
 *       "STRING_VALUE",
 *     ],
 *     stateValue: [ // SloStateList
 *       "OK" || "WARNING" || "CRITICAL" || "NODATA",
 *     ],
 *   },
 *   sortBy: "NAME" || "STATE",
 *   sortOrder: "ASC" || "DESC",
 *   nextToken: "STRING_VALUE",
 *   maxResults: Number("int"),
 * };
 * const command = new ListOmniSlosCommand(input);
 * const response = await client.send(command);
 * // { // ListOmniSlosOutput
 * //   items: [ // OmniSloSummaryList // required
 * //     { // OmniSloSummary
 * //       name: "STRING_VALUE", // required
 * //       sloId: "STRING_VALUE", // required
 * //       spaceId: "STRING_VALUE", // required
 * //       serviceAttributes: { // SloServiceAttributes
 * //         serviceName: "STRING_VALUE", // required
 * //         serviceNamespace: "STRING_VALUE",
 * //         cloudProvider: "STRING_VALUE",
 * //         cloudAccountId: "STRING_VALUE",
 * //         cloudRegion: "STRING_VALUE",
 * //         deploymentEnvironmentName: "STRING_VALUE",
 * //       },
 * //       objective: { // SloObjective
 * //         target: Number("double"), // required
 * //         warningBudgetConsumedRatio: Number("double"),
 * //         timeWindow: { // SloTimeWindow Union: only one key present
 * //           rolling: { // SloRollingWindow
 * //             days: Number("int"), // required
 * //           },
 * //           calendar: { // SloCalendarWindow
 * //             unit: "WEEK" || "MONTH", // required
 * //             weekStartDay: "MONDAY" || "TUESDAY" || "WEDNESDAY" || "THURSDAY" || "FRIDAY" || "SATURDAY" || "SUNDAY",
 * //             timeZone: "STRING_VALUE",
 * //           },
 * //         },
 * //       },
 * //       state: { // SloStateInfo
 * //         value: "OK" || "WARNING" || "CRITICAL" || "NODATA", // required
 * //         noDataReason: "STRING_VALUE",
 * //         transitionedAt: new Date("TIMESTAMP"),
 * //         stateTransitionMeasurement: { // SloStateTransitionMeasurement
 * //           attainment: Number("double"),
 * //           errorBudgetConsumedRatio: Number("double"),
 * //           errorBudget: { // SloErrorBudget
 * //             unit: "EVENTS" || "PERIODS", // required
 * //             total: Number("double"),
 * //             consumed: Number("double"),
 * //           },
 * //         },
 * //       },
 * //       updatedAt: new Date("TIMESTAMP"), // required
 * //       sloArn: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListOmniSlosCommandInput - {@link ListOmniSlosCommandInput}
 * @returns {@link ListOmniSlosCommandOutput}
 * @see {@link ListOmniSlosCommandInput} for command's `input` shape.
 * @see {@link ListOmniSlosCommandOutput} for command's `response` shape.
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
 * @example List the SLOs that need attention
 * ```javascript
 * // The following example lists the SLOs in a space whose state is WARNING or CRITICAL, sorted by state with CRITICAL first, two to a page. The response holds a nextToken, so more SLOs match. Each item reports the measurement taken when its state last changed. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   filterCriteria: {
 *     stateValue: [
 *       "WARNING",
 *       "CRITICAL"
 *     ]
 *   },
 *   maxResults: 2,
 *   sortBy: "STATE",
 *   sortOrder: "DESC",
 *   spaceId: "a1b2c3d4-5e6f-4a3b-8c9d-0e1f2a3b4c5d"
 * };
 * const command = new ListOmniSlosCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       name: "checkout-api-latency-p99",
 *       objective: {
 *         target: 99.9,
 *         timeWindow: {
 *           calendar: {
 *             timeZone: "America/New_York",
 *             unit: "WEEK",
 *             weekStartDay: "MONDAY"
 *           }
 *         }
 *       },
 *       serviceAttributes: {
 *         deploymentEnvironmentName: "prod",
 *         serviceName: "checkout-api"
 *       },
 *       sloArn: "arn:aws:cloudwatch:us-east-1:123456789012:omni-slo/7a6b5c4d3e2f41a0b9c8d7e6f5a4b3c2",
 *       sloId: "7a6b5c4d3e2f41a0b9c8d7e6f5a4b3c2",
 *       spaceId: "a1b2c3d4-5e6f-4a3b-8c9d-0e1f2a3b4c5d",
 *       state: {
 *         stateTransitionMeasurement: {
 *           attainment: 99.89,
 *           errorBudget: {
 *             consumed: 11.0,
 *             total: 10.001,
 *             unit: "PERIODS"
 *           },
 *           errorBudgetConsumedRatio: 1.1
 *         },
 *         transitionedAt: "2026-11-16T03:41:00Z",
 *         value: "CRITICAL"
 *       },
 *       updatedAt: "2026-11-02T09:20:05Z"
 *     },
 *     {
 *       name: "checkout-api-availability",
 *       objective: {
 *         target: 99.9,
 *         timeWindow: {
 *           rolling: {
 *             days: 30
 *           }
 *         },
 *         warningBudgetConsumedRatio: 0.75
 *       },
 *       serviceAttributes: {
 *         cloudAccountId: "123456789012",
 *         cloudProvider: "aws",
 *         cloudRegion: "us-east-1",
 *         deploymentEnvironmentName: "prod",
 *         serviceName: "checkout-api",
 *         serviceNamespace: "retail"
 *       },
 *       sloArn: "arn:aws:cloudwatch:us-east-1:123456789012:omni-slo/9f8e7d6c5b4a49382716051a2b3c4d5e",
 *       sloId: "9f8e7d6c5b4a49382716051a2b3c4d5e",
 *       spaceId: "a1b2c3d4-5e6f-4a3b-8c9d-0e1f2a3b4c5d",
 *       state: {
 *         stateTransitionMeasurement: {
 *           attainment: 99.925,
 *           errorBudget: {
 *             consumed: 931.0,
 *             total: 1240.0,
 *             unit: "EVENTS"
 *           },
 *           errorBudgetConsumedRatio: 0.751
 *         },
 *         transitionedAt: "2026-11-15T21:04:00Z",
 *         value: "WARNING"
 *       },
 *       updatedAt: "2026-11-02T09:15:42Z"
 *     }
 *   ],
 *   nextToken: "eyJwYWdlIjoyLCJzb3J0IjoiU1RBVEUifQ=="
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListOmniSlosCommand extends command<ListOmniSlosCommandInput, ListOmniSlosCommandOutput>(
  _ep0,
  _mw0,
  "ListOmniSlos",
  ListOmniSlos$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListOmniSlosInput;
      output: ListOmniSlosOutput;
    };
    sdk: {
      input: ListOmniSlosCommandInput;
      output: ListOmniSlosCommandOutput;
    };
  };
}
