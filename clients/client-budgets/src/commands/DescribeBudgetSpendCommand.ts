// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DescribeBudgetSpendRequest, DescribeBudgetSpendResponse } from "../models/models_0";
import { DescribeBudgetSpend$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeBudgetSpendCommand}.
 */
export interface DescribeBudgetSpendCommandInput extends DescribeBudgetSpendRequest {}
/**
 * @public
 *
 * The output of {@link DescribeBudgetSpendCommand}.
 */
export interface DescribeBudgetSpendCommandOutput extends DescribeBudgetSpendResponse, __MetadataBearer {}

/**
 * <p>Describes the spend of a budget for the budget's current period. Use this operation
 *          with a budget that uses the <code>PublicOnDemandCost</code> or
 *             <code>EstimatedContractedCost</code> metric.</p>
 *          <p>By default, the response has one row for each budget limit. If the budget has
 *             <code>BudgetLimitDimensions</code>, set <code>GroupBy</code> to the budget's
 *             <code>SpendAttributions</code> key to get one row for each principal instead. Use
 *             <code>FilterExpression</code> to return only some principals. Rows are sorted by
 *          spend, from highest to lowest.</p>
 *          <p>Results are paginated. Use the <code>NextToken</code> parameter to retrieve additional
 *          results.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BudgetsClient, DescribeBudgetSpendCommand } from "@aws-sdk/client-budgets"; // ES Modules import
 * // const { BudgetsClient, DescribeBudgetSpendCommand } = require("@aws-sdk/client-budgets"); // CommonJS import
 * // import type { BudgetsClientConfig } from "@aws-sdk/client-budgets";
 * const config = {}; // type is BudgetsClientConfig
 * const client = new BudgetsClient(config);
 * const input = { // DescribeBudgetSpendRequest
 *   AccountId: "STRING_VALUE", // required
 *   BudgetName: "STRING_VALUE", // required
 *   GroupBy: [ // GroupDefinitions
 *     { // GroupDefinition
 *       Type: "DIMENSION", // required
 *       Key: "STRING_VALUE", // required
 *     },
 *   ],
 *   FilterExpression: { // Expression
 *     Or: [ // Expressions
 *       {
 *         Or: [
 *           "<Expression>",
 *         ],
 *         And: [
 *           "<Expression>",
 *         ],
 *         Not: "<Expression>",
 *         Dimensions: { // ExpressionDimensionValues
 *           Key: "AZ" || "INSTANCE_TYPE" || "LINKED_ACCOUNT" || "LINKED_ACCOUNT_NAME" || "OPERATION" || "PURCHASE_TYPE" || "REGION" || "IDENTITY_CENTER_USER" || "IDENTITY_CENTER_GROUP" || "IAM_PRINCIPAL" || "SERVICE" || "SERVICE_CODE" || "USAGE_TYPE" || "USAGE_TYPE_GROUP" || "RECORD_TYPE" || "OPERATING_SYSTEM" || "TENANCY" || "SCOPE" || "PLATFORM" || "SUBSCRIPTION_ID" || "LEGAL_ENTITY_NAME" || "INVOICING_ENTITY" || "DEPLOYMENT_OPTION" || "DATABASE_ENGINE" || "CACHE_ENGINE" || "INSTANCE_TYPE_FAMILY" || "BILLING_ENTITY" || "RESERVATION_ID" || "RESOURCE_ID" || "RIGHTSIZING_TYPE" || "SAVINGS_PLANS_TYPE" || "SAVINGS_PLAN_ARN" || "PAYMENT_OPTION" || "RESERVATION_MODIFIED" || "TAG_KEY" || "COST_CATEGORY_NAME", // required
 *           Values: [ // Values // required
 *             "STRING_VALUE",
 *           ],
 *           MatchOptions: [ // MatchOptions
 *             "EQUALS" || "ABSENT" || "STARTS_WITH" || "ENDS_WITH" || "CONTAINS" || "GREATER_THAN_OR_EQUAL" || "CASE_SENSITIVE" || "CASE_INSENSITIVE",
 *           ],
 *         },
 *         IdentityCenterAttributes: { // IdentityCenterAttributeValues
 *           Key: "organization" || "division" || "department" || "costCenter", // required
 *           Values: [ // IdentityCenterAttributeValueList
 *             "STRING_VALUE",
 *           ],
 *           MatchOptions: [
 *             "EQUALS" || "ABSENT" || "STARTS_WITH" || "ENDS_WITH" || "CONTAINS" || "GREATER_THAN_OR_EQUAL" || "CASE_SENSITIVE" || "CASE_INSENSITIVE",
 *           ],
 *         },
 *         Tags: { // TagValues
 *           Key: "STRING_VALUE",
 *           Values: [
 *             "STRING_VALUE",
 *           ],
 *           MatchOptions: [
 *             "EQUALS" || "ABSENT" || "STARTS_WITH" || "ENDS_WITH" || "CONTAINS" || "GREATER_THAN_OR_EQUAL" || "CASE_SENSITIVE" || "CASE_INSENSITIVE",
 *           ],
 *         },
 *         CostCategories: { // CostCategoryValues
 *           Key: "STRING_VALUE",
 *           Values: [
 *             "STRING_VALUE",
 *           ],
 *           MatchOptions: [
 *             "EQUALS" || "ABSENT" || "STARTS_WITH" || "ENDS_WITH" || "CONTAINS" || "GREATER_THAN_OR_EQUAL" || "CASE_SENSITIVE" || "CASE_INSENSITIVE",
 *           ],
 *         },
 *         ProductAttributes: { // ProductAttributeValues
 *           Key: "STRING_VALUE", // required
 *           Values: [
 *             "STRING_VALUE",
 *           ],
 *           MatchOptions: [
 *             "EQUALS" || "ABSENT" || "STARTS_WITH" || "ENDS_WITH" || "CONTAINS" || "GREATER_THAN_OR_EQUAL" || "CASE_SENSITIVE" || "CASE_INSENSITIVE",
 *           ],
 *         },
 *       },
 *     ],
 *     And: [
 *       "<Expression>",
 *     ],
 *     Not: "<Expression>",
 *     Dimensions: {
 *       Key: "AZ" || "INSTANCE_TYPE" || "LINKED_ACCOUNT" || "LINKED_ACCOUNT_NAME" || "OPERATION" || "PURCHASE_TYPE" || "REGION" || "IDENTITY_CENTER_USER" || "IDENTITY_CENTER_GROUP" || "IAM_PRINCIPAL" || "SERVICE" || "SERVICE_CODE" || "USAGE_TYPE" || "USAGE_TYPE_GROUP" || "RECORD_TYPE" || "OPERATING_SYSTEM" || "TENANCY" || "SCOPE" || "PLATFORM" || "SUBSCRIPTION_ID" || "LEGAL_ENTITY_NAME" || "INVOICING_ENTITY" || "DEPLOYMENT_OPTION" || "DATABASE_ENGINE" || "CACHE_ENGINE" || "INSTANCE_TYPE_FAMILY" || "BILLING_ENTITY" || "RESERVATION_ID" || "RESOURCE_ID" || "RIGHTSIZING_TYPE" || "SAVINGS_PLANS_TYPE" || "SAVINGS_PLAN_ARN" || "PAYMENT_OPTION" || "RESERVATION_MODIFIED" || "TAG_KEY" || "COST_CATEGORY_NAME", // required
 *       Values: [ // required
 *         "STRING_VALUE",
 *       ],
 *       MatchOptions: "<MatchOptions>",
 *     },
 *     IdentityCenterAttributes: {
 *       Key: "organization" || "division" || "department" || "costCenter", // required
 *       Values: [
 *         "STRING_VALUE",
 *       ],
 *       MatchOptions: "<MatchOptions>",
 *     },
 *     Tags: {
 *       Key: "STRING_VALUE",
 *       Values: "<Values>",
 *       MatchOptions: "<MatchOptions>",
 *     },
 *     CostCategories: {
 *       Key: "STRING_VALUE",
 *       Values: "<Values>",
 *       MatchOptions: "<MatchOptions>",
 *     },
 *     ProductAttributes: {
 *       Key: "STRING_VALUE", // required
 *       Values: "<Values>",
 *       MatchOptions: "<MatchOptions>",
 *     },
 *   },
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new DescribeBudgetSpendCommand(input);
 * const response = await client.send(command);
 * // { // DescribeBudgetSpendResponse
 * //   BudgetLimit: { // Spend
 * //     Amount: "STRING_VALUE", // required
 * //     Unit: "STRING_VALUE", // required
 * //   },
 * //   BudgetLimitDimensions: [ // BudgetLimitDimensions
 * //     { // BudgetLimitDimension
 * //       Type: "DIMENSION", // required
 * //       Key: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   GroupDefinitions: [ // GroupDefinitions
 * //     { // GroupDefinition
 * //       Type: "DIMENSION", // required
 * //       Key: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   SpendByGroup: [ // SpendGroupList
 * //     { // SpendGroup
 * //       Keys: [ // SpendGroupKeys
 * //         "STRING_VALUE",
 * //       ],
 * //       Spend: {
 * //         Amount: "STRING_VALUE", // required
 * //         Unit: "STRING_VALUE", // required
 * //       },
 * //       LimitStatus: "WITHIN_LIMIT" || "LIMIT_REACHED",
 * //       LastUsageTime: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   TimePeriod: { // TimePeriod
 * //     Start: new Date("TIMESTAMP"),
 * //     End: new Date("TIMESTAMP"),
 * //   },
 * //   LastUpdatedTime: new Date("TIMESTAMP"),
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DescribeBudgetSpendCommandInput - {@link DescribeBudgetSpendCommandInput}
 * @returns {@link DescribeBudgetSpendCommandOutput}
 * @see {@link DescribeBudgetSpendCommandInput} for command's `input` shape.
 * @see {@link DescribeBudgetSpendCommandOutput} for command's `response` shape.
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
export class DescribeBudgetSpendCommand extends command<DescribeBudgetSpendCommandInput, DescribeBudgetSpendCommandOutput>(
  _ep0,
  _mw0,
  "DescribeBudgetSpend",
  DescribeBudgetSpend$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeBudgetSpendRequest;
      output: DescribeBudgetSpendResponse;
    };
    sdk: {
      input: DescribeBudgetSpendCommandInput;
      output: DescribeBudgetSpendCommandOutput;
    };
  };
}
