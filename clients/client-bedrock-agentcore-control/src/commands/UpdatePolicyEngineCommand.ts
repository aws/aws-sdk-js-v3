// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdatePolicyEngineRequest, UpdatePolicyEngineResponse } from "../models/models_2";
import { UpdatePolicyEngine$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdatePolicyEngineCommand}.
 */
export interface UpdatePolicyEngineCommandInput extends UpdatePolicyEngineRequest {}
/**
 * @public
 *
 * The output of {@link UpdatePolicyEngineCommand}.
 */
export interface UpdatePolicyEngineCommandOutput extends UpdatePolicyEngineResponse, __MetadataBearer {}

/**
 * Updates an existing policy engine within the AgentCore Policy system. This operation allows modification of the policy engine
 * description while maintaining its identity. This is an asynchronous operation. Use the `GetPolicyEngine` operation to poll the `status`
 * field to track completion.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BedrockAgentCoreControlClient, UpdatePolicyEngineCommand } from "@aws-sdk/client-bedrock-agentcore-control"; // ES Modules import
 * // const { BedrockAgentCoreControlClient, UpdatePolicyEngineCommand } = require("@aws-sdk/client-bedrock-agentcore-control"); // CommonJS import
 * // import type { BedrockAgentCoreControlClientConfig } from "@aws-sdk/client-bedrock-agentcore-control";
 * const config = {}; // type is BedrockAgentCoreControlClientConfig
 * const client = new BedrockAgentCoreControlClient(config);
 * const input = { // UpdatePolicyEngineRequest
 *   policyEngineId: "STRING_VALUE", // required
 *   description: { // UpdatedDescription
 *     optionalValue: "STRING_VALUE",
 *   },
 *   policyInformationProviderConfiguration: { // UpdatePolicyInformationProviderConfigurations
 *     "<keys>": { // UpdatedPolicyInformationProviderConfiguration
 *       providerConfiguration: { // UpdatePolicyInformationProviderConfiguration
 *         credentialProvider: { // PolicyInformationProviderCredentialProvider Union: only one key present
 *           apiKey: { // PolicyInformationProviderApiKeyCredentialProvider
 *             arn: "STRING_VALUE", // required
 *           },
 *           iam: {},
 *         },
 *         url: { // UpdatedPolicyInformationProviderUrl
 *           optionalValue: "STRING_VALUE",
 *         },
 *       },
 *     },
 *   },
 * };
 * const command = new UpdatePolicyEngineCommand(input);
 * const response = await client.send(command);
 * // { // UpdatePolicyEngineResponse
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
 * @param UpdatePolicyEngineCommandInput - {@link UpdatePolicyEngineCommandInput}
 * @returns {@link UpdatePolicyEngineCommandOutput}
 * @see {@link UpdatePolicyEngineCommandInput} for command's `input` shape.
 * @see {@link UpdatePolicyEngineCommandOutput} for command's `response` shape.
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
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * This exception is thrown when a resource referenced by the operation does not exist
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
export class UpdatePolicyEngineCommand extends command<UpdatePolicyEngineCommandInput, UpdatePolicyEngineCommandOutput>(
  _ep0,
  _mw0,
  "UpdatePolicyEngine",
  UpdatePolicyEngine$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdatePolicyEngineRequest;
      output: UpdatePolicyEngineResponse;
    };
    sdk: {
      input: UpdatePolicyEngineCommandInput;
      output: UpdatePolicyEngineCommandOutput;
    };
  };
}
