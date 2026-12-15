// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DescribeBudgetSpendForPrincipalRequest,
  DescribeBudgetSpendForPrincipalResponse,
} from "../models/models_0";
import { DescribeBudgetSpendForPrincipal$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeBudgetSpendForPrincipalCommand}.
 */
export interface DescribeBudgetSpendForPrincipalCommandInput extends DescribeBudgetSpendForPrincipalRequest {}
/**
 * @public
 *
 * The output of {@link DescribeBudgetSpendForPrincipalCommand}.
 */
export interface DescribeBudgetSpendForPrincipalCommandOutput extends DescribeBudgetSpendForPrincipalResponse, __MetadataBearer {}

/**
 * <p>Describes one principal's spend in each user-based budget in the account, for each
 *          budget's current period. A user-based budget uses the <code>PublicOnDemandCost</code> or
 *             <code>EstimatedContractedCost</code> metric.</p>
 *          <p>Results are paginated. Use the <code>NextToken</code> parameter to retrieve additional
 *          results.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BudgetsClient, DescribeBudgetSpendForPrincipalCommand } from "@aws-sdk/client-budgets"; // ES Modules import
 * // const { BudgetsClient, DescribeBudgetSpendForPrincipalCommand } = require("@aws-sdk/client-budgets"); // CommonJS import
 * // import type { BudgetsClientConfig } from "@aws-sdk/client-budgets";
 * const config = {}; // type is BudgetsClientConfig
 * const client = new BudgetsClient(config);
 * const input = { // DescribeBudgetSpendForPrincipalRequest
 *   AccountId: "STRING_VALUE", // required
 *   Principal: { // SpendPrincipal
 *     Type: "IDENTITY_CENTER_USER" || "IAM_PRINCIPAL", // required
 *     Id: "STRING_VALUE", // required
 *   },
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new DescribeBudgetSpendForPrincipalCommand(input);
 * const response = await client.send(command);
 * // { // DescribeBudgetSpendForPrincipalResponse
 * //   SpendByBudget: [ // PerBudgetSpendItemList // required
 * //     { // PerBudgetSpendItem
 * //       BudgetName: "STRING_VALUE",
 * //       BudgetLimit: { // Spend
 * //         Amount: "STRING_VALUE", // required
 * //         Unit: "STRING_VALUE", // required
 * //       },
 * //       TimePeriod: { // TimePeriod
 * //         Start: new Date("TIMESTAMP"),
 * //         End: new Date("TIMESTAMP"),
 * //       },
 * //       Spend: {
 * //         Amount: "STRING_VALUE", // required
 * //         Unit: "STRING_VALUE", // required
 * //       },
 * //       LimitStatus: "WITHIN_LIMIT" || "LIMIT_REACHED",
 * //       LastUsageTime: new Date("TIMESTAMP"),
 * //       BudgetLimitDimensions: [ // BudgetLimitDimensions
 * //         { // BudgetLimitDimension
 * //           Type: "DIMENSION", // required
 * //           Key: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //       LastUpdatedTime: new Date("TIMESTAMP"),
 * //       Keys: [ // SpendGroupKeys
 * //         "STRING_VALUE",
 * //       ],
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DescribeBudgetSpendForPrincipalCommandInput - {@link DescribeBudgetSpendForPrincipalCommandInput}
 * @returns {@link DescribeBudgetSpendForPrincipalCommandOutput}
 * @see {@link DescribeBudgetSpendForPrincipalCommandInput} for command's `input` shape.
 * @see {@link DescribeBudgetSpendForPrincipalCommandOutput} for command's `response` shape.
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
export class DescribeBudgetSpendForPrincipalCommand extends command<DescribeBudgetSpendForPrincipalCommandInput, DescribeBudgetSpendForPrincipalCommandOutput>(
  _ep0,
  _mw0,
  "DescribeBudgetSpendForPrincipal",
  DescribeBudgetSpendForPrincipal$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeBudgetSpendForPrincipalRequest;
      output: DescribeBudgetSpendForPrincipalResponse;
    };
    sdk: {
      input: DescribeBudgetSpendForPrincipalCommandInput;
      output: DescribeBudgetSpendForPrincipalCommandOutput;
    };
  };
}
