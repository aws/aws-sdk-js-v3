// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateAnalyticsWidgetResponse } from "../models/models_0";
import type { CreateAnalyticsWidgetRequest } from "../models/models_4";
import { CreateAnalyticsWidget$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateAnalyticsWidgetCommand}.
 */
export interface CreateAnalyticsWidgetCommandInput extends CreateAnalyticsWidgetRequest {}
/**
 * @public
 *
 * The output of {@link CreateAnalyticsWidgetCommand}.
 */
export interface CreateAnalyticsWidgetCommandOutput extends CreateAnalyticsWidgetResponse, __MetadataBearer {}

/**
 * Creates an analytics widget for the specified Connect Customer instance. A widget defines the metrics, groupings, data segments,
 * filters, and presentation of a visualization. You can link a saved widget from one or more dashboards.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ConnectClient, CreateAnalyticsWidgetCommand } from "@aws-sdk/client-connect"; // ES Modules import
 * // const { ConnectClient, CreateAnalyticsWidgetCommand } = require("@aws-sdk/client-connect"); // CommonJS import
 * // import type { ConnectClientConfig } from "@aws-sdk/client-connect";
 * const config = {}; // type is ConnectClientConfig
 * const client = new ConnectClient(config);
 * const input = { // CreateAnalyticsWidgetRequest
 *   InstanceId: "STRING_VALUE", // required
 *   Name: "STRING_VALUE", // required
 *   Description: "STRING_VALUE",
 *   Status: "PUBLISHED" || "SAVED", // required
 *   Presentation: "STRING_VALUE", // required
 *   MetricConfiguration: { // AnalyticsWidgetMetricConfiguration
 *     Metrics: [ // AnalyticsWidgetMetricList // required
 *       { // AnalyticsWidgetMetric
 *         MetricDefinition: { // AnalyticsMetricDefinition
 *           MetricId: "STRING_VALUE",
 *           MetricExpression: "STRING_VALUE",
 *           MetricExpressionComponents: [ // AnalyticsMetricExpressionComponentsList
 *             { // AnalyticsMetricExpressionComponent
 *               MetricId: "STRING_VALUE",
 *               SegmentId: "STRING_VALUE",
 *               Alias: "STRING_VALUE",
 *               Thresholds: [ // MetricThresholdList
 *                 { // MetricThreshold
 *                   Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER", // required
 *                   ThresholdValue: Number("double"), // required
 *                   Unit: "SECONDS" || "MINUTES" || "HOURS" || "DAYS",
 *                 },
 *               ],
 *               MetricFilters: [ // MetricFiltersV2List
 *                 { // MetricFilterV2
 *                   MetricFilterKey: "STRING_VALUE",
 *                   MetricFilterValues: [ // MetricFilterValueList
 *                     "STRING_VALUE",
 *                   ],
 *                   Negate: true || false,
 *                 },
 *               ],
 *               DropLastGrouping: true || false,
 *             },
 *           ],
 *           SegmentId: "STRING_VALUE",
 *           Alias: "STRING_VALUE",
 *           MetricFilters: [
 *             {
 *               MetricFilterKey: "STRING_VALUE",
 *               MetricFilterValues: [
 *                 "STRING_VALUE",
 *               ],
 *               Negate: true || false,
 *             },
 *           ],
 *           Thresholds: [
 *             {
 *               Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER", // required
 *               ThresholdValue: Number("double"), // required
 *               Unit: "SECONDS" || "MINUTES" || "HOURS" || "DAYS",
 *             },
 *           ],
 *         },
 *         DisplayProperties: "STRING_VALUE",
 *         Overrides: { // AnalyticsWidgetMetricOverrides
 *           Name: "STRING_VALUE",
 *         },
 *         Visibility: "STRING_VALUE",
 *       },
 *     ],
 *     DataSegments: [ // AnalyticsDataSegmentList
 *       { // AnalyticsDataSegment
 *         Id: "STRING_VALUE",
 *         TimeRange: { // AnalyticsTimeRangeSegment
 *           Start: "STRING_VALUE", // required
 *           End: "STRING_VALUE",
 *           Timezone: "STRING_VALUE",
 *         },
 *         Filters: { // AnalyticsFilterSearchCriteria
 *           OrConditions: [ // AnalyticsFilterSearchCriteriaList
 *             {
 *               OrConditions: [
 *                 "<AnalyticsFilterSearchCriteria>",
 *               ],
 *               AndConditions: [
 *                 "<AnalyticsFilterSearchCriteria>",
 *               ],
 *               NumberCondition: { // AnalyticsNumberFilterCondition
 *                 Key: "STRING_VALUE", // required
 *                 Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER" || "GREATER_OR_EQUAL" || "BETWEEN" || "EQUAL", // required
 *                 Values: [ // AnalyticsWidgetDoubleList // required
 *                   Number("double"),
 *                 ],
 *                 FilterKeyType: "STRING_VALUE",
 *                 Unit: "SECONDS" || "MINUTES" || "HOURS" || "DAYS",
 *               },
 *               StringCondition: { // AnalyticsStringFilterCondition
 *                 Key: "STRING_VALUE", // required
 *                 Comparison: "MATCHES_ANY" || "NOT_EXISTS", // required
 *                 Values: [ // AnalyticsWidgetStringList
 *                   "STRING_VALUE",
 *                 ],
 *                 FilterKeyType: "STRING_VALUE",
 *               },
 *               BooleanCondition: { // AnalyticsBooleanFilterCondition
 *                 Key: "STRING_VALUE", // required
 *                 Comparison: "IS_TRUE" || "IS_FALSE", // required
 *               },
 *               MetricCondition: { // AnalyticsMetricFilterCondition
 *                 MetricAlias: "STRING_VALUE", // required
 *                 Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER" || "GREATER_OR_EQUAL" || "EQUAL" || "NOT_APPLICABLE", // required
 *                 Values: [
 *                   Number("double"),
 *                 ],
 *               },
 *               TagCondition: { // AnalyticsTagFilterCondition
 *                 ResourceType: "STRING_VALUE", // required
 *                 Values: [ // AnalyticsTagFilterValueList
 *                   { // AnalyticsTagFilterValue
 *                     Key: "STRING_VALUE", // required
 *                     Value: "STRING_VALUE", // required
 *                   },
 *                 ],
 *               },
 *             },
 *           ],
 *           AndConditions: [
 *             "<AnalyticsFilterSearchCriteria>",
 *           ],
 *           NumberCondition: {
 *             Key: "STRING_VALUE", // required
 *             Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER" || "GREATER_OR_EQUAL" || "BETWEEN" || "EQUAL", // required
 *             Values: [ // required
 *               Number("double"),
 *             ],
 *             FilterKeyType: "STRING_VALUE",
 *             Unit: "SECONDS" || "MINUTES" || "HOURS" || "DAYS",
 *           },
 *           StringCondition: {
 *             Key: "STRING_VALUE", // required
 *             Comparison: "MATCHES_ANY" || "NOT_EXISTS", // required
 *             Values: [
 *               "STRING_VALUE",
 *             ],
 *             FilterKeyType: "STRING_VALUE",
 *           },
 *           BooleanCondition: {
 *             Key: "STRING_VALUE", // required
 *             Comparison: "IS_TRUE" || "IS_FALSE", // required
 *           },
 *           MetricCondition: {
 *             MetricAlias: "STRING_VALUE", // required
 *             Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER" || "GREATER_OR_EQUAL" || "EQUAL" || "NOT_APPLICABLE", // required
 *             Values: [
 *               Number("double"),
 *             ],
 *           },
 *           TagCondition: {
 *             ResourceType: "STRING_VALUE", // required
 *             Values: [
 *               {
 *                 Key: "STRING_VALUE", // required
 *                 Value: "STRING_VALUE", // required
 *               },
 *             ],
 *           },
 *         },
 *       },
 *     ],
 *     Groupings: [ // AnalyticsWidgetGroupingList
 *       { // AnalyticsWidgetGrouping
 *         Id: "STRING_VALUE",
 *         DisplayProperties: "STRING_VALUE",
 *       },
 *     ],
 *     SortOrder: { // AnalyticsWidgetSortOrder
 *       MetricAlias: "STRING_VALUE",
 *       Direction: "ASC" || "DESC",
 *     },
 *     Filters: "<AnalyticsFilterSearchCriteria>",
 *     DefaultResourceType: "STRING_VALUE",
 *   },
 *   Tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 *   TemplateType: "STRING_VALUE",
 *   TemplateVersion: Number("int"),
 *   ClientToken: "STRING_VALUE",
 * };
 * const command = new CreateAnalyticsWidgetCommand(input);
 * const response = await client.send(command);
 * // { // CreateAnalyticsWidgetResponse
 * //   WidgetArn: "STRING_VALUE", // required
 * //   WidgetId: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param CreateAnalyticsWidgetCommandInput - {@link CreateAnalyticsWidgetCommandInput}
 * @returns {@link CreateAnalyticsWidgetCommandOutput}
 * @see {@link CreateAnalyticsWidgetCommandInput} for command's `input` shape.
 * @see {@link CreateAnalyticsWidgetCommandOutput} for command's `response` shape.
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
 * @throws {@link InvalidRequestException} (client fault)
 *
 * The request is not valid.
 *
 * @throws {@link LimitExceededException} (client fault)
 *
 * The allowed limit for the resource has been exceeded.
 *
 * @throws {@link ResourceConflictException} (client fault)
 *
 * A resource already has that name.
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
export class CreateAnalyticsWidgetCommand extends command<CreateAnalyticsWidgetCommandInput, CreateAnalyticsWidgetCommandOutput>(
  _ep0,
  _mw0,
  "CreateAnalyticsWidget",
  CreateAnalyticsWidget$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateAnalyticsWidgetRequest;
      output: CreateAnalyticsWidgetResponse;
    };
    sdk: {
      input: CreateAnalyticsWidgetCommandInput;
      output: CreateAnalyticsWidgetCommandOutput;
    };
  };
}
