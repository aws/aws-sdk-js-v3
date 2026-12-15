// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { BatchGetOmniSloReportInput, BatchGetOmniSloReportOutput } from "../models/models_0";
import { BatchGetOmniSloReport$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link BatchGetOmniSloReportCommand}.
 */
export interface BatchGetOmniSloReportCommandInput extends BatchGetOmniSloReportInput {}
/**
 * @public
 *
 * The output of {@link BatchGetOmniSloReportCommand}.
 */
export interface BatchGetOmniSloReportCommandOutput extends BatchGetOmniSloReportOutput, __MetadataBearer {}

/**
 * Returns the current measurements of up to 50 SLOs in one space: state,
 * attainment, error budget consumed, burn rate over one recent window, and the
 * estimated time the budget runs out.
 *
 * GetOmniSlo and ListOmniSlos report the measurement taken when the state last
 * changed; this operation reports it as of now. Each requested SLO appears exactly
 * once, in reports or in errors. An SLO that does not exist in the space is a
 * NOT_FOUND entry in errors, not a failure of the call.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchOmniClient, BatchGetOmniSloReportCommand } from "@aws-sdk/client-cloudwatchomni"; // ES Modules import
 * // const { CloudWatchOmniClient, BatchGetOmniSloReportCommand } = require("@aws-sdk/client-cloudwatchomni"); // CommonJS import
 * // import type { CloudWatchOmniClientConfig } from "@aws-sdk/client-cloudwatchomni";
 * const config = {}; // type is CloudWatchOmniClientConfig
 * const client = new CloudWatchOmniClient(config);
 * const input = { // BatchGetOmniSloReportInput
 *   spaceId: "STRING_VALUE", // required
 *   sloIds: [ // SloReportIdList // required
 *     "STRING_VALUE",
 *   ],
 *   burnRate: { // SloReportBurnRateInput
 *     windowMinutes: Number("int"),
 *   },
 * };
 * const command = new BatchGetOmniSloReportCommand(input);
 * const response = await client.send(command);
 * // { // BatchGetOmniSloReportOutput
 * //   reports: [ // SloReportList // required
 * //     { // SloReport
 * //       sloId: "STRING_VALUE", // required
 * //       state: { // SloReportState
 * //         value: "OK" || "WARNING" || "CRITICAL" || "NODATA", // required
 * //         noDataReason: "STRING_VALUE",
 * //         transitionedAt: new Date("TIMESTAMP"),
 * //       },
 * //       measuredAt: new Date("TIMESTAMP"), // required
 * //       attainment: Number("double"),
 * //       errorBudgetConsumedRatio: Number("double"),
 * //       burnRate: { // SloReportBurnRate
 * //         windowMinutes: Number("int"), // required
 * //         value: Number("double"),
 * //         estimatedExhaustionTime: new Date("TIMESTAMP"),
 * //       },
 * //     },
 * //   ],
 * //   errors: [ // SloReportErrorList // required
 * //     { // SloReportError
 * //       sloId: "STRING_VALUE", // required
 * //       errorCode: "NOT_FOUND", // required
 * //       message: "STRING_VALUE", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param BatchGetOmniSloReportCommandInput - {@link BatchGetOmniSloReportCommandInput}
 * @returns {@link BatchGetOmniSloReportCommandOutput}
 * @see {@link BatchGetOmniSloReportCommandInput} for command's `input` shape.
 * @see {@link BatchGetOmniSloReportCommandOutput} for command's `response` shape.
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
 * @example Report on several SLOs
 * ```javascript
 * // The following example reports on three SLOs with a 60-minute burn-rate window. Every report carries the same measuredAt. The first SLO is spending its error budget 2.4 times faster than the pace that would use it up over its 30-day window, and estimatedExhaustionTime is when the remaining budget runs out at that rate. The second is in the NODATA state, so its report has the state and measuredAt but no figures. The third does not exist in the space, so it appears in errors instead of failing the request. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   burnRate: {
 *     windowMinutes: 60
 *   },
 *   sloIds: [
 *     "9f8e7d6c5b4a49382716051a2b3c4d5e",
 *     "5e4d3c2b1a0f49e8d7c6b5a4f3e2d1c0",
 *     "0123456789abcdef0123456789abcdef"
 *   ],
 *   spaceId: "a1b2c3d4-5e6f-4a3b-8c9d-0e1f2a3b4c5d"
 * };
 * const command = new BatchGetOmniSloReportCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   errors: [
 *     {
 *       errorCode: "NOT_FOUND",
 *       message: "The SLO does not exist in this space.",
 *       sloId: "0123456789abcdef0123456789abcdef"
 *     }
 *   ],
 *   reports: [
 *     {
 *       attainment: 99.922,
 *       burnRate: {
 *         estimatedExhaustionTime: "2026-11-19T04:00:00Z",
 *         value: 2.4,
 *         windowMinutes: 60
 *       },
 *       errorBudgetConsumedRatio: 0.78,
 *       measuredAt: "2026-11-16T10:00:00Z",
 *       sloId: "9f8e7d6c5b4a49382716051a2b3c4d5e",
 *       state: {
 *         transitionedAt: "2026-11-15T21:04:00Z",
 *         value: "WARNING"
 *       }
 *     },
 *     {
 *       measuredAt: "2026-11-16T10:00:00Z",
 *       sloId: "5e4d3c2b1a0f49e8d7c6b5a4f3e2d1c0",
 *       state: {
 *         noDataReason: "NO_SLI_DATA",
 *         transitionedAt: "2026-11-16T00:12:00Z",
 *         value: "NODATA"
 *       }
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class BatchGetOmniSloReportCommand extends command<BatchGetOmniSloReportCommandInput, BatchGetOmniSloReportCommandOutput>(
  _ep0,
  _mw0,
  "BatchGetOmniSloReport",
  BatchGetOmniSloReport$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: BatchGetOmniSloReportInput;
      output: BatchGetOmniSloReportOutput;
    };
    sdk: {
      input: BatchGetOmniSloReportCommandInput;
      output: BatchGetOmniSloReportCommandOutput;
    };
  };
}
