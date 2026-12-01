// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeletePolicyEngineRequest, DeletePolicyEngineResponse } from "../models/models_2";
import { DeletePolicyEngine$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeletePolicyEngineCommand}.
 */
export interface DeletePolicyEngineCommandInput extends DeletePolicyEngineRequest {}
/**
 * @public
 *
 * The output of {@link DeletePolicyEngineCommand}.
 */
export interface DeletePolicyEngineCommandOutput extends DeletePolicyEngineResponse, __MetadataBearer {}

/**
 * <p>Deletes an existing policy engine from the AgentCore Policy system. The policy engine must not have any associated policies before deletion. Once deleted, the policy engine and all its configurations become unavailable for policy management and evaluation. This is an asynchronous operation. Use the <code>GetPolicyEngine</code> operation to poll the <code>status</code> field to track completion.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BedrockAgentCoreControlClient, DeletePolicyEngineCommand } from "@aws-sdk/client-bedrock-agentcore-control"; // ES Modules import
 * // const { BedrockAgentCoreControlClient, DeletePolicyEngineCommand } = require("@aws-sdk/client-bedrock-agentcore-control"); // CommonJS import
 * // import type { BedrockAgentCoreControlClientConfig } from "@aws-sdk/client-bedrock-agentcore-control";
 * const config = {}; // type is BedrockAgentCoreControlClientConfig
 * const client = new BedrockAgentCoreControlClient(config);
 * const input = { // DeletePolicyEngineRequest
 *   policyEngineId: "STRING_VALUE", // required
 * };
 * const command = new DeletePolicyEngineCommand(input);
 * const response = await client.send(command);
 * // { // DeletePolicyEngineResponse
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
 * @param DeletePolicyEngineCommandInput - {@link DeletePolicyEngineCommandInput}
 * @returns {@link DeletePolicyEngineCommandOutput}
 * @see {@link DeletePolicyEngineCommandInput} for command's `input` shape.
 * @see {@link DeletePolicyEngineCommandOutput} for command's `response` shape.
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
export class DeletePolicyEngineCommand extends command<DeletePolicyEngineCommandInput, DeletePolicyEngineCommandOutput>(
  _ep0,
  _mw0,
  "DeletePolicyEngine",
  DeletePolicyEngine$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeletePolicyEngineRequest;
      output: DeletePolicyEngineResponse;
    };
    sdk: {
      input: DeletePolicyEngineCommandInput;
      output: DeletePolicyEngineCommandOutput;
    };
  };
}
