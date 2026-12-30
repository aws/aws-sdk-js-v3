// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { SearchAnalyticsWidgetsRequest, SearchAnalyticsWidgetsResponse } from "../models/models_4";
import { SearchAnalyticsWidgets$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link SearchAnalyticsWidgetsCommand}.
 */
export interface SearchAnalyticsWidgetsCommandInput extends SearchAnalyticsWidgetsRequest {}
/**
 * @public
 *
 * The output of {@link SearchAnalyticsWidgetsCommand}.
 */
export interface SearchAnalyticsWidgetsCommandOutput extends SearchAnalyticsWidgetsResponse, __MetadataBearer {}

/**
 * Searches for analytics widgets in the specified Connect Customer instance using search criteria and optional tag-based filters. Use
 * pagination to ensure that the operation returns quickly and successfully.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ConnectClient, SearchAnalyticsWidgetsCommand } from "@aws-sdk/client-connect"; // ES Modules import
 * // const { ConnectClient, SearchAnalyticsWidgetsCommand } = require("@aws-sdk/client-connect"); // CommonJS import
 * // import type { ConnectClientConfig } from "@aws-sdk/client-connect";
 * const config = {}; // type is ConnectClientConfig
 * const client = new ConnectClient(config);
 * const input = { // SearchAnalyticsWidgetsRequest
 *   InstanceId: "STRING_VALUE", // required
 *   NextToken: "STRING_VALUE",
 *   MaxResults: Number("int"),
 *   SearchFilter: { // AnalyticsWidgetSearchFilter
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
 *   SearchCriteria: { // AnalyticsWidgetSearchCriteria
 *     OrConditions: [ // AnalyticsWidgetSearchCriteriaList
 *       {
 *         OrConditions: [
 *           "<AnalyticsWidgetSearchCriteria>",
 *         ],
 *         AndConditions: [
 *           "<AnalyticsWidgetSearchCriteria>",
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
 *       "<AnalyticsWidgetSearchCriteria>",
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
 * const command = new SearchAnalyticsWidgetsCommand(input);
 * const response = await client.send(command);
 * // { // SearchAnalyticsWidgetsResponse
 * //   Widgets: [ // AnalyticsWidgetDefinitionList // required
 * //     { // AnalyticsWidgetDefinition
 * //       Arn: "STRING_VALUE", // required
 * //       Id: "STRING_VALUE", // required
 * //       Name: "STRING_VALUE", // required
 * //       Description: "STRING_VALUE",
 * //       Status: "PUBLISHED" || "SAVED", // required
 * //       Type: "CUSTOMER_MANAGED" || "AWS_MANAGED", // required
 * //       Category: "STRING_VALUE",
 * //       Presentation: "STRING_VALUE", // required
 * //       MetricConfiguration: { // AnalyticsWidgetMetricConfiguration
 * //         Metrics: [ // AnalyticsWidgetMetricList // required
 * //           { // AnalyticsWidgetMetric
 * //             MetricDefinition: { // AnalyticsMetricDefinition
 * //               MetricId: "STRING_VALUE",
 * //               MetricExpression: "STRING_VALUE",
 * //               MetricExpressionComponents: [ // AnalyticsMetricExpressionComponentsList
 * //                 { // AnalyticsMetricExpressionComponent
 * //                   MetricId: "STRING_VALUE",
 * //                   SegmentId: "STRING_VALUE",
 * //                   Alias: "STRING_VALUE",
 * //                   Thresholds: [ // MetricThresholdList
 * //                     { // MetricThreshold
 * //                       Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER", // required
 * //                       ThresholdValue: Number("double"), // required
 * //                       Unit: "SECONDS" || "MINUTES" || "HOURS" || "DAYS",
 * //                     },
 * //                   ],
 * //                   MetricFilters: [ // MetricFiltersV2List
 * //                     { // MetricFilterV2
 * //                       MetricFilterKey: "STRING_VALUE",
 * //                       MetricFilterValues: [ // MetricFilterValueList
 * //                         "STRING_VALUE",
 * //                       ],
 * //                       Negate: true || false,
 * //                     },
 * //                   ],
 * //                   DropLastGrouping: true || false,
 * //                 },
 * //               ],
 * //               SegmentId: "STRING_VALUE",
 * //               Alias: "STRING_VALUE",
 * //               MetricFilters: [
 * //                 {
 * //                   MetricFilterKey: "STRING_VALUE",
 * //                   MetricFilterValues: [
 * //                     "STRING_VALUE",
 * //                   ],
 * //                   Negate: true || false,
 * //                 },
 * //               ],
 * //               Thresholds: [
 * //                 {
 * //                   Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER", // required
 * //                   ThresholdValue: Number("double"), // required
 * //                   Unit: "SECONDS" || "MINUTES" || "HOURS" || "DAYS",
 * //                 },
 * //               ],
 * //             },
 * //             DisplayProperties: "STRING_VALUE",
 * //             Overrides: { // AnalyticsWidgetMetricOverrides
 * //               Name: "STRING_VALUE",
 * //             },
 * //             Visibility: "STRING_VALUE",
 * //           },
 * //         ],
 * //         DataSegments: [ // AnalyticsDataSegmentList
 * //           { // AnalyticsDataSegment
 * //             Id: "STRING_VALUE",
 * //             TimeRange: { // AnalyticsTimeRangeSegment
 * //               Start: "STRING_VALUE", // required
 * //               End: "STRING_VALUE",
 * //               Timezone: "STRING_VALUE",
 * //             },
 * //             Filters: { // AnalyticsFilterSearchCriteria
 * //               OrConditions: [ // AnalyticsFilterSearchCriteriaList
 * //                 {
 * //                   OrConditions: [
 * //                     "<AnalyticsFilterSearchCriteria>",
 * //                   ],
 * //                   AndConditions: [
 * //                     "<AnalyticsFilterSearchCriteria>",
 * //                   ],
 * //                   NumberCondition: { // AnalyticsNumberFilterCondition
 * //                     Key: "STRING_VALUE", // required
 * //                     Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER" || "GREATER_OR_EQUAL" || "BETWEEN" || "EQUAL", // required
 * //                     Values: [ // AnalyticsWidgetDoubleList // required
 * //                       Number("double"),
 * //                     ],
 * //                     FilterKeyType: "STRING_VALUE",
 * //                     Unit: "SECONDS" || "MINUTES" || "HOURS" || "DAYS",
 * //                   },
 * //                   StringCondition: { // AnalyticsStringFilterCondition
 * //                     Key: "STRING_VALUE", // required
 * //                     Comparison: "MATCHES_ANY" || "NOT_EXISTS", // required
 * //                     Values: [ // AnalyticsWidgetStringList
 * //                       "STRING_VALUE",
 * //                     ],
 * //                     FilterKeyType: "STRING_VALUE",
 * //                   },
 * //                   BooleanCondition: { // AnalyticsBooleanFilterCondition
 * //                     Key: "STRING_VALUE", // required
 * //                     Comparison: "IS_TRUE" || "IS_FALSE", // required
 * //                   },
 * //                   MetricCondition: { // AnalyticsMetricFilterCondition
 * //                     MetricAlias: "STRING_VALUE", // required
 * //                     Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER" || "GREATER_OR_EQUAL" || "EQUAL" || "NOT_APPLICABLE", // required
 * //                     Values: [
 * //                       Number("double"),
 * //                     ],
 * //                   },
 * //                   TagCondition: { // AnalyticsTagFilterCondition
 * //                     ResourceType: "STRING_VALUE", // required
 * //                     Values: [ // AnalyticsTagFilterValueList
 * //                       { // AnalyticsTagFilterValue
 * //                         Key: "STRING_VALUE", // required
 * //                         Value: "STRING_VALUE", // required
 * //                       },
 * //                     ],
 * //                   },
 * //                 },
 * //               ],
 * //               AndConditions: [
 * //                 "<AnalyticsFilterSearchCriteria>",
 * //               ],
 * //               NumberCondition: {
 * //                 Key: "STRING_VALUE", // required
 * //                 Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER" || "GREATER_OR_EQUAL" || "BETWEEN" || "EQUAL", // required
 * //                 Values: [ // required
 * //                   Number("double"),
 * //                 ],
 * //                 FilterKeyType: "STRING_VALUE",
 * //                 Unit: "SECONDS" || "MINUTES" || "HOURS" || "DAYS",
 * //               },
 * //               StringCondition: {
 * //                 Key: "STRING_VALUE", // required
 * //                 Comparison: "MATCHES_ANY" || "NOT_EXISTS", // required
 * //                 Values: [
 * //                   "STRING_VALUE",
 * //                 ],
 * //                 FilterKeyType: "STRING_VALUE",
 * //               },
 * //               BooleanCondition: {
 * //                 Key: "STRING_VALUE", // required
 * //                 Comparison: "IS_TRUE" || "IS_FALSE", // required
 * //               },
 * //               MetricCondition: {
 * //                 MetricAlias: "STRING_VALUE", // required
 * //                 Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER" || "GREATER_OR_EQUAL" || "EQUAL" || "NOT_APPLICABLE", // required
 * //                 Values: [
 * //                   Number("double"),
 * //                 ],
 * //               },
 * //               TagCondition: {
 * //                 ResourceType: "STRING_VALUE", // required
 * //                 Values: [
 * //                   {
 * //                     Key: "STRING_VALUE", // required
 * //                     Value: "STRING_VALUE", // required
 * //                   },
 * //                 ],
 * //               },
 * //             },
 * //           },
 * //         ],
 * //         Groupings: [ // AnalyticsWidgetGroupingList
 * //           { // AnalyticsWidgetGrouping
 * //             Id: "STRING_VALUE",
 * //             DisplayProperties: "STRING_VALUE",
 * //           },
 * //         ],
 * //         SortOrder: { // AnalyticsWidgetSortOrder
 * //           MetricAlias: "STRING_VALUE",
 * //           Direction: "ASC" || "DESC",
 * //         },
 * //         Filters: "<AnalyticsFilterSearchCriteria>",
 * //         DefaultResourceType: "STRING_VALUE",
 * //       },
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
 * //       TemplateType: "STRING_VALUE",
 * //       TemplateVersion: Number("int"),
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
 * @param SearchAnalyticsWidgetsCommandInput - {@link SearchAnalyticsWidgetsCommandInput}
 * @returns {@link SearchAnalyticsWidgetsCommandOutput}
 * @see {@link SearchAnalyticsWidgetsCommandInput} for command's `input` shape.
 * @see {@link SearchAnalyticsWidgetsCommandOutput} for command's `response` shape.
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
export class SearchAnalyticsWidgetsCommand extends command<SearchAnalyticsWidgetsCommandInput, SearchAnalyticsWidgetsCommandOutput>(
  _ep0,
  _mw0,
  "SearchAnalyticsWidgets",
  SearchAnalyticsWidgets$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: SearchAnalyticsWidgetsRequest;
      output: SearchAnalyticsWidgetsResponse;
    };
    sdk: {
      input: SearchAnalyticsWidgetsCommandInput;
      output: SearchAnalyticsWidgetsCommandOutput;
    };
  };
}
