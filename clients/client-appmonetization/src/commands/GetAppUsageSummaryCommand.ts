// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetAppUsageSummaryRequest, GetAppUsageSummaryResponse } from "../models/models_0";
import { GetAppUsageSummary$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetAppUsageSummaryCommand}.
 */
export interface GetAppUsageSummaryCommandInput extends GetAppUsageSummaryRequest {}
/**
 * @public
 *
 * The output of {@link GetAppUsageSummaryCommand}.
 */
export interface GetAppUsageSummaryCommandOutput extends GetAppUsageSummaryResponse, __MetadataBearer {}

/**
 * Returns usage for an app, grouped by metric (the default), user, or time.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, GetAppUsageSummaryCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, GetAppUsageSummaryCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // GetAppUsageSummaryRequest
 *   appId: "STRING_VALUE", // required
 *   startedAt: new Date("TIMESTAMP"), // required
 *   endedAt: new Date("TIMESTAMP"), // required
 *   groupBy: "METRIC" || "USER" || "TIME",
 *   filterBy: { // UsageSummaryFilterBy
 *     "<keys>": [ // FilterValues
 *       "STRING_VALUE",
 *     ],
 *   },
 *   scope: "sandbox" || "live", // required
 * };
 * const command = new GetAppUsageSummaryCommand(input);
 * const response = await client.send(command);
 * // { // GetAppUsageSummaryResponse
 * //   appId: "STRING_VALUE", // required
 * //   groupBy: "METRIC" || "USER" || "TIME", // required
 * //   totalEvents: Number("long"), // required
 * //   groups: [ // UsageGroupList // required
 * //     { // UsageGroup
 * //       key: "STRING_VALUE", // required
 * //       metricName: "STRING_VALUE",
 * //       usage: Number("long"), // required
 * //     },
 * //   ],
 * //   startedAt: new Date("TIMESTAMP"), // required
 * //   endedAt: new Date("TIMESTAMP"), // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param GetAppUsageSummaryCommandInput - {@link GetAppUsageSummaryCommandInput}
 * @returns {@link GetAppUsageSummaryCommandOutput}
 * @see {@link GetAppUsageSummaryCommandInput} for command's `input` shape.
 * @see {@link GetAppUsageSummaryCommandOutput} for command's `response` shape.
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
export class GetAppUsageSummaryCommand extends command<GetAppUsageSummaryCommandInput, GetAppUsageSummaryCommandOutput>(
  _ep0,
  _mw0,
  "GetAppUsageSummary",
  GetAppUsageSummary$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetAppUsageSummaryRequest;
      output: GetAppUsageSummaryResponse;
    };
    sdk: {
      input: GetAppUsageSummaryCommandInput;
      output: GetAppUsageSummaryCommandOutput;
    };
  };
}
