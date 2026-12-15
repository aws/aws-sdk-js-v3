// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  BatchCreateBillScenarioUsageModificationRequest,
  BatchCreateBillScenarioUsageModificationResponse,
} from "../models/models_0";
import { BatchCreateBillScenarioUsageModification$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link BatchCreateBillScenarioUsageModificationCommand}.
 */
export interface BatchCreateBillScenarioUsageModificationCommandInput extends BatchCreateBillScenarioUsageModificationRequest {}
/**
 * @public
 *
 * The output of {@link BatchCreateBillScenarioUsageModificationCommand}.
 */
export interface BatchCreateBillScenarioUsageModificationCommandOutput extends BatchCreateBillScenarioUsageModificationResponse, __MetadataBearer {}

/**
 * Create Amazon Web Services service usage that you want to model in a Bill Scenario.
 *
 * > **Note:** The `BatchCreateBillScenarioUsageModification` operation doesn't have its own IAM permission. To authorize this operation
 * > for Amazon Web Services principals, include the permission `bcm-pricing-calculator:CreateBillScenarioUsageModification` in your
 * > policies.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BCMPricingCalculatorClient, BatchCreateBillScenarioUsageModificationCommand } from "@aws-sdk/client-bcm-pricing-calculator"; // ES Modules import
 * // const { BCMPricingCalculatorClient, BatchCreateBillScenarioUsageModificationCommand } = require("@aws-sdk/client-bcm-pricing-calculator"); // CommonJS import
 * // import type { BCMPricingCalculatorClientConfig } from "@aws-sdk/client-bcm-pricing-calculator";
 * const config = {}; // type is BCMPricingCalculatorClientConfig
 * const client = new BCMPricingCalculatorClient(config);
 * const input = { // BatchCreateBillScenarioUsageModificationRequest
 *   billScenarioId: "STRING_VALUE", // required
 *   usageModifications: [ // BatchCreateBillScenarioUsageModificationEntries // required
 *     { // BatchCreateBillScenarioUsageModificationEntry
 *       serviceCode: "STRING_VALUE", // required
 *       usageType: "STRING_VALUE", // required
 *       operation: "STRING_VALUE", // required
 *       availabilityZone: "STRING_VALUE",
 *       key: "STRING_VALUE", // required
 *       group: "STRING_VALUE",
 *       usageAccountId: "STRING_VALUE", // required
 *       amounts: [ // UsageAmounts
 *         { // UsageAmount
 *           startHour: new Date("TIMESTAMP"), // required
 *           amount: Number("double"), // required
 *         },
 *       ],
 *       historicalUsage: { // HistoricalUsageEntity
 *         serviceCode: "STRING_VALUE", // required
 *         usageType: "STRING_VALUE", // required
 *         operation: "STRING_VALUE", // required
 *         location: "STRING_VALUE",
 *         usageAccountId: "STRING_VALUE", // required
 *         billInterval: { // BillInterval
 *           start: new Date("TIMESTAMP"),
 *           end: new Date("TIMESTAMP"),
 *         },
 *         filterExpression: { // Expression
 *           and: [ // ExpressionList
 *             {
 *               and: [
 *                 "<Expression>",
 *               ],
 *               or: [
 *                 "<Expression>",
 *               ],
 *               not: "<Expression>",
 *               costCategories: { // ExpressionFilter
 *                 key: "STRING_VALUE",
 *                 matchOptions: [ // StringList
 *                   "STRING_VALUE",
 *                 ],
 *                 values: [
 *                   "STRING_VALUE",
 *                 ],
 *               },
 *               dimensions: {
 *                 key: "STRING_VALUE",
 *                 matchOptions: [
 *                   "STRING_VALUE",
 *                 ],
 *                 values: [
 *                   "STRING_VALUE",
 *                 ],
 *               },
 *               tags: {
 *                 key: "STRING_VALUE",
 *                 matchOptions: [
 *                   "STRING_VALUE",
 *                 ],
 *                 values: "<StringList>",
 *               },
 *             },
 *           ],
 *           or: [
 *             "<Expression>",
 *           ],
 *           not: "<Expression>",
 *           costCategories: {
 *             key: "STRING_VALUE",
 *             matchOptions: "<StringList>",
 *             values: "<StringList>",
 *           },
 *           dimensions: {
 *             key: "STRING_VALUE",
 *             matchOptions: "<StringList>",
 *             values: "<StringList>",
 *           },
 *           tags: "<ExpressionFilter>",
 *         },
 *       },
 *     },
 *   ],
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new BatchCreateBillScenarioUsageModificationCommand(input);
 * const response = await client.send(command);
 * // { // BatchCreateBillScenarioUsageModificationResponse
 * //   items: [ // BatchCreateBillScenarioUsageModificationItems
 * //     { // BatchCreateBillScenarioUsageModificationItem
 * //       serviceCode: "STRING_VALUE", // required
 * //       usageType: "STRING_VALUE", // required
 * //       operation: "STRING_VALUE", // required
 * //       location: "STRING_VALUE",
 * //       availabilityZone: "STRING_VALUE",
 * //       id: "STRING_VALUE",
 * //       group: "STRING_VALUE",
 * //       usageAccountId: "STRING_VALUE",
 * //       quantities: [ // UsageQuantities
 * //         { // UsageQuantity
 * //           startHour: new Date("TIMESTAMP"),
 * //           unit: "STRING_VALUE",
 * //           amount: Number("double"),
 * //         },
 * //       ],
 * //       historicalUsage: { // HistoricalUsageEntity
 * //         serviceCode: "STRING_VALUE", // required
 * //         usageType: "STRING_VALUE", // required
 * //         operation: "STRING_VALUE", // required
 * //         location: "STRING_VALUE",
 * //         usageAccountId: "STRING_VALUE", // required
 * //         billInterval: { // BillInterval
 * //           start: new Date("TIMESTAMP"),
 * //           end: new Date("TIMESTAMP"),
 * //         },
 * //         filterExpression: { // Expression
 * //           and: [ // ExpressionList
 * //             {
 * //               and: [
 * //                 "<Expression>",
 * //               ],
 * //               or: [
 * //                 "<Expression>",
 * //               ],
 * //               not: "<Expression>",
 * //               costCategories: { // ExpressionFilter
 * //                 key: "STRING_VALUE",
 * //                 matchOptions: [ // StringList
 * //                   "STRING_VALUE",
 * //                 ],
 * //                 values: [
 * //                   "STRING_VALUE",
 * //                 ],
 * //               },
 * //               dimensions: {
 * //                 key: "STRING_VALUE",
 * //                 matchOptions: [
 * //                   "STRING_VALUE",
 * //                 ],
 * //                 values: [
 * //                   "STRING_VALUE",
 * //                 ],
 * //               },
 * //               tags: {
 * //                 key: "STRING_VALUE",
 * //                 matchOptions: [
 * //                   "STRING_VALUE",
 * //                 ],
 * //                 values: "<StringList>",
 * //               },
 * //             },
 * //           ],
 * //           or: [
 * //             "<Expression>",
 * //           ],
 * //           not: "<Expression>",
 * //           costCategories: {
 * //             key: "STRING_VALUE",
 * //             matchOptions: "<StringList>",
 * //             values: "<StringList>",
 * //           },
 * //           dimensions: {
 * //             key: "STRING_VALUE",
 * //             matchOptions: "<StringList>",
 * //             values: "<StringList>",
 * //           },
 * //           tags: "<ExpressionFilter>",
 * //         },
 * //       },
 * //       key: "STRING_VALUE",
 * //     },
 * //   ],
 * //   errors: [ // BatchCreateBillScenarioUsageModificationErrors
 * //     { // BatchCreateBillScenarioUsageModificationError
 * //       key: "STRING_VALUE",
 * //       errorMessage: "STRING_VALUE",
 * //       errorCode: "BAD_REQUEST" || "NOT_FOUND" || "CONFLICT" || "INTERNAL_SERVER_ERROR",
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param BatchCreateBillScenarioUsageModificationCommandInput - {@link BatchCreateBillScenarioUsageModificationCommandInput}
 * @returns {@link BatchCreateBillScenarioUsageModificationCommandOutput}
 * @see {@link BatchCreateBillScenarioUsageModificationCommandInput} for command's `input` shape.
 * @see {@link BatchCreateBillScenarioUsageModificationCommandOutput} for command's `response` shape.
 * @see {@link BCMPricingCalculatorClientResolvedConfig | config} for BCMPricingCalculatorClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request couldn't be processed because the resource is in a conflicting state. Verify the resource's current state and retry the
 * request.
 *
 * @throws {@link DataUnavailableException} (client fault)
 *
 * The requested data is currently unavailable.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The specified resource wasn't found.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *
 * The request would cause you to exceed your service quota.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * The request is denied because you don't have sufficient permissions to perform this operation. Verify that you have the required
 * permissions and try again.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal error has occurred. Retry your request, but if the problem persists, contact Amazon Web Services support.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied due to request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The input provided fails to satisfy the constraints specified by an Amazon Web Services service.
 *
 * @throws {@link BCMPricingCalculatorServiceException}
 *
 * Base exception class for all service exceptions from BCMPricingCalculator service.
 *
 * @public
 */
export class BatchCreateBillScenarioUsageModificationCommand extends command<BatchCreateBillScenarioUsageModificationCommandInput, BatchCreateBillScenarioUsageModificationCommandOutput>(
  _ep0,
  _mw0,
  "BatchCreateBillScenarioUsageModification",
  BatchCreateBillScenarioUsageModification$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: BatchCreateBillScenarioUsageModificationRequest;
      output: BatchCreateBillScenarioUsageModificationResponse;
    };
    sdk: {
      input: BatchCreateBillScenarioUsageModificationCommandInput;
      output: BatchCreateBillScenarioUsageModificationCommandOutput;
    };
  };
}
