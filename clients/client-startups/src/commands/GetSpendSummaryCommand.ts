// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetSpendSummaryOutput } from "../models/models_0";
import { GetSpendSummary$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetSpendSummaryCommand}.
 */
export interface GetSpendSummaryCommandInput {}
/**
 * @public
 *
 * The output of {@link GetSpendSummaryCommand}.
 */
export interface GetSpendSummaryCommandOutput extends GetSpendSummaryOutput, __MetadataBearer {}

/**
 * A startup-centric summary of the key spend metrics for your account
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { StartupsClient, GetSpendSummaryCommand } from "@aws-sdk/client-startups"; // ES Modules import
 * // const { StartupsClient, GetSpendSummaryCommand } = require("@aws-sdk/client-startups"); // CommonJS import
 * // import type { StartupsClientConfig } from "@aws-sdk/client-startups";
 * const config = {}; // type is StartupsClientConfig
 * const client = new StartupsClient(config);
 * const input = {};
 * const command = new GetSpendSummaryCommand(input);
 * const response = await client.send(command);
 * // { // GetSpendSummaryOutput
 * //   currencyUnit: "USD", // required
 * //   asOfDate: "STRING_VALUE", // required
 * //   credits: { // SpendSummaryCredits Union: only one key present
 * //     result: { // SpendSummaryCreditsResult
 * //       balance: "STRING_VALUE", // required
 * //       estimatedExhaustionDate: "STRING_VALUE",
 * //     },
 * //     error: { // SpendSummaryError
 * //       code: "ACCESS_DENIED" || "DATA_UNAVAILABLE" || "INTERNAL_ERROR" || "THROTTLED", // required
 * //       message: "STRING_VALUE", // required
 * //     },
 * //   },
 * //   cost: { // SpendSummaryCost Union: only one key present
 * //     result: { // SpendSummaryCostResult
 * //       lastMonth: "STRING_VALUE", // required
 * //       lastThirtyDayAverage: "STRING_VALUE", // required
 * //       lastThirtyDayServiceBreakdown: { // SpendSummaryCostBreakdownServices // required
 * //         "<keys>": "STRING_VALUE",
 * //       },
 * //       monthToDate: "STRING_VALUE", // required
 * //       weeklyBreakdown: [ // SpendSummaryCostBreakdown // required
 * //         { // SpendSummaryCostBreakdownEntry
 * //           start: "STRING_VALUE", // required
 * //           end: "STRING_VALUE", // required
 * //           services: { // required
 * //             "<keys>": "STRING_VALUE",
 * //           },
 * //         },
 * //       ],
 * //     },
 * //     error: {
 * //       code: "ACCESS_DENIED" || "DATA_UNAVAILABLE" || "INTERNAL_ERROR" || "THROTTLED", // required
 * //       message: "STRING_VALUE", // required
 * //     },
 * //   },
 * //   forecast: { // SpendSummaryForecast Union: only one key present
 * //     result: { // SpendSummaryForecastResult
 * //       currentMonth: "STRING_VALUE", // required
 * //       nextMonth: "STRING_VALUE", // required
 * //     },
 * //     error: {
 * //       code: "ACCESS_DENIED" || "DATA_UNAVAILABLE" || "INTERNAL_ERROR" || "THROTTLED", // required
 * //       message: "STRING_VALUE", // required
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param GetSpendSummaryCommandInput - {@link GetSpendSummaryCommandInput}
 * @returns {@link GetSpendSummaryCommandOutput}
 * @see {@link GetSpendSummaryCommandInput} for command's `input` shape.
 * @see {@link GetSpendSummaryCommandOutput} for command's `response` shape.
 * @see {@link StartupsClientResolvedConfig | config} for StartupsClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The calling identity has insufficient permission to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An internal service error occurred.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was throttled and should be retried.
 *
 * @throws {@link StartupsServiceException}
 * <p>Base exception class for all service exceptions from Startups service.</p>
 *
 *
 * @example Successful usage and output
 * ```javascript
 * //
 * const input = { /* empty *\/ };
 * const command = new GetSpendSummaryCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   asOfDate: "2026-01-15",
 *   cost: {
 *     result: {
 *       lastMonth: "100.00",
 *       lastThirtyDayAverage: "3.22580645",
 *       lastThirtyDayServiceBreakdown: {
 *         Amazon Elastic Compute Cloud - Compute: "96.77419355"
 *       },
 *       monthToDate: "48.38709677",
 *       weeklyBreakdown: [
 *         {
 *           end: "2025-12-24",
 *           services: {
 *             Amazon Elastic Compute Cloud - Compute: "22.58064516",
 *             Others: "0"
 *           },
 *           start: "2025-12-18"
 *         },
 *         {
 *           end: "2025-12-31",
 *           services: {
 *             Amazon Elastic Compute Cloud - Compute: "22.58064516",
 *             Others: "0"
 *           },
 *           start: "2025-12-25"
 *         },
 *         {
 *           end: "2026-01-07",
 *           services: {
 *             Amazon Elastic Compute Cloud - Compute: "22.58064516",
 *             Others: "0"
 *           },
 *           start: "2026-01-01"
 *         },
 *         {
 *           end: "2026-01-14",
 *           services: {
 *             Amazon Elastic Compute Cloud - Compute: "22.58064516",
 *             Others: "0"
 *           },
 *           start: "2026-01-08"
 *         }
 *       ]
 *     }
 *   },
 *   credits: {
 *     result: {
 *       balance: "5000"
 *     }
 *   },
 *   currencyUnit: "USD",
 *   forecast: {
 *     result: {
 *       currentMonth: "100.00",
 *       nextMonth: "90.32258065"
 *     }
 *   }
 * }
 * *\/
 * ```
 *
 * @example Partial failure
 * ```javascript
 * // Each section is resolved independently, so a failure in one section is reported in place of its result while the others still succeed
 * const input = { /* empty *\/ };
 * const command = new GetSpendSummaryCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   asOfDate: "2026-01-15",
 *   cost: {
 *     error: {
 *       code: "ACCESS_DENIED",
 *       message: "User: arn:aws:sts::123456789012:assumed-role/ExampleRole/ExampleSession is not authorized to perform: ce:GetCostAndUsage on resource: arn:aws:ce:us-east-1:123456789012:/GetCostAndUsage (Service: CostExplorer, Status Code: 400, Request ID: 11111111-2222-3333-4444-555555555555)"
 *     }
 *   },
 *   credits: {
 *     result: {
 *       balance: "5000"
 *     }
 *   },
 *   currencyUnit: "USD",
 *   forecast: {
 *     error: {
 *       code: "DATA_UNAVAILABLE",
 *       message: "Insufficient amount of historical data to generate forecast. (Service: CostExplorer, Status Code: 400, Request ID: 66666666-7777-8888-9999-000000000000)"
 *     }
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetSpendSummaryCommand extends command<GetSpendSummaryCommandInput, GetSpendSummaryCommandOutput>(
  _ep0,
  _mw0,
  "GetSpendSummary",
  GetSpendSummary$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: {};
      output: GetSpendSummaryOutput;
    };
    sdk: {
      input: GetSpendSummaryCommandInput;
      output: GetSpendSummaryCommandOutput;
    };
  };
}
