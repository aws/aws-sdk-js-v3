// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreatePolicyEngineRequest, CreatePolicyEngineResponse } from "../models/models_2";
import { CreatePolicyEngine$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreatePolicyEngineCommand}.
 */
export interface CreatePolicyEngineCommandInput extends CreatePolicyEngineRequest {}
/**
 * @public
 *
 * The output of {@link CreatePolicyEngineCommand}.
 */
export interface CreatePolicyEngineCommandOutput extends CreatePolicyEngineResponse, __MetadataBearer {}

/**
 * <p>Creates a new policy engine within the AgentCore Policy system. A policy engine is a collection of policies that evaluates and authorizes agent tool calls. When associated with Gateways (each Gateway can be associated with at most one policy engine, but multiple Gateways can be associated with the same engine), the policy engine intercepts all agent requests and determines whether to allow or deny each action based on the defined policies. This is an asynchronous operation. Use the <a href="https://docs.aws.amazon.com/bedrock-agentcore-control/latest/APIReference/API_GetPolicyEngine.html">GetPolicyEngine</a> operation to poll the <code>status</code> field to track completion.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BedrockAgentCoreControlClient, CreatePolicyEngineCommand } from "@aws-sdk/client-bedrock-agentcore-control"; // ES Modules import
 * // const { BedrockAgentCoreControlClient, CreatePolicyEngineCommand } = require("@aws-sdk/client-bedrock-agentcore-control"); // CommonJS import
 * // import type { BedrockAgentCoreControlClientConfig } from "@aws-sdk/client-bedrock-agentcore-control";
 * const config = {}; // type is BedrockAgentCoreControlClientConfig
 * const client = new BedrockAgentCoreControlClient(config);
 * const input = { // CreatePolicyEngineRequest
 *   name: "STRING_VALUE", // required
 *   description: "STRING_VALUE",
 *   clientToken: "STRING_VALUE",
 *   encryptionKeyArn: "STRING_VALUE",
 *   tags: { // TagsMap
 *     "<keys>": "STRING_VALUE",
 *   },
 *   policyInformationProviderConfiguration: { // CreatePolicyInformationProviderConfigurations
 *     "<keys>": { // CreatePolicyInformationProviderConfiguration
 *       credentialProvider: { // PolicyInformationProviderCredentialProvider Union: only one key present
 *         apiKey: { // PolicyInformationProviderApiKeyCredentialProvider
 *           arn: "STRING_VALUE", // required
 *         },
 *         iam: {},
 *       },
 *       url: "STRING_VALUE",
 *     },
 *   },
 * };
 * const command = new CreatePolicyEngineCommand(input);
 * const response = await client.send(command);
 * // { // CreatePolicyEngineResponse
 * //   policyEngineId: "STRING_VALUE", // required
 * //   name: "STRING_VALUE", // required
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * //   policyEngineArn: "STRING_VALUE", // required
 * //   status: "CREATING" || "ACTIVE" || "UPDATING" || "DELETING" || "CREATE_FAILED" || "UPDATE_FAILED" || "DELETE_FAILED", // required
 * //   encryptionKeyArn: "STRING_VALUE",
 * //   description: "STRING_VALUE",
 * //   statusReasons: [ // PolicyStatusReasons // required
 * //     "STRING_VALUE",
 * //   ],
 * //   policyInformationProviderConfiguration: { // PolicyInformationProviderConfigurations
 * //     "<keys>": { // PolicyInformationProviderConfiguration
 * //       credentialProvider: { // PolicyInformationProviderCredentialProvider Union: only one key present
 * //         apiKey: { // PolicyInformationProviderApiKeyCredentialProvider
 * //           arn: "STRING_VALUE", // required
 * //         },
 * //         iam: {},
 * //       },
 * //       url: "STRING_VALUE", // required
 * //       settings: { // PolicyInformationProviderSettings // required
 * //         "<keys>": "DOCUMENT_VALUE",
 * //       },
 * //       providerCapabilities: { // PolicyInformationProviderCapabilities // required
 * //         "<keys>": { // PolicyInformationProviderCapability
 * //           argumentTypes: [ // PolicyInformationProviderParameterTypes // required
 * //             { // PolicyInformationProviderParameterType
 * //               parameterType: "string" || "integer" || "long" || "bool" || "decimal" || "set" || "record", // required
 * //               items: {
 * //                 parameterType: "string" || "integer" || "long" || "bool" || "decimal" || "set" || "record", // required
 * //                 items: "<PolicyInformationProviderParameterType>",
 * //                 fields: { // PolicyInformationProviderFields
 * //                   "<keys>": "<PolicyInformationProviderParameterType>",
 * //                 },
 * //                 required: [ // PolicyInformationProviderRequiredFields
 * //                   "STRING_VALUE",
 * //                 ],
 * //               },
 * //               fields: {
 * //                 "<keys>": "<PolicyInformationProviderParameterType>",
 * //               },
 * //               required: [
 * //                 "STRING_VALUE",
 * //               ],
 * //             },
 * //           ],
 * //           outputType: "<PolicyInformationProviderParameterType>", // required
 * //           availableMethods: { // PolicyInformationProviderMethods
 * //             "<keys>": { // PolicyInformationProviderMethod
 * //               inputType: "<PolicyInformationProviderParameterType>", // required
 * //               argumentTypes: [ // required
 * //                 "<PolicyInformationProviderParameterType>",
 * //               ],
 * //               outputType: "<PolicyInformationProviderParameterType>", // required
 * //             },
 * //           },
 * //         },
 * //       },
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param CreatePolicyEngineCommandInput - {@link CreatePolicyEngineCommandInput}
 * @returns {@link CreatePolicyEngineCommandOutput}
 * @see {@link CreatePolicyEngineCommandInput} for command's `input` shape.
 * @see {@link CreatePolicyEngineCommandOutput} for command's `response` shape.
 * @see {@link BedrockAgentCoreControlClientResolvedConfig | config} for BedrockAgentCoreControlClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>This exception is thrown when a request is denied per access permissions</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>This exception is thrown when there is a conflict performing an operation</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>This exception is thrown if there was an unexpected error during processing of request</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>This exception is thrown when a resource referenced by the operation does not exist</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>This exception is thrown when a request is made beyond the service quota</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>This exception is thrown when the number of requests exceeds the limit</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The input fails to satisfy the constraints specified by the service.</p>
 *
 * @throws {@link BedrockAgentCoreControlServiceException}
 * <p>Base exception class for all service exceptions from BedrockAgentCoreControl service.</p>
 *
 *
 * @public
 */
export class CreatePolicyEngineCommand extends command<CreatePolicyEngineCommandInput, CreatePolicyEngineCommandOutput>(
  _ep0,
  _mw0,
  "CreatePolicyEngine",
  CreatePolicyEngine$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreatePolicyEngineRequest;
      output: CreatePolicyEngineResponse;
    };
    sdk: {
      input: CreatePolicyEngineCommandInput;
      output: CreatePolicyEngineCommandOutput;
    };
  };
}
