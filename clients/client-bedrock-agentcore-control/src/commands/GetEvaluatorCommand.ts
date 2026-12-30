// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetEvaluatorRequest, GetEvaluatorResponse } from "../models/models_0";
import { GetEvaluator$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetEvaluatorCommand}.
 */
export interface GetEvaluatorCommandInput extends GetEvaluatorRequest {}
/**
 * @public
 *
 * The output of {@link GetEvaluatorCommand}.
 */
export interface GetEvaluatorCommandOutput extends GetEvaluatorResponse, __MetadataBearer {}

/**
 * Retrieves detailed information about an evaluator, including its configuration, status, and metadata. Works with both built-in and
 * custom evaluators.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BedrockAgentCoreControlClient, GetEvaluatorCommand } from "@aws-sdk/client-bedrock-agentcore-control"; // ES Modules import
 * // const { BedrockAgentCoreControlClient, GetEvaluatorCommand } = require("@aws-sdk/client-bedrock-agentcore-control"); // CommonJS import
 * // import type { BedrockAgentCoreControlClientConfig } from "@aws-sdk/client-bedrock-agentcore-control";
 * const config = {}; // type is BedrockAgentCoreControlClientConfig
 * const client = new BedrockAgentCoreControlClient(config);
 * const input = { // GetEvaluatorRequest
 *   evaluatorId: "STRING_VALUE", // required
 *   includedData: "ALL_DATA" || "METADATA_ONLY",
 * };
 * const command = new GetEvaluatorCommand(input);
 * const response = await client.send(command);
 * // { // GetEvaluatorResponse
 * //   evaluatorArn: "STRING_VALUE", // required
 * //   evaluatorId: "STRING_VALUE", // required
 * //   evaluatorName: "STRING_VALUE", // required
 * //   description: "STRING_VALUE",
 * //   evaluatorConfig: { // EvaluatorConfig Union: only one key present
 * //     llmAsAJudge: { // LlmAsAJudgeEvaluatorConfig
 * //       instructions: "STRING_VALUE", // required
 * //       ratingScale: { // RatingScale Union: only one key present
 * //         numerical: [ // NumericalScaleDefinitions
 * //           { // NumericalScaleDefinition
 * //             definition: "STRING_VALUE", // required
 * //             value: Number("double"), // required
 * //             label: "STRING_VALUE", // required
 * //           },
 * //         ],
 * //         categorical: [ // CategoricalScaleDefinitions
 * //           { // CategoricalScaleDefinition
 * //             definition: "STRING_VALUE", // required
 * //             label: "STRING_VALUE", // required
 * //           },
 * //         ],
 * //         multiDimensional: [ // EvaluationDimensions
 * //           { // EvaluationDimension
 * //             dimensionName: "STRING_VALUE", // required
 * //             dimensionInstruction: "STRING_VALUE", // required
 * //             dimensionRatingScale: { // DimensionRatingScale Union: only one key present
 * //               numerical: [
 * //                 {
 * //                   definition: "STRING_VALUE", // required
 * //                   value: Number("double"), // required
 * //                   label: "STRING_VALUE", // required
 * //                 },
 * //               ],
 * //               categorical: [
 * //                 {
 * //                   definition: "STRING_VALUE", // required
 * //                   label: "STRING_VALUE", // required
 * //                 },
 * //               ],
 * //             },
 * //           },
 * //         ],
 * //       },
 * //       modelConfig: { // EvaluatorModelConfig Union: only one key present
 * //         bedrockEvaluatorModelConfig: { // BedrockEvaluatorModelConfig
 * //           modelId: "STRING_VALUE", // required
 * //           inferenceConfig: { // InferenceConfiguration
 * //             maxTokens: Number("int"),
 * //             temperature: Number("float"),
 * //             topP: Number("float"),
 * //             stopSequences: [ // NonEmptyStringList
 * //               "STRING_VALUE",
 * //             ],
 * //           },
 * //           additionalModelRequestFields: "DOCUMENT_VALUE",
 * //           promptCachingConfig: { // PromptCachingConfiguration
 * //             mode: "MODEL_DEFAULT" || "SERVICE_MANAGED" || "DISABLED", // required
 * //           },
 * //         },
 * //         responsesEvaluatorModelConfig: { // OpenResponsesEvaluatorModelConfig
 * //           modelId: "STRING_VALUE", // required
 * //           maxOutputTokens: Number("int"),
 * //           temperature: Number("float"),
 * //           topP: Number("float"),
 * //           reasoning: { // ReasoningConfiguration
 * //             effort: "STRING_VALUE",
 * //           },
 * //           promptCachingConfig: {
 * //             mode: "MODEL_DEFAULT" || "SERVICE_MANAGED" || "DISABLED", // required
 * //           },
 * //         },
 * //       },
 * //     },
 * //     codeBased: { // CodeBasedEvaluatorConfig Union: only one key present
 * //       lambdaConfig: { // LambdaEvaluatorConfig
 * //         lambdaArn: "STRING_VALUE", // required
 * //         lambdaTimeoutInSeconds: Number("int"),
 * //       },
 * //     },
 * //     derived: { // DerivedEvaluatorConfig
 * //       baseEvaluatorId: "STRING_VALUE", // required
 * //       modelConfig: {//  Union: only one key present
 * //         bedrockEvaluatorModelConfig: {
 * //           modelId: "STRING_VALUE", // required
 * //           inferenceConfig: {
 * //             maxTokens: Number("int"),
 * //             temperature: Number("float"),
 * //             topP: Number("float"),
 * //             stopSequences: [
 * //               "STRING_VALUE",
 * //             ],
 * //           },
 * //           additionalModelRequestFields: "DOCUMENT_VALUE",
 * //           promptCachingConfig: {
 * //             mode: "MODEL_DEFAULT" || "SERVICE_MANAGED" || "DISABLED", // required
 * //           },
 * //         },
 * //         responsesEvaluatorModelConfig: {
 * //           modelId: "STRING_VALUE", // required
 * //           maxOutputTokens: Number("int"),
 * //           temperature: Number("float"),
 * //           topP: Number("float"),
 * //           reasoning: {
 * //             effort: "STRING_VALUE",
 * //           },
 * //           promptCachingConfig: {
 * //             mode: "MODEL_DEFAULT" || "SERVICE_MANAGED" || "DISABLED", // required
 * //           },
 * //         },
 * //       },
 * //     },
 * //   },
 * //   evaluatorType: "Builtin" || "ThirdParty" || "Custom" || "CustomCode" || "CustomDerived",
 * //   provider: "AWS" || "DeepEval" || "AutoEval" || "Custom",
 * //   level: "TOOL_CALL" || "TRACE" || "SESSION", // required
 * //   status: "ACTIVE" || "CREATING" || "CREATE_FAILED" || "UPDATING" || "UPDATE_FAILED" || "DELETING", // required
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * //   lockedForModification: true || false,
 * //   kmsKeyArn: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param GetEvaluatorCommandInput - {@link GetEvaluatorCommandInput}
 * @returns {@link GetEvaluatorCommandOutput}
 * @see {@link GetEvaluatorCommandInput} for command's `input` shape.
 * @see {@link GetEvaluatorCommandOutput} for command's `response` shape.
 * @see {@link BedrockAgentCoreControlClientResolvedConfig | config} for BedrockAgentCoreControlClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * This exception is thrown when a request is denied per access permissions
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * This exception is thrown if there was an unexpected error during processing of request
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * This exception is thrown when a resource referenced by the operation does not exist
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * This exception is thrown when the number of requests exceeds the limit
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The input fails to satisfy the constraints specified by the service.
 *
 * @throws {@link BedrockAgentCoreControlServiceException}
 *
 * Base exception class for all service exceptions from BedrockAgentCoreControl service.
 *
 * @public
 */
export class GetEvaluatorCommand extends command<GetEvaluatorCommandInput, GetEvaluatorCommandOutput>(
  _ep0,
  _mw0,
  "GetEvaluator",
  GetEvaluator$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetEvaluatorRequest;
      output: GetEvaluatorResponse;
    };
    sdk: {
      input: GetEvaluatorCommandInput;
      output: GetEvaluatorCommandOutput;
    };
  };
}
