// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DescribeContactEvaluationRequest } from "../models/models_1";
import type { DescribeContactEvaluationResponse } from "../models/models_4";
import { DescribeContactEvaluation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeContactEvaluationCommand}.
 */
export interface DescribeContactEvaluationCommandInput extends DescribeContactEvaluationRequest {}
/**
 * @public
 *
 * The output of {@link DescribeContactEvaluationCommand}.
 */
export interface DescribeContactEvaluationCommandOutput extends DescribeContactEvaluationResponse, __MetadataBearer {}

/**
 * <p>Describes a contact evaluation in the specified Connect Customer instance.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ConnectClient, DescribeContactEvaluationCommand } from "@aws-sdk/client-connect"; // ES Modules import
 * // const { ConnectClient, DescribeContactEvaluationCommand } = require("@aws-sdk/client-connect"); // CommonJS import
 * // import type { ConnectClientConfig } from "@aws-sdk/client-connect";
 * const config = {}; // type is ConnectClientConfig
 * const client = new ConnectClient(config);
 * const input = { // DescribeContactEvaluationRequest
 *   InstanceId: "STRING_VALUE", // required
 *   EvaluationId: "STRING_VALUE", // required
 * };
 * const command = new DescribeContactEvaluationCommand(input);
 * const response = await client.send(command);
 * // { // DescribeContactEvaluationResponse
 * //   Evaluation: { // Evaluation
 * //     EvaluationId: "STRING_VALUE", // required
 * //     EvaluationArn: "STRING_VALUE", // required
 * //     Metadata: { // EvaluationMetadata
 * //       ContactId: "STRING_VALUE", // required
 * //       EvaluatorArn: "STRING_VALUE", // required
 * //       ContactAgentId: "STRING_VALUE",
 * //       CalibrationSessionId: "STRING_VALUE",
 * //       Score: { // EvaluationScore
 * //         Percentage: Number("double"),
 * //         NotApplicable: true || false,
 * //         AutomaticFail: true || false,
 * //         AppliedWeight: Number("double"),
 * //         EarnedPoints: Number("int"),
 * //         MaxBasePoint: Number("int"),
 * //         PerformanceCategory: "NEEDS_IMPROVEMENT" || "EXCEEDS_EXPECTATIONS",
 * //       },
 * //       AutoEvaluation: { // AutoEvaluationDetails
 * //         AutoEvaluationEnabled: true || false, // required
 * //         AutoEvaluationStatus: "IN_PROGRESS" || "FAILED" || "SUCCEEDED",
 * //       },
 * //       Acknowledgement: { // EvaluationAcknowledgement
 * //         AcknowledgedTime: new Date("TIMESTAMP"), // required
 * //         AcknowledgedBy: "STRING_VALUE", // required
 * //         AcknowledgerComment: "STRING_VALUE",
 * //       },
 * //       Review: { // EvaluationReviewMetadata
 * //         ReviewId: "STRING_VALUE",
 * //         RequestedTime: new Date("TIMESTAMP"),
 * //         RequestedBy: "STRING_VALUE",
 * //         CreatedTime: new Date("TIMESTAMP"),
 * //         CreatedBy: "STRING_VALUE",
 * //         ReviewRequestComments: [ // EvaluationReviewRequestCommentList // required
 * //           { // EvaluationReviewRequestComment
 * //             Comment: "STRING_VALUE",
 * //             CreatedTime: new Date("TIMESTAMP"),
 * //             CreatedBy: "STRING_VALUE",
 * //           },
 * //         ],
 * //       },
 * //       ContactParticipant: { // EvaluationContactParticipant
 * //         ContactParticipantRole: "AGENT" || "SYSTEM" || "CUSTOM_BOT" || "CUSTOMER" || "LEX_BOT" || "AI_AGENT",
 * //         ContactParticipantId: "STRING_VALUE",
 * //       },
 * //       SamplingJobId: "STRING_VALUE",
 * //     },
 * //     Answers: { // EvaluationAnswersOutputMap // required
 * //       "<keys>": { // EvaluationAnswerOutput
 * //         Value: { // EvaluationAnswerData Union: only one key present
 * //           StringValue: "STRING_VALUE",
 * //           NumericValue: Number("double"),
 * //           StringValues: [ // EvaluationAnswerDataStringValueList
 * //             "STRING_VALUE",
 * //           ],
 * //           DateTimeValue: "STRING_VALUE",
 * //           NotApplicable: true || false,
 * //         },
 * //         SystemSuggestedValue: {//  Union: only one key present
 * //           StringValue: "STRING_VALUE",
 * //           NumericValue: Number("double"),
 * //           StringValues: [
 * //             "STRING_VALUE",
 * //           ],
 * //           DateTimeValue: "STRING_VALUE",
 * //           NotApplicable: true || false,
 * //         },
 * //         SuggestedAnswers: [ // EvaluationSuggestedAnswersList
 * //           { // EvaluationSuggestedAnswer
 * //             Value: {//  Union: only one key present
 * //               StringValue: "STRING_VALUE",
 * //               NumericValue: Number("double"),
 * //               StringValues: [
 * //                 "STRING_VALUE",
 * //               ],
 * //               DateTimeValue: "STRING_VALUE",
 * //               NotApplicable: true || false,
 * //             },
 * //             Status: "IN_PROGRESS" || "FAILED" || "SUCCEEDED", // required
 * //             Input: { // EvaluationQuestionInputDetails
 * //               TranscriptType: "RAW" || "REDACTED",
 * //             },
 * //             AnalysisType: "CONTACT_LENS_DATA" || "GEN_AI" || "CONDITION", // required
 * //             AnalysisDetails: { // EvaluationQuestionAnswerAnalysisDetails Union: only one key present
 * //               GenAI: { // EvaluationGenAIAnswerAnalysisDetails
 * //                 Justification: "STRING_VALUE",
 * //                 PointsOfInterest: [ // EvaluationTranscriptPointsOfInterest
 * //                   { // EvaluationTranscriptPointOfInterest
 * //                     MillisecondOffsets: { // EvaluationSuggestedAnswerTranscriptMillisecondOffsets
 * //                       BeginOffsetMillis: Number("int"), // required
 * //                     },
 * //                     TranscriptSegment: "STRING_VALUE",
 * //                   },
 * //                 ],
 * //               },
 * //               ContactLens: { // EvaluationContactLensAnswerAnalysisDetails
 * //                 MatchedRuleCategories: [ // EvaluationAutomationRuleCategoryList
 * //                   { // EvaluationAutomationRuleCategory
 * //                     Category: "STRING_VALUE", // required
 * //                     Condition: "PRESENT" || "NOT_PRESENT", // required
 * //                     PointsOfInterest: [
 * //                       {
 * //                         MillisecondOffsets: {
 * //                           BeginOffsetMillis: Number("int"), // required
 * //                         },
 * //                         TranscriptSegment: "STRING_VALUE",
 * //                       },
 * //                     ],
 * //                   },
 * //                 ],
 * //               },
 * //             },
 * //           },
 * //         ],
 * //       },
 * //     },
 * //     Notes: { // EvaluationNotesMap // required
 * //       "<keys>": { // EvaluationNote
 * //         Value: "STRING_VALUE",
 * //       },
 * //     },
 * //     Status: "DRAFT" || "SUBMITTED" || "REVIEW_REQUESTED" || "UNDER_REVIEW", // required
 * //     Scores: { // EvaluationScoresMap
 * //       "<keys>": {
 * //         Percentage: Number("double"),
 * //         NotApplicable: true || false,
 * //         AutomaticFail: true || false,
 * //         AppliedWeight: Number("double"),
 * //         EarnedPoints: Number("int"),
 * //         MaxBasePoint: Number("int"),
 * //         PerformanceCategory: "NEEDS_IMPROVEMENT" || "EXCEEDS_EXPECTATIONS",
 * //       },
 * //     },
 * //     CreatedTime: new Date("TIMESTAMP"), // required
 * //     LastModifiedTime: new Date("TIMESTAMP"), // required
 * //     EvaluationType: "STANDARD" || "CALIBRATION",
 * //     Tags: { // TagMap
 * //       "<keys>": "STRING_VALUE",
 * //     },
 * //     ItemEnablementStatus: { // EvaluationEnablementStatusMap
 * //       "<keys>": "ENABLED" || "DISABLED",
 * //     },
 * //     SourceResolutionStatus: "PENDING" || "RESOLVED" || "FAILED",
 * //     SourceValues: [ // EvaluationResolvedSourceList
 * //       { // EvaluationResolvedSource
 * //         Source: { // EvaluationFormItemEnablementSource
 * //           Type: "QUESTION_REF_ID" || "CONTACT" || "EVALUATION_METADATA" || "FORM_METADATA" || "AI_METRICS", // required
 * //           RefId: "STRING_VALUE",
 * //           ContactField: "CATEGORIES" || "AGENT_ARN" || "QUEUE_ARN" || "ROUTING_PROFILE_ARN" || "CHANNEL" || "INITIATION_METHOD" || "IS_QUEUED" || "OVERALL_CUSTOMER_SENTIMENT_SCORE" || "OVERALL_AGENT_SENTIMENT_SCORE" || "CUSTOMER_SENTIMENT_SCORE_WITHOUT_AGENT" || "CUSTOMER_SENTIMENT_SCORE_WITH_AGENT" || "NON_TALK_TIME" || "NON_TALK_TIME_PERCENTAGE" || "NUMBER_OF_INTERRUPTIONS" || "CONTACT_DURATION" || "AGENT_INTERACTION_DURATION" || "CUSTOMER_HOLD_TIME" || "LONGEST_HOLD_DURATION" || "NUMBER_OF_HOLDS" || "AGENT_INTERACTION_AND_HOLD_DURATION" || "RECORDING_MEDIA_STREAM_TYPES",
 * //           ContactAttributeKey: "STRING_VALUE",
 * //           SegmentAttributeKey: "STRING_VALUE",
 * //           EvaluationMetadataField: "EVALUATION_TYPE",
 * //           AiMetricsField: "AI_SESSION_IS_HANDED_OFF" || "AI_SESSION_SELF_SERVICE_DURATION" || "AI_SESSION_GOAL_SUCCESS_RATE" || "AI_SESSION_COMPLETENESS_SCORE" || "AI_SESSION_FAITHFULNESS_SCORE" || "AI_AGENT_MAX_PROMPT_LATENCY" || "AI_AGENT_INVOCATION_SUCCESS" || "AI_AGENT_GOAL_SUCCESS" || "AI_TOOL_MAX_LATENCY" || "AI_TOOL_SELECTION_ACCURACY" || "AI_TOOL_PARAMETER_ACCURACY" || "AI_TOOL_UTILIZATION_ACCURACY",
 * //         },
 * //         Status: "PENDING" || "RESOLVED" || "FAILED", // required
 * //         Values: [ // EvaluationResolvedSourceValueList
 * //           { // EvaluationFormItemEnablementSourceValue
 * //             Type: "OPTION_REF_ID" || "STRING_VALUE" || "NUMERIC_VALUE" || "BOOLEAN_VALUE" || "DATETIME_VALUE", // required
 * //             RefId: "STRING_VALUE",
 * //             StringValue: "STRING_VALUE",
 * //             NumericValue: Number("double"),
 * //             BooleanValue: true || false,
 * //             DateTimeValue: new Date("TIMESTAMP"),
 * //           },
 * //         ],
 * //       },
 * //     ],
 * //   },
 * //   EvaluationForm: { // EvaluationFormContent
 * //     EvaluationFormVersion: Number("int"), // required
 * //     EvaluationFormId: "STRING_VALUE", // required
 * //     EvaluationFormArn: "STRING_VALUE", // required
 * //     Title: "STRING_VALUE", // required
 * //     Description: "STRING_VALUE",
 * //     Items: [ // EvaluationFormItemsList // required
 * //       { // EvaluationFormItem Union: only one key present
 * //         Section: { // EvaluationFormSection
 * //           Title: "STRING_VALUE", // required
 * //           RefId: "STRING_VALUE", // required
 * //           Instructions: "STRING_VALUE",
 * //           Items: [ // required
 * //             {//  Union: only one key present
 * //               Section: {
 * //                 Title: "STRING_VALUE", // required
 * //                 RefId: "STRING_VALUE", // required
 * //                 Instructions: "STRING_VALUE",
 * //                 Items: "<EvaluationFormItemsList>", // required
 * //                 Weight: Number("double"),
 * //                 IsExcludedFromScoring: true || false,
 * //                 ScoreThresholds: [ // EvaluationFormScoreThresholdList
 * //                   { // EvaluationFormScoreThreshold
 * //                     PerformanceCategory: "NEEDS_IMPROVEMENT" || "EXCEEDS_EXPECTATIONS", // required
 * //                     MinScorePercentage: Number("double"),
 * //                     MaxScorePercentage: Number("double"),
 * //                   },
 * //                 ],
 * //                 Enablement: { // EvaluationFormItemEnablementConfiguration
 * //                   Condition: { // EvaluationFormItemEnablementCondition
 * //                     Operands: [ // EvaluationFormItemEnablementConditionOperandList // required
 * //                       { // EvaluationFormItemEnablementConditionOperand Union: only one key present
 * //                         Expression: { // EvaluationFormItemEnablementExpression
 * //                           Source: {
 * //                             Type: "QUESTION_REF_ID" || "CONTACT" || "EVALUATION_METADATA" || "FORM_METADATA" || "AI_METRICS", // required
 * //                             RefId: "STRING_VALUE",
 * //                             ContactField: "CATEGORIES" || "AGENT_ARN" || "QUEUE_ARN" || "ROUTING_PROFILE_ARN" || "CHANNEL" || "INITIATION_METHOD" || "IS_QUEUED" || "OVERALL_CUSTOMER_SENTIMENT_SCORE" || "OVERALL_AGENT_SENTIMENT_SCORE" || "CUSTOMER_SENTIMENT_SCORE_WITHOUT_AGENT" || "CUSTOMER_SENTIMENT_SCORE_WITH_AGENT" || "NON_TALK_TIME" || "NON_TALK_TIME_PERCENTAGE" || "NUMBER_OF_INTERRUPTIONS" || "CONTACT_DURATION" || "AGENT_INTERACTION_DURATION" || "CUSTOMER_HOLD_TIME" || "LONGEST_HOLD_DURATION" || "NUMBER_OF_HOLDS" || "AGENT_INTERACTION_AND_HOLD_DURATION" || "RECORDING_MEDIA_STREAM_TYPES",
 * //                             ContactAttributeKey: "STRING_VALUE",
 * //                             SegmentAttributeKey: "STRING_VALUE",
 * //                             EvaluationMetadataField: "EVALUATION_TYPE",
 * //                             AiMetricsField: "AI_SESSION_IS_HANDED_OFF" || "AI_SESSION_SELF_SERVICE_DURATION" || "AI_SESSION_GOAL_SUCCESS_RATE" || "AI_SESSION_COMPLETENESS_SCORE" || "AI_SESSION_FAITHFULNESS_SCORE" || "AI_AGENT_MAX_PROMPT_LATENCY" || "AI_AGENT_INVOCATION_SUCCESS" || "AI_AGENT_GOAL_SUCCESS" || "AI_TOOL_MAX_LATENCY" || "AI_TOOL_SELECTION_ACCURACY" || "AI_TOOL_PARAMETER_ACCURACY" || "AI_TOOL_UTILIZATION_ACCURACY",
 * //                           },
 * //                           Values: [ // EvaluationFormItemEnablementSourceValueList // required
 * //                             {
 * //                               Type: "OPTION_REF_ID" || "STRING_VALUE" || "NUMERIC_VALUE" || "BOOLEAN_VALUE" || "DATETIME_VALUE", // required
 * //                               RefId: "STRING_VALUE",
 * //                               StringValue: "STRING_VALUE",
 * //                               NumericValue: Number("double"),
 * //                               BooleanValue: true || false,
 * //                               DateTimeValue: new Date("TIMESTAMP"),
 * //                             },
 * //                           ],
 * //                           Comparator: "IN" || "NOT_IN" || "ALL_IN" || "EXACT" || "GREATER_THAN" || "LESS_THAN" || "GREATER_THAN_OR_EQUAL_TO" || "LESS_THAN_OR_EQUAL_TO" || "EQUAL_TO" || "NOT_EQUAL_TO", // required
 * //                         },
 * //                         Condition: {
 * //                           Operands: [ // required
 * //                             {//  Union: only one key present
 * //                               Expression: {
 * //                                 Source: "<EvaluationFormItemEnablementSource>", // required
 * //                                 Values: [ // required
 * //                                   "<EvaluationFormItemEnablementSourceValue>",
 * //                                 ],
 * //                                 Comparator: "IN" || "NOT_IN" || "ALL_IN" || "EXACT" || "GREATER_THAN" || "LESS_THAN" || "GREATER_THAN_OR_EQUAL_TO" || "LESS_THAN_OR_EQUAL_TO" || "EQUAL_TO" || "NOT_EQUAL_TO", // required
 * //                               },
 * //                               Condition: "<EvaluationFormItemEnablementCondition>",
 * //                             },
 * //                           ],
 * //                           Operator: "OR" || "AND",
 * //                         },
 * //                       },
 * //                     ],
 * //                     Operator: "OR" || "AND",
 * //                   },
 * //                   Action: "DISABLE" || "ENABLE", // required
 * //                   DefaultAction: "DISABLE" || "ENABLE",
 * //                 },
 * //               },
 * //               Question: { // EvaluationFormQuestion
 * //                 Title: "STRING_VALUE", // required
 * //                 Instructions: "STRING_VALUE",
 * //                 RefId: "STRING_VALUE", // required
 * //                 NotApplicableEnabled: true || false,
 * //                 QuestionType: "TEXT" || "SINGLESELECT" || "NUMERIC" || "MULTISELECT" || "DATETIME", // required
 * //                 QuestionTypeProperties: { // EvaluationFormQuestionTypeProperties Union: only one key present
 * //                   Numeric: { // EvaluationFormNumericQuestionProperties
 * //                     MinValue: Number("int"), // required
 * //                     MaxValue: Number("int"), // required
 * //                     Options: [ // EvaluationFormNumericQuestionOptionList
 * //                       { // EvaluationFormNumericQuestionOption
 * //                         MinValue: Number("int"), // required
 * //                         MaxValue: Number("int"), // required
 * //                         Score: Number("int"),
 * //                         AutomaticFail: true || false,
 * //                         AutomaticFailConfiguration: { // AutomaticFailConfiguration
 * //                           TargetSection: "STRING_VALUE",
 * //                         },
 * //                         PointsConfiguration: { // QuestionOptionPointsConfiguration
 * //                           PointValue: Number("int"), // required
 * //                           IsBonus: true || false,
 * //                         },
 * //                       },
 * //                     ],
 * //                     Automation: { // EvaluationFormNumericQuestionAutomation Union: only one key present
 * //                       PropertyValue: { // NumericQuestionPropertyValueAutomation
 * //                         Label: "OVERALL_CUSTOMER_SENTIMENT_SCORE" || "OVERALL_AGENT_SENTIMENT_SCORE" || "CUSTOMER_SENTIMENT_SCORE_WITHOUT_AGENT" || "CUSTOMER_SENTIMENT_SCORE_WITH_AGENT" || "NON_TALK_TIME" || "NON_TALK_TIME_PERCENTAGE" || "NUMBER_OF_INTERRUPTIONS" || "CONTACT_DURATION" || "AGENT_INTERACTION_DURATION" || "CUSTOMER_HOLD_TIME" || "LONGEST_HOLD_DURATION" || "NUMBER_OF_HOLDS" || "AGENT_INTERACTION_AND_HOLD_DURATION" || "AI_SESSION_SELF_SERVICE_DURATION" || "AI_SESSION_GOAL_SUCCESS_RATE" || "AI_SESSION_COMPLETENESS_SCORE" || "AI_SESSION_FAITHFULNESS_SCORE" || "AI_AGENT_MAX_PROMPT_LATENCY" || "AI_TOOL_MAX_LATENCY" || "AI_TOOL_SELECTION_ACCURACY" || "AI_TOOL_PARAMETER_ACCURACY" || "AI_TOOL_UTILIZATION_ACCURACY" || "AI_AGENT_CONVERSATION_TURNS" || "AI_AGENT_CONTEXT_FIDELITY_SCORE" || "LEX_BOT_INTENTS_SUCCESS_RATE", // required
 * //                       },
 * //                       AnswerSource: { // EvaluationFormQuestionAutomationAnswerSource
 * //                         SourceType: "CONTACT_LENS_DATA" || "GEN_AI" || "CONDITION", // required
 * //                       },
 * //                     },
 * //                   },
 * //                   SingleSelect: { // EvaluationFormSingleSelectQuestionProperties
 * //                     Options: [ // EvaluationFormSingleSelectQuestionOptionList // required
 * //                       { // EvaluationFormSingleSelectQuestionOption
 * //                         RefId: "STRING_VALUE", // required
 * //                         Text: "STRING_VALUE", // required
 * //                         Score: Number("int"),
 * //                         AutomaticFail: true || false,
 * //                         AutomaticFailConfiguration: {
 * //                           TargetSection: "STRING_VALUE",
 * //                         },
 * //                         PointsConfiguration: {
 * //                           PointValue: Number("int"), // required
 * //                           IsBonus: true || false,
 * //                         },
 * //                       },
 * //                     ],
 * //                     DisplayAs: "DROPDOWN" || "RADIO",
 * //                     Automation: { // EvaluationFormSingleSelectQuestionAutomation
 * //                       Options: [ // EvaluationFormSingleSelectQuestionAutomationOptionList
 * //                         { // EvaluationFormSingleSelectQuestionAutomationOption Union: only one key present
 * //                           RuleCategory: { // SingleSelectQuestionRuleCategoryAutomation
 * //                             Category: "STRING_VALUE", // required
 * //                             Condition: "PRESENT" || "NOT_PRESENT", // required
 * //                             OptionRefId: "STRING_VALUE", // required
 * //                           },
 * //                           AutomationRule: { // SingleSelectQuestionAutomationRule
 * //                             Condition: "<EvaluationFormItemEnablementCondition>", // required
 * //                             OptionRefId: "STRING_VALUE", // required
 * //                           },
 * //                         },
 * //                       ],
 * //                       DefaultOptionRefId: "STRING_VALUE",
 * //                       AnswerSource: {
 * //                         SourceType: "CONTACT_LENS_DATA" || "GEN_AI" || "CONDITION", // required
 * //                       },
 * //                     },
 * //                   },
 * //                   Text: { // EvaluationFormTextQuestionProperties
 * //                     Automation: { // EvaluationFormTextQuestionAutomation
 * //                       AnswerSource: {
 * //                         SourceType: "CONTACT_LENS_DATA" || "GEN_AI" || "CONDITION", // required
 * //                       },
 * //                     },
 * //                   },
 * //                   MultiSelect: { // EvaluationFormMultiSelectQuestionProperties
 * //                     Options: [ // EvaluationFormMultiSelectQuestionOptionList // required
 * //                       { // EvaluationFormMultiSelectQuestionOption
 * //                         RefId: "STRING_VALUE", // required
 * //                         Text: "STRING_VALUE", // required
 * //                         Score: Number("int"),
 * //                         AutomaticFail: true || false,
 * //                         AutomaticFailConfiguration: {
 * //                           TargetSection: "STRING_VALUE",
 * //                         },
 * //                         PointsConfiguration: {
 * //                           PointValue: Number("int"), // required
 * //                           IsBonus: true || false,
 * //                         },
 * //                       },
 * //                     ],
 * //                     DisplayAs: "DROPDOWN" || "CHECKBOX",
 * //                     Automation: { // EvaluationFormMultiSelectQuestionAutomation
 * //                       Options: [ // EvaluationFormMultiSelectQuestionAutomationOptionList
 * //                         { // EvaluationFormMultiSelectQuestionAutomationOption Union: only one key present
 * //                           RuleCategory: { // MultiSelectQuestionRuleCategoryAutomation
 * //                             Category: "STRING_VALUE", // required
 * //                             Condition: "PRESENT" || "NOT_PRESENT", // required
 * //                             OptionRefIds: [ // ReferenceIdList // required
 * //                               "STRING_VALUE",
 * //                             ],
 * //                           },
 * //                         },
 * //                       ],
 * //                       DefaultOptionRefIds: [
 * //                         "STRING_VALUE",
 * //                       ],
 * //                       AnswerSource: {
 * //                         SourceType: "CONTACT_LENS_DATA" || "GEN_AI" || "CONDITION", // required
 * //                       },
 * //                     },
 * //                   },
 * //                 },
 * //                 Enablement: {
 * //                   Condition: "<EvaluationFormItemEnablementCondition>", // required
 * //                   Action: "DISABLE" || "ENABLE", // required
 * //                   DefaultAction: "DISABLE" || "ENABLE",
 * //                 },
 * //                 Weight: Number("double"),
 * //                 ScoringConfiguration: { // EvaluationFormQuestionScoringConfiguration
 * //                   PointsConfiguration: { // QuestionPointsConfiguration
 * //                     MaxPointValue: Number("int"),
 * //                     MinPointValue: Number("int"),
 * //                     IsBonus: true || false,
 * //                   },
 * //                   IsExcludedFromScoring: true || false,
 * //                   ScoreThresholds: [
 * //                     {
 * //                       PerformanceCategory: "NEEDS_IMPROVEMENT" || "EXCEEDS_EXPECTATIONS", // required
 * //                       MinScorePercentage: Number("double"),
 * //                       MaxScorePercentage: Number("double"),
 * //                     },
 * //                   ],
 * //                 },
 * //                 MetricConfiguration: { // EvaluationFormMetricConfiguration
 * //                   MetricType: "BUSINESS_OUTCOME", // required
 * //                   MetricName: "STRING_VALUE", // required
 * //                 },
 * //               },
 * //             },
 * //           ],
 * //           Weight: Number("double"),
 * //           IsExcludedFromScoring: true || false,
 * //           ScoreThresholds: "<EvaluationFormScoreThresholdList>",
 * //           Enablement: {
 * //             Condition: "<EvaluationFormItemEnablementCondition>", // required
 * //             Action: "DISABLE" || "ENABLE", // required
 * //             DefaultAction: "DISABLE" || "ENABLE",
 * //           },
 * //         },
 * //         Question: {
 * //           Title: "STRING_VALUE", // required
 * //           Instructions: "STRING_VALUE",
 * //           RefId: "STRING_VALUE", // required
 * //           NotApplicableEnabled: true || false,
 * //           QuestionType: "TEXT" || "SINGLESELECT" || "NUMERIC" || "MULTISELECT" || "DATETIME", // required
 * //           QuestionTypeProperties: {//  Union: only one key present
 * //             Numeric: {
 * //               MinValue: Number("int"), // required
 * //               MaxValue: Number("int"), // required
 * //               Options: [
 * //                 {
 * //                   MinValue: Number("int"), // required
 * //                   MaxValue: Number("int"), // required
 * //                   Score: Number("int"),
 * //                   AutomaticFail: true || false,
 * //                   AutomaticFailConfiguration: {
 * //                     TargetSection: "STRING_VALUE",
 * //                   },
 * //                   PointsConfiguration: {
 * //                     PointValue: Number("int"), // required
 * //                     IsBonus: true || false,
 * //                   },
 * //                 },
 * //               ],
 * //               Automation: {//  Union: only one key present
 * //                 PropertyValue: {
 * //                   Label: "OVERALL_CUSTOMER_SENTIMENT_SCORE" || "OVERALL_AGENT_SENTIMENT_SCORE" || "CUSTOMER_SENTIMENT_SCORE_WITHOUT_AGENT" || "CUSTOMER_SENTIMENT_SCORE_WITH_AGENT" || "NON_TALK_TIME" || "NON_TALK_TIME_PERCENTAGE" || "NUMBER_OF_INTERRUPTIONS" || "CONTACT_DURATION" || "AGENT_INTERACTION_DURATION" || "CUSTOMER_HOLD_TIME" || "LONGEST_HOLD_DURATION" || "NUMBER_OF_HOLDS" || "AGENT_INTERACTION_AND_HOLD_DURATION" || "AI_SESSION_SELF_SERVICE_DURATION" || "AI_SESSION_GOAL_SUCCESS_RATE" || "AI_SESSION_COMPLETENESS_SCORE" || "AI_SESSION_FAITHFULNESS_SCORE" || "AI_AGENT_MAX_PROMPT_LATENCY" || "AI_TOOL_MAX_LATENCY" || "AI_TOOL_SELECTION_ACCURACY" || "AI_TOOL_PARAMETER_ACCURACY" || "AI_TOOL_UTILIZATION_ACCURACY" || "AI_AGENT_CONVERSATION_TURNS" || "AI_AGENT_CONTEXT_FIDELITY_SCORE" || "LEX_BOT_INTENTS_SUCCESS_RATE", // required
 * //                 },
 * //                 AnswerSource: {
 * //                   SourceType: "CONTACT_LENS_DATA" || "GEN_AI" || "CONDITION", // required
 * //                 },
 * //               },
 * //             },
 * //             SingleSelect: {
 * //               Options: [ // required
 * //                 {
 * //                   RefId: "STRING_VALUE", // required
 * //                   Text: "STRING_VALUE", // required
 * //                   Score: Number("int"),
 * //                   AutomaticFail: true || false,
 * //                   AutomaticFailConfiguration: {
 * //                     TargetSection: "STRING_VALUE",
 * //                   },
 * //                   PointsConfiguration: {
 * //                     PointValue: Number("int"), // required
 * //                     IsBonus: true || false,
 * //                   },
 * //                 },
 * //               ],
 * //               DisplayAs: "DROPDOWN" || "RADIO",
 * //               Automation: {
 * //                 Options: [
 * //                   {//  Union: only one key present
 * //                     RuleCategory: {
 * //                       Category: "STRING_VALUE", // required
 * //                       Condition: "PRESENT" || "NOT_PRESENT", // required
 * //                       OptionRefId: "STRING_VALUE", // required
 * //                     },
 * //                     AutomationRule: {
 * //                       Condition: "<EvaluationFormItemEnablementCondition>", // required
 * //                       OptionRefId: "STRING_VALUE", // required
 * //                     },
 * //                   },
 * //                 ],
 * //                 DefaultOptionRefId: "STRING_VALUE",
 * //                 AnswerSource: "<EvaluationFormQuestionAutomationAnswerSource>",
 * //               },
 * //             },
 * //             Text: {
 * //               Automation: {
 * //                 AnswerSource: "<EvaluationFormQuestionAutomationAnswerSource>",
 * //               },
 * //             },
 * //             MultiSelect: {
 * //               Options: [ // required
 * //                 {
 * //                   RefId: "STRING_VALUE", // required
 * //                   Text: "STRING_VALUE", // required
 * //                   Score: Number("int"),
 * //                   AutomaticFail: true || false,
 * //                   AutomaticFailConfiguration: "<AutomaticFailConfiguration>",
 * //                   PointsConfiguration: "<QuestionOptionPointsConfiguration>",
 * //                 },
 * //               ],
 * //               DisplayAs: "DROPDOWN" || "CHECKBOX",
 * //               Automation: {
 * //                 Options: [
 * //                   {//  Union: only one key present
 * //                     RuleCategory: {
 * //                       Category: "STRING_VALUE", // required
 * //                       Condition: "PRESENT" || "NOT_PRESENT", // required
 * //                       OptionRefIds: [ // required
 * //                         "STRING_VALUE",
 * //                       ],
 * //                     },
 * //                   },
 * //                 ],
 * //                 DefaultOptionRefIds: "<ReferenceIdList>",
 * //                 AnswerSource: "<EvaluationFormQuestionAutomationAnswerSource>",
 * //               },
 * //             },
 * //           },
 * //           Enablement: {
 * //             Condition: "<EvaluationFormItemEnablementCondition>", // required
 * //             Action: "DISABLE" || "ENABLE", // required
 * //             DefaultAction: "DISABLE" || "ENABLE",
 * //           },
 * //           Weight: Number("double"),
 * //           ScoringConfiguration: {
 * //             PointsConfiguration: {
 * //               MaxPointValue: Number("int"),
 * //               MinPointValue: Number("int"),
 * //               IsBonus: true || false,
 * //             },
 * //             IsExcludedFromScoring: true || false,
 * //             ScoreThresholds: "<EvaluationFormScoreThresholdList>",
 * //           },
 * //           MetricConfiguration: {
 * //             MetricType: "BUSINESS_OUTCOME", // required
 * //             MetricName: "STRING_VALUE", // required
 * //           },
 * //         },
 * //       },
 * //     ],
 * //     ScoringStrategy: { // EvaluationFormScoringStrategy
 * //       Mode: "QUESTION_ONLY" || "SECTION_ONLY" || "POINTS_BASED", // required
 * //       Status: "ENABLED" || "DISABLED", // required
 * //       ScoreThresholds: "<EvaluationFormScoreThresholdList>",
 * //     },
 * //     AutoEvaluationConfiguration: { // EvaluationFormAutoEvaluationConfiguration
 * //       Enabled: true || false, // required
 * //     },
 * //     TargetConfiguration: { // EvaluationFormTargetConfiguration
 * //       ContactInteractionType: "AGENT" || "AUTOMATED" || "CUSTOMER", // required
 * //       AutomatedParticipantRole: "LEX_BOT" || "AI_AGENT" || "SYSTEM",
 * //     },
 * //     LanguageConfiguration: { // EvaluationFormLanguageConfiguration
 * //       FormLanguage: "de-DE" || "en-US" || "es-ES" || "fr-FR" || "it-IT" || "pt-BR" || "ja-JP" || "ko-KR" || "zh-CN" || "ms-MY" || "af-ZA" || "sq-AL" || "am-ET" || "ar-AE" || "ar-SA" || "hy-AM" || "eu-ES" || "be-BY" || "bs-BA" || "bg-BG" || "ca-ES" || "ckb-IR" || "ckb-IQ" || "zh-TW" || "hr-HR" || "cs-CZ" || "da-DK" || "nl-BE" || "nl-NL" || "en-AU" || "en-IN" || "en-IE" || "en-NZ" || "en-AB" || "en-SG" || "en-ZA" || "en-GB" || "en-WL" || "fa-IR" || "fa-AF" || "fi-FI" || "fr-BE" || "fr-CA" || "ga-IE" || "gl-ES" || "ka-GE" || "de-AT" || "de-CH" || "el-GR" || "gu-IN" || "ht-HT" || "he-IL" || "hi-IN" || "hu-HU" || "is-IS" || "id-ID" || "jv-ID" || "km-KH" || "kn-IN" || "kk-KZ" || "lo-LA" || "lv-LV" || "lt-LT" || "mk-MK" || "ml-IN" || "mr-IN" || "ne-NP" || "no-NO" || "or-IN" || "ps-AF" || "pl-PL" || "pt-PT" || "pa-IN" || "ro-RO" || "ru-RU" || "sr-RS" || "si-LK" || "sk-SK" || "sl-SI" || "es-MX" || "es-US" || "su-ID" || "sw-BI" || "sw-KE" || "sw-RW" || "sw-TZ" || "sw-UG" || "sv-SE" || "tl-PH" || "ta-IN" || "te-IN" || "th-TH" || "tr-TR" || "uk-UA" || "uz-UZ" || "vi-VN" || "zu-ZA" || "my-MM" || "so-SO" || "yue-HK" || "et-EE" || "hmn" || "lg-UG" || "cy-GB" || "xh-ZA" || "bn-BD",
 * //     },
 * //     ReviewConfiguration: { // EvaluationReviewConfiguration
 * //       ReviewNotificationRecipients: [ // EvaluationReviewNotificationRecipientList // required
 * //         { // EvaluationReviewNotificationRecipient
 * //           Type: "USER_ID", // required
 * //           Value: { // EvaluationReviewNotificationRecipientValue
 * //             UserId: "STRING_VALUE",
 * //           },
 * //         },
 * //       ],
 * //       EligibilityDays: Number("int"),
 * //     },
 * //     AIVersion: "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param DescribeContactEvaluationCommandInput - {@link DescribeContactEvaluationCommandInput}
 * @returns {@link DescribeContactEvaluationCommandOutput}
 * @see {@link DescribeContactEvaluationCommandInput} for command's `input` shape.
 * @see {@link DescribeContactEvaluationCommandOutput} for command's `response` shape.
 * @see {@link ConnectClientResolvedConfig | config} for ConnectClient's `config` shape.
 *
 * @throws {@link InternalServiceException} (server fault)
 *  <p>Request processing failed because of an error or failure with the service.</p>
 *
 * @throws {@link InvalidParameterException} (client fault)
 *  <p>One or more of the specified parameters are not valid.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified resource was not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The throttling limit has been exceeded.</p>
 *
 * @throws {@link ConnectServiceException}
 * <p>Base exception class for all service exceptions from Connect service.</p>
 *
 *
 * @public
 */
export class DescribeContactEvaluationCommand extends command<DescribeContactEvaluationCommandInput, DescribeContactEvaluationCommandOutput>(
  _ep0,
  _mw0,
  "DescribeContactEvaluation",
  DescribeContactEvaluation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeContactEvaluationRequest;
      output: DescribeContactEvaluationResponse;
    };
    sdk: {
      input: DescribeContactEvaluationCommandInput;
      output: DescribeContactEvaluationCommandOutput;
    };
  };
}
