// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { SearchMetricsResponse } from "../models/models_3";
import type { SearchMetricsRequest } from "../models/models_4";
import { SearchMetrics$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link SearchMetricsCommand}.
 */
export interface SearchMetricsCommandInput extends SearchMetricsRequest {}
/**
 * @public
 *
 * The output of {@link SearchMetricsCommand}.
 */
export interface SearchMetricsCommandOutput extends SearchMetricsResponse, __MetadataBearer {}

/**
 * Searches for metrics in the specified Connect Customer instance using search criteria and optional tag-based filters. Use pagination to
 * ensure that the operation returns quickly and successfully.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ConnectClient, SearchMetricsCommand } from "@aws-sdk/client-connect"; // ES Modules import
 * // const { ConnectClient, SearchMetricsCommand } = require("@aws-sdk/client-connect"); // CommonJS import
 * // import type { ConnectClientConfig } from "@aws-sdk/client-connect";
 * const config = {}; // type is ConnectClientConfig
 * const client = new ConnectClient(config);
 * const input = { // SearchMetricsRequest
 *   InstanceId: "STRING_VALUE", // required
 *   NextToken: "STRING_VALUE",
 *   MaxResults: Number("int"),
 *   SearchFilter: { // MetricSearchFilter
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
 *   SearchCriteria: { // MetricSearchCriteria
 *     OrConditions: [ // MetricSearchConditionList
 *       {
 *         OrConditions: [
 *           "<MetricSearchCriteria>",
 *         ],
 *         AndConditions: [
 *           "<MetricSearchCriteria>",
 *         ],
 *         StringCondition: { // StringCondition
 *           FieldName: "STRING_VALUE",
 *           Value: "STRING_VALUE",
 *           ComparisonType: "STARTS_WITH" || "CONTAINS" || "EXACT" || "RELEVANCE",
 *         },
 *         BooleanCondition: { // BooleanCondition
 *           FieldName: "STRING_VALUE",
 *           ComparisonType: "IS_TRUE" || "IS_FALSE",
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
 *       "<MetricSearchCriteria>",
 *     ],
 *     StringCondition: {
 *       FieldName: "STRING_VALUE",
 *       Value: "STRING_VALUE",
 *       ComparisonType: "STARTS_WITH" || "CONTAINS" || "EXACT" || "RELEVANCE",
 *     },
 *     BooleanCondition: {
 *       FieldName: "STRING_VALUE",
 *       ComparisonType: "IS_TRUE" || "IS_FALSE",
 *     },
 *     DateTimeCondition: {
 *       FieldName: "STRING_VALUE",
 *       MinValue: "STRING_VALUE",
 *       MaxValue: "STRING_VALUE",
 *       ComparisonType: "GREATER_THAN" || "LESS_THAN" || "GREATER_THAN_OR_EQUAL_TO" || "LESS_THAN_OR_EQUAL_TO" || "EQUAL_TO" || "RANGE",
 *     },
 *   },
 * };
 * const command = new SearchMetricsCommand(input);
 * const response = await client.send(command);
 * // { // SearchMetricsResponse
 * //   Metrics: [ // MetricSearchSummaryList
 * //     { // MetricDefinition
 * //       Arn: "STRING_VALUE", // required
 * //       Id: "STRING_VALUE", // required
 * //       Name: "STRING_VALUE", // required
 * //       Description: "STRING_VALUE",
 * //       MetricCalculation: { // MetricCalculation
 * //         CalculationComponents: [ // CalculationComponentList // required
 * //           { // CalculationComponent
 * //             Alias: "STRING_VALUE", // required
 * //             MetricName: "STRING_VALUE",
 * //             MetricId: "STRING_VALUE",
 * //             MetricFilters: [ // MetricFilterList
 * //               { // MetricFilter
 * //                 MetricFilterKey: "STRING_VALUE", // required
 * //                 Negate: true || false,
 * //                 NumberCondition: { // MetricFilterNumberCondition
 * //                   Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER" || "GREATER_OR_EQUAL", // required
 * //                   Values: [ // NumberValueList // required
 * //                     Number("double"),
 * //                   ],
 * //                 },
 * //                 StringCondition: { // MetricFilterStringCondition
 * //                   Comparison: "MATCHES_ANY" || "MATCHES_NONE", // required
 * //                   Values: [ // StringValueList // required
 * //                     "STRING_VALUE",
 * //                   ],
 * //                 },
 * //                 BooleanCondition: { // MetricFilterBooleanCondition
 * //                   Comparison: "IS_TRUE" || "IS_FALSE", // required
 * //                 },
 * //               },
 * //             ],
 * //           },
 * //         ],
 * //         Calculation: "STRING_VALUE", // required
 * //       },
 * //       CreationMethod: "SERVICE_LEVEL_BUILDER" || "METRIC_BUILDER",
 * //       Status: "PUBLISHED" || "SAVED",
 * //       Type: "AWS_MANAGED" || "CUSTOMER_MANAGED", // required
 * //       Unit: "INTEGER" || "DOUBLE" || "PERCENT" || "SECONDS", // required
 * //       PositiveTrendIndicator: "POSITIVE" || "NEGATIVE" || "NEUTRAL",
 * //       Groupings: [ // MetricGroupingList // required
 * //         "STRING_VALUE",
 * //       ],
 * //       Filters: [ // AvailableFilterList // required
 * //         { // AvailableFilter
 * //           Id: "STRING_VALUE",
 * //           Type: "METRIC_LEVEL" || "RESOURCE_LEVEL",
 * //         },
 * //       ],
 * //       EffectiveTime: new Date("TIMESTAMP"),
 * //       RefreshRate: Number("long"),
 * //       Category: "STRING_VALUE", // required
 * //       SupportedStats: [ // SupportedStatsList
 * //         "STRING_VALUE",
 * //       ],
 * //       DefaultStat: "STRING_VALUE",
 * //       SupportsPreaggregateCalculation: true || false, // required
 * //       SupportsCustomCalculation: true || false, // required
 * //       PrimaryEventSource: "STRING_VALUE",
 * //       RelatedEventSources: [ // RelatedEventSourceList
 * //         { // RelatedEventSource
 * //           Alias: "STRING_VALUE", // required
 * //           ParentAlias: "STRING_VALUE",
 * //           Relationship: "STRING_VALUE", // required
 * //           RelationshipCardinality: "TO_ONE" || "TO_MANY",
 * //           Conditions: [ // RelatedEventSourceConditionList
 * //             { // RelatedEventSourceCondition
 * //               Attribute: "STRING_VALUE", // required
 * //               Condition: { // RelatedEventSourceAttributeCondition Union: only one key present
 * //                 NumberCondition: {
 * //                   Comparison: "LESSER" || "LESSER_OR_EQUAL" || "GREATER" || "GREATER_OR_EQUAL", // required
 * //                   Values: [ // required
 * //                     Number("double"),
 * //                   ],
 * //                 },
 * //                 StringCondition: {
 * //                   Comparison: "MATCHES_ANY" || "MATCHES_NONE", // required
 * //                   Values: [ // required
 * //                     "STRING_VALUE",
 * //                   ],
 * //                 },
 * //                 BooleanCondition: {
 * //                   Comparison: "IS_TRUE" || "IS_FALSE", // required
 * //                 },
 * //               },
 * //             },
 * //           ],
 * //           RelationshipCardinalityReduction: { // RelationshipCardinalityReduction Union: only one key present
 * //             SingleEventSelection: { // SingleEventSelection
 * //               SelectedPosition: "FIRST" || "LAST", // required
 * //               PositionAttribute: "STRING_VALUE",
 * //             },
 * //             AggregateReduction: { // AggregateReduction
 * //               Aggregates: [ // EventAggregateList // required
 * //                 { // EventAggregate
 * //                   MetricName: "STRING_VALUE", // required
 * //                   Alias: "STRING_VALUE", // required
 * //                   Stat: "STRING_VALUE", // required
 * //                 },
 * //               ],
 * //             },
 * //           },
 * //         },
 * //       ],
 * //       PrimaryEventSourceEffectiveTimestampType: "STRING_VALUE",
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
 * @param SearchMetricsCommandInput - {@link SearchMetricsCommandInput}
 * @returns {@link SearchMetricsCommandOutput}
 * @see {@link SearchMetricsCommandInput} for command's `input` shape.
 * @see {@link SearchMetricsCommandOutput} for command's `response` shape.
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
export class SearchMetricsCommand extends command<SearchMetricsCommandInput, SearchMetricsCommandOutput>(
  _ep0,
  _mw0,
  "SearchMetrics",
  SearchMetrics$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: SearchMetricsRequest;
      output: SearchMetricsResponse;
    };
    sdk: {
      input: SearchMetricsCommandInput;
      output: SearchMetricsCommandOutput;
    };
  };
}
