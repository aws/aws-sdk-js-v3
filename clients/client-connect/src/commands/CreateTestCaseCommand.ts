// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateTestCaseRequest, CreateTestCaseResponse } from "../models/models_1";
import { CreateTestCase$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateTestCaseCommand}.
 */
export interface CreateTestCaseCommandInput extends CreateTestCaseRequest {}
/**
 * @public
 *
 * The output of {@link CreateTestCaseCommand}.
 */
export interface CreateTestCaseCommandOutput extends CreateTestCaseResponse, __MetadataBearer {}

/**
 * <p>Creates a test case with its content and metadata for the specified Amazon Connect instance.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ConnectClient, CreateTestCaseCommand } from "@aws-sdk/client-connect"; // ES Modules import
 * // const { ConnectClient, CreateTestCaseCommand } = require("@aws-sdk/client-connect"); // CommonJS import
 * // import type { ConnectClientConfig } from "@aws-sdk/client-connect";
 * const config = {}; // type is ConnectClientConfig
 * const client = new ConnectClient(config);
 * const input = { // CreateTestCaseRequest
 *   InstanceId: "STRING_VALUE", // required
 *   Name: "STRING_VALUE", // required
 *   Description: "STRING_VALUE",
 *   Content: "STRING_VALUE", // required
 *   EntryPoint: { // TestCaseEntryPoint
 *     Type: "VOICE_CALL" || "CHAT",
 *     VoiceCallEntryPointParameters: { // VoiceCallEntryPointParameters
 *       SourcePhoneNumber: "STRING_VALUE",
 *       DestinationPhoneNumber: "STRING_VALUE",
 *       FlowId: "STRING_VALUE",
 *       TranscriptionLanguageCodes: [ // TranscriptionLanguageCodeList
 *         "STRING_VALUE",
 *       ],
 *     },
 *     ChatEntryPointParameters: { // ChatEntryPointParameters
 *       FlowId: "STRING_VALUE",
 *     },
 *   },
 *   InitializationData: "STRING_VALUE",
 *   SyntheticCustomerConfiguration: { // SyntheticCustomerConfiguration
 *     Enabled: true || false, // required
 *     Persona: { // SyntheticCustomerPersona
 *       Name: "STRING_VALUE",
 *       CommunicationStyle: "STANDARD" || "VERBOSE" || "CONCISE" || "TERSE",
 *       Language: "STRING_VALUE",
 *       Voice: "STRING_VALUE",
 *       VoiceEngine: "STANDARD" || "NEURAL" || "GENERATIVE",
 *       DomainKnowledge: "STRING_VALUE",
 *       EmotionalState: "NEUTRAL" || "FRUSTRATED" || "ANGRY" || "ANXIOUS" || "HAPPY" || "CONFUSED",
 *       Cooperativeness: "NEUTRAL" || "COOPERATIVE" || "UNCOOPERATIVE",
 *     },
 *     Scenario: { // SyntheticCustomerScenario
 *       Name: "STRING_VALUE",
 *       Goal: "STRING_VALUE",
 *       ExpectedOutcome: "STRING_VALUE",
 *       InitialQuery: "STRING_VALUE",
 *       StopConditions: { // ScenarioStopConditions
 *         MaxTurns: Number("int"),
 *       },
 *       KnownInputs: [ // ScenarioKnownInputsList
 *         { // ScenarioKnownInput
 *           InputName: "STRING_VALUE", // required
 *           InputValue: "STRING_VALUE", // required
 *         },
 *       ],
 *     },
 *   },
 *   Status: "PUBLISHED" || "SAVED",
 *   TestCaseId: "STRING_VALUE",
 *   Tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 *   LastModifiedTime: new Date("TIMESTAMP"),
 *   LastModifiedRegion: "STRING_VALUE",
 * };
 * const command = new CreateTestCaseCommand(input);
 * const response = await client.send(command);
 * // { // CreateTestCaseResponse
 * //   TestCaseId: "STRING_VALUE",
 * //   TestCaseArn: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param CreateTestCaseCommandInput - {@link CreateTestCaseCommandInput}
 * @returns {@link CreateTestCaseCommandOutput}
 * @see {@link CreateTestCaseCommandInput} for command's `input` shape.
 * @see {@link CreateTestCaseCommandOutput} for command's `response` shape.
 * @see {@link ConnectClientResolvedConfig | config} for ConnectClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link DuplicateResourceException} (client fault)
 *  <p>A resource with the specified name already exists.</p>
 *
 * @throws {@link IdempotencyException} (client fault)
 *  <p>An entity with the same name already exists.</p>
 *
 * @throws {@link InternalServiceException} (server fault)
 *  <p>Request processing failed because of an error or failure with the service.</p>
 *
 * @throws {@link InvalidParameterException} (client fault)
 *  <p>One or more of the specified parameters are not valid.</p>
 *
 * @throws {@link InvalidRequestException} (client fault)
 *  <p>The request is not valid.</p>
 *
 * @throws {@link InvalidTestCaseException} (client fault)
 *  <p>The test is not valid.</p>
 *
 * @throws {@link LimitExceededException} (client fault)
 *  <p>The allowed limit for the resource has been exceeded.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified resource was not found.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The service quota has been exceeded.</p>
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
export class CreateTestCaseCommand extends command<CreateTestCaseCommandInput, CreateTestCaseCommandOutput>(
  _ep0,
  _mw0,
  "CreateTestCase",
  CreateTestCase$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateTestCaseRequest;
      output: CreateTestCaseResponse;
    };
    sdk: {
      input: CreateTestCaseCommandInput;
      output: CreateTestCaseCommandOutput;
    };
  };
}
