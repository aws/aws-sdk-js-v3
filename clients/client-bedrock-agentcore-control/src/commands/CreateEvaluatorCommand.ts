// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateEvaluatorRequest, CreateEvaluatorResponse } from "../models/models_0";
import { CreateEvaluator$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateEvaluatorCommand}.
 */
export interface CreateEvaluatorCommandInput extends CreateEvaluatorRequest {}
/**
 * @public
 *
 * The output of {@link CreateEvaluatorCommand}.
 */
export interface CreateEvaluatorCommandOutput extends CreateEvaluatorResponse, __MetadataBearer {}

/**
 * Creates a custom evaluator for agent quality assessment. Custom evaluators can use either LLM-as-a-Judge configurations with
 * user-defined prompts, rating scales, and model settings, or code-based configurations with customer-managed Lambda functions to
 * evaluate agent performance at tool call, trace, or session levels.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BedrockAgentCoreControlClient, CreateEvaluatorCommand } from "@aws-sdk/client-bedrock-agentcore-control"; // ES Modules import
 * // const { BedrockAgentCoreControlClient, CreateEvaluatorCommand } = require("@aws-sdk/client-bedrock-agentcore-control"); // CommonJS import
 * // import type { BedrockAgentCoreControlClientConfig } from "@aws-sdk/client-bedrock-agentcore-control";
 * const config = {}; // type is BedrockAgentCoreControlClientConfig
 * const client = new BedrockAgentCoreControlClient(config);
 * const input = { // CreateEvaluatorRequest
 *   clientToken: "STRING_VALUE",
 *   evaluatorName: "STRING_VALUE", // required
 *   description: "STRING_VALUE",
 *   evaluatorConfig: { // EvaluatorConfig Union: only one key present
 *     llmAsAJudge: { // LlmAsAJudgeEvaluatorConfig
 *       instructions: "STRING_VALUE", // required
 *       ratingScale: { // RatingScale Union: only one key present
 *         numerical: [ // NumericalScaleDefinitions
 *           { // NumericalScaleDefinition
 *             definition: "STRING_VALUE", // required
 *             value: Number("double"), // required
 *             label: "STRING_VALUE", // required
 *           },
 *         ],
 *         categorical: [ // CategoricalScaleDefinitions
 *           { // CategoricalScaleDefinition
 *             definition: "STRING_VALUE", // required
 *             label: "STRING_VALUE", // required
 *           },
 *         ],
 *         multiDimensional: [ // EvaluationDimensions
 *           { // EvaluationDimension
 *             dimensionName: "STRING_VALUE", // required
 *             dimensionInstruction: "STRING_VALUE", // required
 *             dimensionRatingScale: { // DimensionRatingScale Union: only one key present
 *               numerical: [
 *                 {
 *                   definition: "STRING_VALUE", // required
 *                   value: Number("double"), // required
 *                   label: "STRING_VALUE", // required
 *                 },
 *               ],
 *               categorical: [
 *                 {
 *                   definition: "STRING_VALUE", // required
 *                   label: "STRING_VALUE", // required
 *                 },
 *               ],
 *             },
 *           },
 *         ],
 *       },
 *       modelConfig: { // EvaluatorModelConfig Union: only one key present
 *         bedrockEvaluatorModelConfig: { // BedrockEvaluatorModelConfig
 *           modelId: "STRING_VALUE", // required
 *           inferenceConfig: { // InferenceConfiguration
 *             maxTokens: Number("int"),
 *             temperature: Number("float"),
 *             topP: Number("float"),
 *             stopSequences: [ // NonEmptyStringList
 *               "STRING_VALUE",
 *             ],
 *           },
 *           additionalModelRequestFields: "DOCUMENT_VALUE",
 *           promptCachingConfig: { // PromptCachingConfiguration
 *             mode: "MODEL_DEFAULT" || "SERVICE_MANAGED" || "DISABLED", // required
 *           },
 *         },
 *         responsesEvaluatorModelConfig: { // OpenResponsesEvaluatorModelConfig
 *           modelId: "STRING_VALUE", // required
 *           maxOutputTokens: Number("int"),
 *           temperature: Number("float"),
 *           topP: Number("float"),
 *           reasoning: { // ReasoningConfiguration
 *             effort: "STRING_VALUE",
 *           },
 *           promptCachingConfig: {
 *             mode: "MODEL_DEFAULT" || "SERVICE_MANAGED" || "DISABLED", // required
 *           },
 *         },
 *       },
 *     },
 *     codeBased: { // CodeBasedEvaluatorConfig Union: only one key present
 *       lambdaConfig: { // LambdaEvaluatorConfig
 *         lambdaArn: "STRING_VALUE", // required
 *         lambdaTimeoutInSeconds: Number("int"),
 *       },
 *     },
 *     derived: { // DerivedEvaluatorConfig
 *       baseEvaluatorId: "STRING_VALUE", // required
 *       modelConfig: {//  Union: only one key present
 *         bedrockEvaluatorModelConfig: {
 *           modelId: "STRING_VALUE", // required
 *           inferenceConfig: {
 *             maxTokens: Number("int"),
 *             temperature: Number("float"),
 *             topP: Number("float"),
 *             stopSequences: [
 *               "STRING_VALUE",
 *             ],
 *           },
 *           additionalModelRequestFields: "DOCUMENT_VALUE",
 *           promptCachingConfig: {
 *             mode: "MODEL_DEFAULT" || "SERVICE_MANAGED" || "DISABLED", // required
 *           },
 *         },
 *         responsesEvaluatorModelConfig: {
 *           modelId: "STRING_VALUE", // required
 *           maxOutputTokens: Number("int"),
 *           temperature: Number("float"),
 *           topP: Number("float"),
 *           reasoning: {
 *             effort: "STRING_VALUE",
 *           },
 *           promptCachingConfig: {
 *             mode: "MODEL_DEFAULT" || "SERVICE_MANAGED" || "DISABLED", // required
 *           },
 *         },
 *       },
 *     },
 *   },
 *   level: "TOOL_CALL" || "TRACE" || "SESSION", // required
 *   kmsKeyArn: "STRING_VALUE",
 *   tags: { // TagsMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new CreateEvaluatorCommand(input);
 * const response = await client.send(command);
 * // { // CreateEvaluatorResponse
 * //   evaluatorArn: "STRING_VALUE", // required
 * //   evaluatorId: "STRING_VALUE", // required
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   status: "ACTIVE" || "CREATING" || "CREATE_FAILED" || "UPDATING" || "UPDATE_FAILED" || "DELETING", // required
 * // };
 *
 * ```
 *
 * @param CreateEvaluatorCommandInput - {@link CreateEvaluatorCommandInput}
 * @returns {@link CreateEvaluatorCommandOutput}
 * @see {@link CreateEvaluatorCommandInput} for command's `input` shape.
 * @see {@link CreateEvaluatorCommandOutput} for command's `response` shape.
 * @see {@link BedrockAgentCoreControlClientResolvedConfig | config} for BedrockAgentCoreControlClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * This exception is thrown when a request is denied per access permissions
 *
 * @throws {@link ConflictException} (client fault)
 *
 * This exception is thrown when there is a conflict performing an operation
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * This exception is thrown if there was an unexpected error during processing of request
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *
 * This exception is thrown when a request is made beyond the service quota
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
export class CreateEvaluatorCommand extends command<CreateEvaluatorCommandInput, CreateEvaluatorCommandOutput>(
  _ep0,
  _mw0,
  "CreateEvaluator",
  CreateEvaluator$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateEvaluatorRequest;
      output: CreateEvaluatorResponse;
    };
    sdk: {
      input: CreateEvaluatorCommandInput;
      output: CreateEvaluatorCommandOutput;
    };
  };
}
