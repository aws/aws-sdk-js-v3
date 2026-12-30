// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { SearchAnalyticsDashboardsRequest, SearchAnalyticsDashboardsResponse } from "../models/models_4";
import { SearchAnalyticsDashboards$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link SearchAnalyticsDashboardsCommand}.
 */
export interface SearchAnalyticsDashboardsCommandInput extends SearchAnalyticsDashboardsRequest {}
/**
 * @public
 *
 * The output of {@link SearchAnalyticsDashboardsCommand}.
 */
export interface SearchAnalyticsDashboardsCommandOutput extends SearchAnalyticsDashboardsResponse, __MetadataBearer {}

/**
 * Searches for analytics dashboards in the specified Connect Customer instance using search criteria and optional tag-based filters. Use
 * pagination to ensure that the operation returns quickly and successfully.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ConnectClient, SearchAnalyticsDashboardsCommand } from "@aws-sdk/client-connect"; // ES Modules import
 * // const { ConnectClient, SearchAnalyticsDashboardsCommand } = require("@aws-sdk/client-connect"); // CommonJS import
 * // import type { ConnectClientConfig } from "@aws-sdk/client-connect";
 * const config = {}; // type is ConnectClientConfig
 * const client = new ConnectClient(config);
 * const input = { // SearchAnalyticsDashboardsRequest
 *   InstanceId: "STRING_VALUE", // required
 *   NextToken: "STRING_VALUE",
 *   MaxResults: Number("int"),
 *   SearchFilter: { // AnalyticsDashboardSearchFilter
 *     TagFilter: { // ControlPlaneTagFilter
 *       OrConditions: [ // TagOrConditionList
 *         [ // TagAndConditionList
 *           { // TagCondition
 *             TagKey: "STRING_VALUE",
 *             TagValue: "STRING_VALUE",
 *           },
 *         ],
 *       ],
 *       AndConditions: [
 *         {
 *           TagKey: "STRING_VALUE",
 *           TagValue: "STRING_VALUE",
 *         },
 *       ],
 *       TagCondition: "<TagCondition>",
 *     },
 *   },
 *   SearchCriteria: { // AnalyticsDashboardSearchCriteria
 *     OrConditions: [ // AnalyticsDashboardSearchCriteriaList
 *       {
 *         OrConditions: [
 *           "<AnalyticsDashboardSearchCriteria>",
 *         ],
 *         AndConditions: [
 *           "<AnalyticsDashboardSearchCriteria>",
 *         ],
 *         StringCondition: { // StringCondition
 *           FieldName: "STRING_VALUE",
 *           Value: "STRING_VALUE",
 *           ComparisonType: "STARTS_WITH" || "CONTAINS" || "EXACT" || "RELEVANCE",
 *         },
 *         DateTimeCondition: { // DateTimeCondition
 *           FieldName: "STRING_VALUE",
 *           MinValue: "STRING_VALUE",
 *           MaxValue: "STRING_VALUE",
 *           ComparisonType: "GREATER_THAN" || "LESS_THAN" || "GREATER_THAN_OR_EQUAL_TO" || "LESS_THAN_OR_EQUAL_TO" || "EQUAL_TO" || "RANGE",
 *         },
 *       },
 *     ],
 *     AndConditions: [
 *       "<AnalyticsDashboardSearchCriteria>",
 *     ],
 *     StringCondition: {
 *       FieldName: "STRING_VALUE",
 *       Value: "STRING_VALUE",
 *       ComparisonType: "STARTS_WITH" || "CONTAINS" || "EXACT" || "RELEVANCE",
 *     },
 *     DateTimeCondition: {
 *       FieldName: "STRING_VALUE",
 *       MinValue: "STRING_VALUE",
 *       MaxValue: "STRING_VALUE",
 *       ComparisonType: "GREATER_THAN" || "LESS_THAN" || "GREATER_THAN_OR_EQUAL_TO" || "LESS_THAN_OR_EQUAL_TO" || "EQUAL_TO" || "RANGE",
 *     },
 *   },
 * };
 * const command = new SearchAnalyticsDashboardsCommand(input);
 * const response = await client.send(command);
 * // { // SearchAnalyticsDashboardsResponse
 * //   Dashboards: [ // AnalyticsDashboardDefinitionList // required
 * //     { // AnalyticsDashboardDefinition
 * //       Arn: "STRING_VALUE", // required
 * //       Id: "STRING_VALUE", // required
 * //       Name: "STRING_VALUE", // required
 * //       Description: "STRING_VALUE",
 * //       Status: "PUBLISHED" || "SAVED", // required
 * //       OwnerId: "STRING_VALUE",
 * //       Type: "CUSTOMER_MANAGED" || "AWS_MANAGED", // required
 * //       TemplateType: "STRING_VALUE",
 * //       TemplateVersion: Number("int"),
 * //       DataSegments: [ // AnalyticsDataSegmentList // required
 * //         { // AnalyticsDataSegment
 * //           Id: "STRING_VALUE",
 * //           TimeRange: { // AnalyticsTimeRangeSegment
 * //             Start: "STRING_VALUE", // required
 * //             End: "STRING_VALUE",
 * //             Timezone: "STRING_VALUE",
 * //           },
 * //           Filters: { // AnalyticsFilterSearchCriteria
 * //             OrConditions: [ // AnalyticsFilterSearchCriteriaList
 * //               {
 * //                 OrConditions: [
 * //                   "<AnalyticsFilterSearchCriteria>",
 * //                 ],
 * //                 AndConditions: [
 * //                   "<AnalyticsFilterSearchCriteria>",
 * //                 ],
 * //                 NumberCondition: { // AnalyticsNumberFilterCondition
 * //                   Key: "STRING_VALUE", // required
 * //                   Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER" || "GREATER_OR_EQUAL" || "BETWEEN" || "EQUAL", // required
 * //                   Values: [ // AnalyticsWidgetDoubleList // required
 * //                     Number("double"),
 * //                   ],
 * //                   FilterKeyType: "STRING_VALUE",
 * //                   Unit: "SECONDS" || "MINUTES" || "HOURS" || "DAYS",
 * //                 },
 * //                 StringCondition: { // AnalyticsStringFilterCondition
 * //                   Key: "STRING_VALUE", // required
 * //                   Comparison: "MATCHES_ANY" || "NOT_EXISTS", // required
 * //                   Values: [ // AnalyticsWidgetStringList
 * //                     "STRING_VALUE",
 * //                   ],
 * //                   FilterKeyType: "STRING_VALUE",
 * //                 },
 * //                 BooleanCondition: { // AnalyticsBooleanFilterCondition
 * //                   Key: "STRING_VALUE", // required
 * //                   Comparison: "IS_TRUE" || "IS_FALSE", // required
 * //                 },
 * //                 MetricCondition: { // AnalyticsMetricFilterCondition
 * //                   MetricAlias: "STRING_VALUE", // required
 * //                   Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER" || "GREATER_OR_EQUAL" || "EQUAL" || "NOT_APPLICABLE", // required
 * //                   Values: [
 * //                     Number("double"),
 * //                   ],
 * //                 },
 * //                 TagCondition: { // AnalyticsTagFilterCondition
 * //                   ResourceType: "STRING_VALUE", // required
 * //                   Values: [ // AnalyticsTagFilterValueList
 * //                     { // AnalyticsTagFilterValue
 * //                       Key: "STRING_VALUE", // required
 * //                       Value: "STRING_VALUE", // required
 * //                     },
 * //                   ],
 * //                 },
 * //               },
 * //             ],
 * //             AndConditions: [
 * //               "<AnalyticsFilterSearchCriteria>",
 * //             ],
 * //             NumberCondition: {
 * //               Key: "STRING_VALUE", // required
 * //               Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER" || "GREATER_OR_EQUAL" || "BETWEEN" || "EQUAL", // required
 * //               Values: [ // required
 * //                 Number("double"),
 * //               ],
 * //               FilterKeyType: "STRING_VALUE",
 * //               Unit: "SECONDS" || "MINUTES" || "HOURS" || "DAYS",
 * //             },
 * //             StringCondition: {
 * //               Key: "STRING_VALUE", // required
 * //               Comparison: "MATCHES_ANY" || "NOT_EXISTS", // required
 * //               Values: [
 * //                 "STRING_VALUE",
 * //               ],
 * //               FilterKeyType: "STRING_VALUE",
 * //             },
 * //             BooleanCondition: {
 * //               Key: "STRING_VALUE", // required
 * //               Comparison: "IS_TRUE" || "IS_FALSE", // required
 * //             },
 * //             MetricCondition: {
 * //               MetricAlias: "STRING_VALUE", // required
 * //               Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER" || "GREATER_OR_EQUAL" || "EQUAL" || "NOT_APPLICABLE", // required
 * //               Values: [
 * //                 Number("double"),
 * //               ],
 * //             },
 * //             TagCondition: {
 * //               ResourceType: "STRING_VALUE", // required
 * //               Values: [
 * //                 {
 * //                   Key: "STRING_VALUE", // required
 * //                   Value: "STRING_VALUE", // required
 * //                 },
 * //               ],
 * //             },
 * //           },
 * //         },
 * //       ],
 * //       FilterOptions: [ // AnalyticsFilterOptionList
 * //         { // AnalyticsFilterOption
 * //           Id: "STRING_VALUE",
 * //         },
 * //       ],
 * //       Filters: "<AnalyticsFilterSearchCriteria>",
 * //       Widgets: [ // AnalyticsDashboardWidgetList // required
 * //         { // AnalyticsDashboardWidget
 * //           Id: "STRING_VALUE",
 * //           Name: "STRING_VALUE",
 * //           Description: "STRING_VALUE",
 * //           Presentation: "STRING_VALUE",
 * //           FilterOptions: [
 * //             {
 * //               Id: "STRING_VALUE",
 * //             },
 * //           ],
 * //           MetricConfiguration: { // AnalyticsDashboardMetricConfiguration
 * //             DataSegments: [
 * //               {
 * //                 Id: "STRING_VALUE",
 * //                 TimeRange: {
 * //                   Start: "STRING_VALUE", // required
 * //                   End: "STRING_VALUE",
 * //                   Timezone: "STRING_VALUE",
 * //                 },
 * //                 Filters: "<AnalyticsFilterSearchCriteria>",
 * //               },
 * //             ],
 * //             Groupings: [ // AnalyticsWidgetGroupingList
 * //               { // AnalyticsWidgetGrouping
 * //                 Id: "STRING_VALUE",
 * //                 DisplayProperties: "STRING_VALUE",
 * //               },
 * //             ],
 * //             Metrics: [ // AnalyticsWidgetMetricList
 * //               { // AnalyticsWidgetMetric
 * //                 MetricDefinition: { // AnalyticsMetricDefinition
 * //                   MetricId: "STRING_VALUE",
 * //                   MetricExpression: "STRING_VALUE",
 * //                   MetricExpressionComponents: [ // AnalyticsMetricExpressionComponentsList
 * //                     { // AnalyticsMetricExpressionComponent
 * //                       MetricId: "STRING_VALUE",
 * //                       SegmentId: "STRING_VALUE",
 * //                       Alias: "STRING_VALUE",
 * //                       Thresholds: [ // MetricThresholdList
 * //                         { // MetricThreshold
 * //                           Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER", // required
 * //                           ThresholdValue: Number("double"), // required
 * //                           Unit: "SECONDS" || "MINUTES" || "HOURS" || "DAYS",
 * //                         },
 * //                       ],
 * //                       MetricFilters: [ // MetricFiltersV2List
 * //                         { // MetricFilterV2
 * //                           MetricFilterKey: "STRING_VALUE",
 * //                           MetricFilterValues: [ // MetricFilterValueList
 * //                             "STRING_VALUE",
 * //                           ],
 * //                           Negate: true || false,
 * //                         },
 * //                       ],
 * //                       DropLastGrouping: true || false,
 * //                     },
 * //                   ],
 * //                   SegmentId: "STRING_VALUE",
 * //                   Alias: "STRING_VALUE",
 * //                   MetricFilters: [
 * //                     {
 * //                       MetricFilterKey: "STRING_VALUE",
 * //                       MetricFilterValues: [
 * //                         "STRING_VALUE",
 * //                       ],
 * //                       Negate: true || false,
 * //                     },
 * //                   ],
 * //                   Thresholds: [
 * //                     {
 * //                       Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER", // required
 * //                       ThresholdValue: Number("double"), // required
 * //                       Unit: "SECONDS" || "MINUTES" || "HOURS" || "DAYS",
 * //                     },
 * //                   ],
 * //                 },
 * //                 DisplayProperties: "STRING_VALUE",
 * //                 Overrides: { // AnalyticsWidgetMetricOverrides
 * //                   Name: "STRING_VALUE",
 * //                 },
 * //                 Visibility: "STRING_VALUE",
 * //               },
 * //             ],
 * //             SortOrder: { // AnalyticsWidgetSortOrder
 * //               MetricAlias: "STRING_VALUE",
 * //               Direction: "ASC" || "DESC",
 * //             },
 * //             Filters: "<AnalyticsFilterSearchCriteria>",
 * //             DefaultResourceType: "STRING_VALUE",
 * //             Overrides: { // AnalyticsMetricConfigurationOverrides
 * //               SortOrder: {
 * //                 MetricAlias: "STRING_VALUE",
 * //                 Direction: "ASC" || "DESC",
 * //               },
 * //               Filters: "<AnalyticsFilterSearchCriteria>",
 * //             },
 * //           },
 * //           TemplateType: "STRING_VALUE",
 * //           TemplateVersion: Number("int"),
 * //           RefId: "STRING_VALUE",
 * //           Overrides: "STRING_VALUE",
 * //         },
 * //       ],
 * //       CreatedTime: new Date("TIMESTAMP"),
 * //       CreatedUser: { // CreatedByInfo Union: only one key present
 * //         ConnectUserArn: "STRING_VALUE",
 * //         AWSIdentityArn: "STRING_VALUE",
 * //       },
 * //       LastModifiedRegion: "STRING_VALUE",
 * //       LastModifiedTime: new Date("TIMESTAMP"),
 * //       LastModifiedUser: {//  Union: only one key present
 * //         ConnectUserArn: "STRING_VALUE",
 * //         AWSIdentityArn: "STRING_VALUE",
 * //       },
 * //       Tags: { // TagMap
 * //         "<keys>": "STRING_VALUE",
 * //       },
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * //   ApproximateTotalCount: Number("long"),
 * // };
 *
 * ```
 *
 * @param SearchAnalyticsDashboardsCommandInput - {@link SearchAnalyticsDashboardsCommandInput}
 * @returns {@link SearchAnalyticsDashboardsCommandOutput}
 * @see {@link SearchAnalyticsDashboardsCommandInput} for command's `input` shape.
 * @see {@link SearchAnalyticsDashboardsCommandOutput} for command's `response` shape.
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
export class SearchAnalyticsDashboardsCommand extends command<SearchAnalyticsDashboardsCommandInput, SearchAnalyticsDashboardsCommandOutput>(
  _ep0,
  _mw0,
  "SearchAnalyticsDashboards",
  SearchAnalyticsDashboards$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: SearchAnalyticsDashboardsRequest;
      output: SearchAnalyticsDashboardsResponse;
    };
    sdk: {
      input: SearchAnalyticsDashboardsCommandInput;
      output: SearchAnalyticsDashboardsCommandOutput;
    };
  };
}
