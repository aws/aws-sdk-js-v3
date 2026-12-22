// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateAnalyticsDashboardContentResponse } from "../models/models_3";
import type { UpdateAnalyticsDashboardContentRequest } from "../models/models_4";
import { UpdateAnalyticsDashboardContent$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateAnalyticsDashboardContentCommand}.
 */
export interface UpdateAnalyticsDashboardContentCommandInput extends UpdateAnalyticsDashboardContentRequest {}
/**
 * @public
 *
 * The output of {@link UpdateAnalyticsDashboardContentCommand}.
 */
export interface UpdateAnalyticsDashboardContentCommandOutput extends UpdateAnalyticsDashboardContentResponse, __MetadataBearer {}

/**
 * Updates the content of an analytics dashboard in the specified Connect Customer instance: its data segments, filters, filter options,
 * template, and widgets. To update the name, description, status, or owner, use `UpdateAnalyticsDashboardMetadata`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ConnectClient, UpdateAnalyticsDashboardContentCommand } from "@aws-sdk/client-connect"; // ES Modules import
 * // const { ConnectClient, UpdateAnalyticsDashboardContentCommand } = require("@aws-sdk/client-connect"); // CommonJS import
 * // import type { ConnectClientConfig } from "@aws-sdk/client-connect";
 * const config = {}; // type is ConnectClientConfig
 * const client = new ConnectClient(config);
 * const input = { // UpdateAnalyticsDashboardContentRequest
 *   InstanceId: "STRING_VALUE", // required
 *   DashboardId: "STRING_VALUE", // required
 *   DataSegments: [ // AnalyticsDataSegmentList
 *     { // AnalyticsDataSegment
 *       Id: "STRING_VALUE",
 *       TimeRange: { // AnalyticsTimeRangeSegment
 *         Start: "STRING_VALUE", // required
 *         End: "STRING_VALUE",
 *         Timezone: "STRING_VALUE",
 *       },
 *       Filters: { // AnalyticsFilterSearchCriteria
 *         OrConditions: [ // AnalyticsFilterSearchCriteriaList
 *           {
 *             OrConditions: [
 *               "<AnalyticsFilterSearchCriteria>",
 *             ],
 *             AndConditions: [
 *               "<AnalyticsFilterSearchCriteria>",
 *             ],
 *             NumberCondition: { // AnalyticsNumberFilterCondition
 *               Key: "STRING_VALUE", // required
 *               Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER" || "GREATER_OR_EQUAL" || "BETWEEN" || "EQUAL", // required
 *               Values: [ // AnalyticsWidgetDoubleList // required
 *                 Number("double"),
 *               ],
 *               FilterKeyType: "STRING_VALUE",
 *               Unit: "SECONDS" || "MINUTES" || "HOURS" || "DAYS",
 *             },
 *             StringCondition: { // AnalyticsStringFilterCondition
 *               Key: "STRING_VALUE", // required
 *               Comparison: "MATCHES_ANY" || "NOT_EXISTS", // required
 *               Values: [ // AnalyticsWidgetStringList
 *                 "STRING_VALUE",
 *               ],
 *               FilterKeyType: "STRING_VALUE",
 *             },
 *             BooleanCondition: { // AnalyticsBooleanFilterCondition
 *               Key: "STRING_VALUE", // required
 *               Comparison: "IS_TRUE" || "IS_FALSE", // required
 *             },
 *             MetricCondition: { // AnalyticsMetricFilterCondition
 *               MetricAlias: "STRING_VALUE", // required
 *               Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER" || "GREATER_OR_EQUAL" || "EQUAL" || "NOT_APPLICABLE", // required
 *               Values: [
 *                 Number("double"),
 *               ],
 *             },
 *             TagCondition: { // AnalyticsTagFilterCondition
 *               ResourceType: "STRING_VALUE", // required
 *               Values: [ // AnalyticsTagFilterValueList
 *                 { // AnalyticsTagFilterValue
 *                   Key: "STRING_VALUE", // required
 *                   Value: "STRING_VALUE", // required
 *                 },
 *               ],
 *             },
 *           },
 *         ],
 *         AndConditions: [
 *           "<AnalyticsFilterSearchCriteria>",
 *         ],
 *         NumberCondition: {
 *           Key: "STRING_VALUE", // required
 *           Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER" || "GREATER_OR_EQUAL" || "BETWEEN" || "EQUAL", // required
 *           Values: [ // required
 *             Number("double"),
 *           ],
 *           FilterKeyType: "STRING_VALUE",
 *           Unit: "SECONDS" || "MINUTES" || "HOURS" || "DAYS",
 *         },
 *         StringCondition: {
 *           Key: "STRING_VALUE", // required
 *           Comparison: "MATCHES_ANY" || "NOT_EXISTS", // required
 *           Values: [
 *             "STRING_VALUE",
 *           ],
 *           FilterKeyType: "STRING_VALUE",
 *         },
 *         BooleanCondition: {
 *           Key: "STRING_VALUE", // required
 *           Comparison: "IS_TRUE" || "IS_FALSE", // required
 *         },
 *         MetricCondition: {
 *           MetricAlias: "STRING_VALUE", // required
 *           Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER" || "GREATER_OR_EQUAL" || "EQUAL" || "NOT_APPLICABLE", // required
 *           Values: [
 *             Number("double"),
 *           ],
 *         },
 *         TagCondition: {
 *           ResourceType: "STRING_VALUE", // required
 *           Values: [
 *             {
 *               Key: "STRING_VALUE", // required
 *               Value: "STRING_VALUE", // required
 *             },
 *           ],
 *         },
 *       },
 *     },
 *   ],
 *   Filters: "<AnalyticsFilterSearchCriteria>",
 *   FilterOptions: [ // AnalyticsFilterOptionList
 *     { // AnalyticsFilterOption
 *       Id: "STRING_VALUE",
 *     },
 *   ],
 *   TemplateType: "STRING_VALUE",
 *   TemplateVersion: Number("int"),
 *   Widgets: [ // AnalyticsDashboardWidgetList
 *     { // AnalyticsDashboardWidget
 *       Id: "STRING_VALUE",
 *       Name: "STRING_VALUE",
 *       Description: "STRING_VALUE",
 *       Presentation: "STRING_VALUE",
 *       FilterOptions: [
 *         {
 *           Id: "STRING_VALUE",
 *         },
 *       ],
 *       MetricConfiguration: { // AnalyticsDashboardMetricConfiguration
 *         DataSegments: [
 *           {
 *             Id: "STRING_VALUE",
 *             TimeRange: {
 *               Start: "STRING_VALUE", // required
 *               End: "STRING_VALUE",
 *               Timezone: "STRING_VALUE",
 *             },
 *             Filters: "<AnalyticsFilterSearchCriteria>",
 *           },
 *         ],
 *         Groupings: [ // AnalyticsWidgetGroupingList
 *           { // AnalyticsWidgetGrouping
 *             Id: "STRING_VALUE",
 *             DisplayProperties: "STRING_VALUE",
 *           },
 *         ],
 *         Metrics: [ // AnalyticsWidgetMetricList
 *           { // AnalyticsWidgetMetric
 *             MetricDefinition: { // AnalyticsMetricDefinition
 *               MetricId: "STRING_VALUE",
 *               MetricExpression: "STRING_VALUE",
 *               MetricExpressionComponents: [ // AnalyticsMetricExpressionComponentsList
 *                 { // AnalyticsMetricExpressionComponent
 *                   MetricId: "STRING_VALUE",
 *                   SegmentId: "STRING_VALUE",
 *                   Alias: "STRING_VALUE",
 *                   Thresholds: [ // MetricThresholdList
 *                     { // MetricThreshold
 *                       Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER", // required
 *                       ThresholdValue: Number("double"), // required
 *                       Unit: "SECONDS" || "MINUTES" || "HOURS" || "DAYS",
 *                     },
 *                   ],
 *                   MetricFilters: [ // MetricFiltersV2List
 *                     { // MetricFilterV2
 *                       MetricFilterKey: "STRING_VALUE",
 *                       MetricFilterValues: [ // MetricFilterValueList
 *                         "STRING_VALUE",
 *                       ],
 *                       Negate: true || false,
 *                     },
 *                   ],
 *                   DropLastGrouping: true || false,
 *                 },
 *               ],
 *               SegmentId: "STRING_VALUE",
 *               Alias: "STRING_VALUE",
 *               MetricFilters: [
 *                 {
 *                   MetricFilterKey: "STRING_VALUE",
 *                   MetricFilterValues: [
 *                     "STRING_VALUE",
 *                   ],
 *                   Negate: true || false,
 *                 },
 *               ],
 *               Thresholds: [
 *                 {
 *                   Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER", // required
 *                   ThresholdValue: Number("double"), // required
 *                   Unit: "SECONDS" || "MINUTES" || "HOURS" || "DAYS",
 *                 },
 *               ],
 *             },
 *             DisplayProperties: "STRING_VALUE",
 *             Overrides: { // AnalyticsWidgetMetricOverrides
 *               Name: "STRING_VALUE",
 *             },
 *             Visibility: "STRING_VALUE",
 *           },
 *         ],
 *         SortOrder: { // AnalyticsWidgetSortOrder
 *           MetricAlias: "STRING_VALUE",
 *           Direction: "ASC" || "DESC",
 *         },
 *         Filters: "<AnalyticsFilterSearchCriteria>",
 *         DefaultResourceType: "STRING_VALUE",
 *         Overrides: { // AnalyticsMetricConfigurationOverrides
 *           SortOrder: {
 *             MetricAlias: "STRING_VALUE",
 *             Direction: "ASC" || "DESC",
 *           },
 *           Filters: "<AnalyticsFilterSearchCriteria>",
 *         },
 *       },
 *       TemplateType: "STRING_VALUE",
 *       TemplateVersion: Number("int"),
 *       RefId: "STRING_VALUE",
 *       Overrides: "STRING_VALUE",
 *     },
 *   ],
 * };
 * const command = new UpdateAnalyticsDashboardContentCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param UpdateAnalyticsDashboardContentCommandInput - {@link UpdateAnalyticsDashboardContentCommandInput}
 * @returns {@link UpdateAnalyticsDashboardContentCommandOutput}
 * @see {@link UpdateAnalyticsDashboardContentCommandInput} for command's `input` shape.
 * @see {@link UpdateAnalyticsDashboardContentCommandOutput} for command's `response` shape.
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
export class UpdateAnalyticsDashboardContentCommand extends command<UpdateAnalyticsDashboardContentCommandInput, UpdateAnalyticsDashboardContentCommandOutput>(
  _ep0,
  _mw0,
  "UpdateAnalyticsDashboardContent",
  UpdateAnalyticsDashboardContent$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateAnalyticsDashboardContentRequest;
      output: {};
    };
    sdk: {
      input: UpdateAnalyticsDashboardContentCommandInput;
      output: UpdateAnalyticsDashboardContentCommandOutput;
    };
  };
}
