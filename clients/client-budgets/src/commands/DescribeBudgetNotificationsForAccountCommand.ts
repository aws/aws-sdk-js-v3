// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DescribeBudgetNotificationsForAccountRequest,
  DescribeBudgetNotificationsForAccountResponse,
} from "../models/models_0";
import { DescribeBudgetNotificationsForAccount$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeBudgetNotificationsForAccountCommand}.
 */
export interface DescribeBudgetNotificationsForAccountCommandInput extends DescribeBudgetNotificationsForAccountRequest {}
/**
 * @public
 *
 * The output of {@link DescribeBudgetNotificationsForAccountCommand}.
 */
export interface DescribeBudgetNotificationsForAccountCommandOutput extends DescribeBudgetNotificationsForAccountResponse, __MetadataBearer {}

/**
 * <p> Lists the budget names and notifications that are associated with an account. </p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BudgetsClient, DescribeBudgetNotificationsForAccountCommand } from "@aws-sdk/client-budgets"; // ES Modules import
 * // const { BudgetsClient, DescribeBudgetNotificationsForAccountCommand } = require("@aws-sdk/client-budgets"); // CommonJS import
 * // import type { BudgetsClientConfig } from "@aws-sdk/client-budgets";
 * const config = {}; // type is BudgetsClientConfig
 * const client = new BudgetsClient(config);
 * const input = { // DescribeBudgetNotificationsForAccountRequest
 *   AccountId: "STRING_VALUE", // required
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 *   Metrics: [ // MetricsFilter
 *     "BlendedCost" || "UnblendedCost" || "AmortizedCost" || "NetUnblendedCost" || "NetAmortizedCost" || "UsageQuantity" || "NormalizedUsageAmount" || "Hours" || "PublicOnDemandCost" || "EstimatedContractedCost",
 *   ],
 * };
 * const command = new DescribeBudgetNotificationsForAccountCommand(input);
 * const response = await client.send(command);
 * // { // DescribeBudgetNotificationsForAccountResponse
 * //   BudgetNotificationsForAccount: [ // BudgetNotificationsForAccountList
 * //     { // BudgetNotificationsForAccount
 * //       Notifications: [ // Notifications
 * //         { // Notification
 * //           NotificationType: "ACTUAL" || "FORECASTED", // required
 * //           ComparisonOperator: "GREATER_THAN" || "LESS_THAN" || "EQUAL_TO", // required
 * //           Threshold: Number("double"), // required
 * //           ThresholdType: "PERCENTAGE" || "ABSOLUTE_VALUE",
 * //           NotificationState: "OK" || "ALARM",
 * //           InAlarmCount: Number("int"),
 * //         },
 * //       ],
 * //       BudgetName: "STRING_VALUE",
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DescribeBudgetNotificationsForAccountCommandInput - {@link DescribeBudgetNotificationsForAccountCommandInput}
 * @returns {@link DescribeBudgetNotificationsForAccountCommandOutput}
 * @see {@link DescribeBudgetNotificationsForAccountCommandInput} for command's `input` shape.
 * @see {@link DescribeBudgetNotificationsForAccountCommandOutput} for command's `response` shape.
 * @see {@link BudgetsClientResolvedConfig | config} for BudgetsClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You are not authorized to use this operation with the given parameters.</p>
 *
 * @throws {@link ExpiredNextTokenException} (client fault)
 *  <p>The pagination token expired.</p>
 *
 * @throws {@link InternalErrorException} (server fault)
 *  <p>An error on the server occurred during the processing of your request. Try again later.</p>
 *
 * @throws {@link InvalidNextTokenException} (client fault)
 *  <p>The pagination token is invalid.</p>
 *
 * @throws {@link InvalidParameterException} (client fault)
 *  <p>An error on the client occurred. Typically, the cause is an invalid input value.</p>
 *
 * @throws {@link NotFoundException} (client fault)
 *  <p>We can’t locate the resource that you specified.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The number of API requests has exceeded the maximum allowed API request throttling limit
 *       for the account.</p>
 *
 * @throws {@link BudgetsServiceException}
 * <p>Base exception class for all service exceptions from Budgets service.</p>
 *
 *
 * @public
 */
export class DescribeBudgetNotificationsForAccountCommand extends command<DescribeBudgetNotificationsForAccountCommandInput, DescribeBudgetNotificationsForAccountCommandOutput>(
  _ep0,
  _mw0,
  "DescribeBudgetNotificationsForAccount",
  DescribeBudgetNotificationsForAccount$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeBudgetNotificationsForAccountRequest;
      output: DescribeBudgetNotificationsForAccountResponse;
    };
    sdk: {
      input: DescribeBudgetNotificationsForAccountCommandInput;
      output: DescribeBudgetNotificationsForAccountCommandOutput;
    };
  };
}
