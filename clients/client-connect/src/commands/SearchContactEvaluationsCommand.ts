// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { SearchContactEvaluationsResponse } from "../models/models_3";
import type { SearchContactEvaluationsRequest } from "../models/models_4";
import { SearchContactEvaluations$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link SearchContactEvaluationsCommand}.
 */
export interface SearchContactEvaluationsCommandInput extends SearchContactEvaluationsRequest {}
/**
 * @public
 *
 * The output of {@link SearchContactEvaluationsCommand}.
 */
export interface SearchContactEvaluationsCommandOutput extends SearchContactEvaluationsResponse, __MetadataBearer {}

/**
 * Searches contact evaluations in a Connect Customer instance, with optional filtering.
 *
 * **Use cases**
 *
 * Following are common uses cases for this API:
 *
 * - Find contact evaluations by using specific search criteria.
 * - Find contact evaluations that are tagged with a specific set of tags.
 *
 * **Important things to know**
 *
 * - A Search operation, unlike a List operation, takes time to index changes to resource (create, update or delete). If you don't see
 *   updated information for recently changed contact evaluations, try calling the API again in a few seconds.
 *
 * **Endpoints**: See [Connect Customer endpoints and quotas](https://docs.aws.amazon.com/general/latest/gr/connect_region.html).
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ConnectClient, SearchContactEvaluationsCommand } from "@aws-sdk/client-connect"; // ES Modules import
 * // const { ConnectClient, SearchContactEvaluationsCommand } = require("@aws-sdk/client-connect"); // CommonJS import
 * // import type { ConnectClientConfig } from "@aws-sdk/client-connect";
 * const config = {}; // type is ConnectClientConfig
 * const client = new ConnectClient(config);
 * const input = { // SearchContactEvaluationsRequest
 *   InstanceId: "STRING_VALUE", // required
 *   NextToken: "STRING_VALUE",
 *   MaxResults: Number("int"),
 *   SearchCriteria: { // EvaluationSearchCriteria
 *     OrConditions: [ // EvaluationSearchConditionList
 *       {
 *         OrConditions: [
 *           "<EvaluationSearchCriteria>",
 *         ],
 *         AndConditions: [
 *           "<EvaluationSearchCriteria>",
 *         ],
 *         StringCondition: { // StringCondition
 *           FieldName: "STRING_VALUE",
 *           Value: "STRING_VALUE",
 *           ComparisonType: "STARTS_WITH" || "CONTAINS" || "EXACT" || "RELEVANCE",
 *         },
 *         NumberCondition: { // NumberCondition
 *           FieldName: "STRING_VALUE",
 *           MinValue: Number("int"),
 *           MaxValue: Number("int"),
 *           ComparisonType: "GREATER_OR_EQUAL" || "GREATER" || "LESSER_OR_EQUAL" || "LESSER" || "EQUAL" || "NOT_EQUAL" || "RANGE",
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
 *         DecimalCondition: { // DecimalCondition
 *           FieldName: "STRING_VALUE",
 *           MinValue: Number("double"),
 *           MaxValue: Number("double"),
 *           ComparisonType: "GREATER_OR_EQUAL" || "GREATER" || "LESSER_OR_EQUAL" || "LESSER" || "EQUAL" || "NOT_EQUAL" || "RANGE",
 *         },
 *       },
 *     ],
 *     AndConditions: [
 *       "<EvaluationSearchCriteria>",
 *     ],
 *     StringCondition: {
 *       FieldName: "STRING_VALUE",
 *       Value: "STRING_VALUE",
 *       ComparisonType: "STARTS_WITH" || "CONTAINS" || "EXACT" || "RELEVANCE",
 *     },
 *     NumberCondition: {
 *       FieldName: "STRING_VALUE",
 *       MinValue: Number("int"),
 *       MaxValue: Number("int"),
 *       ComparisonType: "GREATER_OR_EQUAL" || "GREATER" || "LESSER_OR_EQUAL" || "LESSER" || "EQUAL" || "NOT_EQUAL" || "RANGE",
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
 *     DecimalCondition: {
 *       FieldName: "STRING_VALUE",
 *       MinValue: Number("double"),
 *       MaxValue: Number("double"),
 *       ComparisonType: "GREATER_OR_EQUAL" || "GREATER" || "LESSER_OR_EQUAL" || "LESSER" || "EQUAL" || "NOT_EQUAL" || "RANGE",
 *     },
 *   },
 *   SearchFilter: { // EvaluationSearchFilter
 *     AttributeFilter: { // ControlPlaneAttributeFilter
 *       OrConditions: [ // CommonAttributeOrConditionList
 *         { // CommonAttributeAndCondition
 *           TagConditions: [ // TagAndConditionList
 *             { // TagCondition
 *               TagKey: "STRING_VALUE",
 *               TagValue: "STRING_VALUE",
 *             },
 *           ],
 *         },
 *       ],
 *       AndCondition: {
 *         TagConditions: [
 *           {
 *             TagKey: "STRING_VALUE",
 *             TagValue: "STRING_VALUE",
 *           },
 *         ],
 *       },
 *       TagCondition: "<TagCondition>",
 *     },
 *     ContactEvaluationAttributeFilter: { // ContactEvaluationAttributeFilter
 *       OrConditions: [ // ContactEvaluationAttributeOrConditionList
 *         { // ContactEvaluationAttributeAndCondition
 *           TagConditions: [
 *             "<TagCondition>",
 *           ],
 *           AttributeConditions: [ // ContactEvaluationAttributeConditionList
 *             { // ContactEvaluationAttributeCondition
 *               AttributeKey: "ContactAgentId",
 *               AttributeValue: { // ContactEvaluationAttributeValue
 *                 StringValue: "STRING_VALUE",
 *               },
 *               ComparisonType: "EXACT",
 *             },
 *           ],
 *         },
 *       ],
 *       AndCondition: {
 *         TagConditions: [
 *           "<TagCondition>",
 *         ],
 *         AttributeConditions: [
 *           {
 *             AttributeKey: "ContactAgentId",
 *             AttributeValue: {
 *               StringValue: "STRING_VALUE",
 *             },
 *             ComparisonType: "EXACT",
 *           },
 *         ],
 *       },
 *       TagCondition: "<TagCondition>",
 *       ContactEvaluationAttributeCondition: "<ContactEvaluationAttributeCondition>",
 *     },
 *   },
 * };
 * const command = new SearchContactEvaluationsCommand(input);
 * const response = await client.send(command);
 * // { // SearchContactEvaluationsResponse
 * //   EvaluationSearchSummaryList: [ // EvaluationSearchSummaryList
 * //     { // EvaluationSearchSummary
 * //       EvaluationId: "STRING_VALUE", // required
 * //       EvaluationArn: "STRING_VALUE", // required
 * //       EvaluationFormId: "STRING_VALUE",
 * //       EvaluationFormVersion: Number("int"), // required
 * //       EvaluationFormTitle: "STRING_VALUE",
 * //       Metadata: { // EvaluationSearchMetadata
 * //         ContactId: "STRING_VALUE", // required
 * //         EvaluatorArn: "STRING_VALUE", // required
 * //         ContactAgentId: "STRING_VALUE",
 * //         CalibrationSessionId: "STRING_VALUE",
 * //         ScorePercentage: Number("double"),
 * //         ScoreAutomaticFail: true || false,
 * //         ScoreNotApplicable: true || false,
 * //         AutoEvaluationEnabled: true || false,
 * //         AutoEvaluationStatus: "IN_PROGRESS" || "FAILED" || "SUCCEEDED",
 * //         AcknowledgedTime: new Date("TIMESTAMP"),
 * //         AcknowledgedBy: "STRING_VALUE",
 * //         AcknowledgerComment: "STRING_VALUE",
 * //         SamplingJobId: "STRING_VALUE",
 * //         ReviewId: "STRING_VALUE",
 * //         ContactParticipantRole: "AGENT" || "SYSTEM" || "CUSTOM_BOT" || "CUSTOMER" || "LEX_BOT" || "AI_AGENT",
 * //         ContactParticipantId: "STRING_VALUE",
 * //         EarnedPoints: Number("int"),
 * //         MaxBasePoint: Number("int"),
 * //         PerformanceCategory: "NEEDS_IMPROVEMENT" || "EXCEEDS_EXPECTATIONS",
 * //       },
 * //       Status: "DRAFT" || "SUBMITTED" || "REVIEW_REQUESTED" || "UNDER_REVIEW", // required
 * //       EvaluationType: "STANDARD" || "CALIBRATION",
 * //       CreatedTime: new Date("TIMESTAMP"), // required
 * //       LastModifiedTime: new Date("TIMESTAMP"), // required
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
 * @param SearchContactEvaluationsCommandInput - {@link SearchContactEvaluationsCommandInput}
 * @returns {@link SearchContactEvaluationsCommandOutput}
 * @see {@link SearchContactEvaluationsCommandInput} for command's `input` shape.
 * @see {@link SearchContactEvaluationsCommandOutput} for command's `response` shape.
 * @see {@link ConnectClientResolvedConfig | config} for ConnectClient's `config` shape.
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
export class SearchContactEvaluationsCommand extends command<SearchContactEvaluationsCommandInput, SearchContactEvaluationsCommandOutput>(
  _ep0,
  _mw0,
  "SearchContactEvaluations",
  SearchContactEvaluations$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: SearchContactEvaluationsRequest;
      output: SearchContactEvaluationsResponse;
    };
    sdk: {
      input: SearchContactEvaluationsCommandInput;
      output: SearchContactEvaluationsCommandOutput;
    };
  };
}
