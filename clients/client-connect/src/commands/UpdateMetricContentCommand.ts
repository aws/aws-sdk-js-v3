// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateMetricContentRequest, UpdateMetricContentResponse } from "../models/models_4";
import { UpdateMetricContent$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateMetricContentCommand}.
 */
export interface UpdateMetricContentCommandInput extends UpdateMetricContentRequest {}
/**
 * @public
 *
 * The output of {@link UpdateMetricContentCommand}.
 */
export interface UpdateMetricContentCommandOutput extends UpdateMetricContentResponse, __MetadataBearer {}

/**
 * Updates the calculation, unit, and/or trend indicator of an existing metric in the specified Connect Customer instance.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ConnectClient, UpdateMetricContentCommand } from "@aws-sdk/client-connect"; // ES Modules import
 * // const { ConnectClient, UpdateMetricContentCommand } = require("@aws-sdk/client-connect"); // CommonJS import
 * // import type { ConnectClientConfig } from "@aws-sdk/client-connect";
 * const config = {}; // type is ConnectClientConfig
 * const client = new ConnectClient(config);
 * const input = { // UpdateMetricContentRequest
 *   InstanceId: "STRING_VALUE", // required
 *   MetricId: "STRING_VALUE", // required
 *   MetricCalculation: { // MetricCalculation
 *     CalculationComponents: [ // CalculationComponentList // required
 *       { // CalculationComponent
 *         Alias: "STRING_VALUE", // required
 *         MetricName: "STRING_VALUE",
 *         MetricId: "STRING_VALUE",
 *         MetricFilters: [ // MetricFilterList
 *           { // MetricFilter
 *             MetricFilterKey: "STRING_VALUE", // required
 *             Negate: true || false,
 *             NumberCondition: { // MetricFilterNumberCondition
 *               Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER" || "GREATER_OR_EQUAL", // required
 *               Values: [ // NumberValueList // required
 *                 Number("double"),
 *               ],
 *             },
 *             StringCondition: { // MetricFilterStringCondition
 *               Comparison: "MATCHES_ANY" || "MATCHES_NONE", // required
 *               Values: [ // StringValueList // required
 *                 "STRING_VALUE",
 *               ],
 *             },
 *             BooleanCondition: { // MetricFilterBooleanCondition
 *               Comparison: "IS_TRUE" || "IS_FALSE", // required
 *             },
 *           },
 *         ],
 *       },
 *     ],
 *     Calculation: "STRING_VALUE", // required
 *   },
 *   Unit: "INTEGER" || "DOUBLE" || "PERCENT" || "SECONDS",
 *   PositiveTrendIndicator: "POSITIVE" || "NEGATIVE" || "NEUTRAL",
 *   RelatedEventSources: [ // RelatedEventSourceList
 *     { // RelatedEventSource
 *       Alias: "STRING_VALUE", // required
 *       ParentAlias: "STRING_VALUE",
 *       Relationship: "STRING_VALUE", // required
 *       RelationshipCardinality: "TO_ONE" || "TO_MANY",
 *       Conditions: [ // RelatedEventSourceConditionList
 *         { // RelatedEventSourceCondition
 *           Attribute: "STRING_VALUE", // required
 *           Condition: { // RelatedEventSourceAttributeCondition Union: only one key present
 *             NumberCondition: {
 *               Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER" || "GREATER_OR_EQUAL", // required
 *               Values: [ // required
 *                 Number("double"),
 *               ],
 *             },
 *             StringCondition: {
 *               Comparison: "MATCHES_ANY" || "MATCHES_NONE", // required
 *               Values: [ // required
 *                 "STRING_VALUE",
 *               ],
 *             },
 *             BooleanCondition: {
 *               Comparison: "IS_TRUE" || "IS_FALSE", // required
 *             },
 *           },
 *         },
 *       ],
 *       RelationshipCardinalityReduction: { // RelationshipCardinalityReduction Union: only one key present
 *         SingleEventSelection: { // SingleEventSelection
 *           SelectedPosition: "FIRST" || "LAST", // required
 *           PositionAttribute: "STRING_VALUE",
 *         },
 *         AggregateReduction: { // AggregateReduction
 *           Aggregates: [ // EventAggregateList // required
 *             { // EventAggregate
 *               MetricName: "STRING_VALUE", // required
 *               Alias: "STRING_VALUE", // required
 *               Stat: "STRING_VALUE", // required
 *             },
 *           ],
 *         },
 *       },
 *     },
 *   ],
 *   PrimaryEventSource: "STRING_VALUE",
 * };
 * const command = new UpdateMetricContentCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param UpdateMetricContentCommandInput - {@link UpdateMetricContentCommandInput}
 * @returns {@link UpdateMetricContentCommandOutput}
 * @see {@link UpdateMetricContentCommandInput} for command's `input` shape.
 * @see {@link UpdateMetricContentCommandOutput} for command's `response` shape.
 * @see {@link ConnectClientResolvedConfig | config} for ConnectClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient permissions to perform this action.
 *
 * @throws {@link InternalServiceException} (server fault)
 *
 * Request processing failed because of an error or failure with the service.
 *
 * @throws {@link InvalidParameterException} (client fault)
 *
 * One or more of the specified parameters are not valid.
 *
 * @throws {@link InvalidRequestException} (client fault)
 *
 * The request is not valid.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The specified resource was not found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The throttling limit has been exceeded.
 *
 * @throws {@link ConnectServiceException}
 *
 * Base exception class for all service exceptions from Connect service.
 *
 * @public
 */
export class UpdateMetricContentCommand extends command<UpdateMetricContentCommandInput, UpdateMetricContentCommandOutput>(
  _ep0,
  _mw0,
  "UpdateMetricContent",
  UpdateMetricContent$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateMetricContentRequest;
      output: {};
    };
    sdk: {
      input: UpdateMetricContentCommandInput;
      output: UpdateMetricContentCommandOutput;
    };
  };
}
