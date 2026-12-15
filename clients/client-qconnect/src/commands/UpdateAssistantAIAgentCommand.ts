// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateAssistantAIAgentRequest, UpdateAssistantAIAgentResponse } from "../models/models_0";
import { UpdateAssistantAIAgent$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateAssistantAIAgentCommand}.
 */
export interface UpdateAssistantAIAgentCommandInput extends UpdateAssistantAIAgentRequest {}
/**
 * @public
 *
 * The output of {@link UpdateAssistantAIAgentCommand}.
 */
export interface UpdateAssistantAIAgentCommandOutput extends UpdateAssistantAIAgentResponse, __MetadataBearer {}

/**
 * Updates the AI Agent that is set for use by default on an Amazon Q in Connect Assistant.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { QConnectClient, UpdateAssistantAIAgentCommand } from "@aws-sdk/client-qconnect"; // ES Modules import
 * // const { QConnectClient, UpdateAssistantAIAgentCommand } = require("@aws-sdk/client-qconnect"); // CommonJS import
 * // import type { QConnectClientConfig } from "@aws-sdk/client-qconnect";
 * const config = {}; // type is QConnectClientConfig
 * const client = new QConnectClient(config);
 * const input = { // UpdateAssistantAIAgentRequest
 *   assistantId: "STRING_VALUE", // required
 *   aiAgentType: "STRING_VALUE", // required
 *   configuration: { // AIAgentConfigurationData
 *     aiAgentId: "STRING_VALUE", // required
 *     enabled: true || false,
 *   },
 *   orchestratorUseCase: "STRING_VALUE",
 * };
 * const command = new UpdateAssistantAIAgentCommand(input);
 * const response = await client.send(command);
 * // { // UpdateAssistantAIAgentResponse
 * //   assistant: { // AssistantData
 * //     assistantId: "STRING_VALUE", // required
 * //     assistantArn: "STRING_VALUE", // required
 * //     name: "STRING_VALUE", // required
 * //     type: "STRING_VALUE", // required
 * //     status: "STRING_VALUE", // required
 * //     description: "STRING_VALUE",
 * //     tags: { // Tags
 * //       "<keys>": "STRING_VALUE",
 * //     },
 * //     serverSideEncryptionConfiguration: { // ServerSideEncryptionConfiguration
 * //       kmsKeyId: "STRING_VALUE",
 * //       replicaKmsKeys: [ // ReplicaKmsKeyList
 * //         { // ReplicaKmsKey
 * //           arn: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //     },
 * //     integrationConfiguration: { // AssistantIntegrationConfiguration
 * //       topicIntegrationArn: "STRING_VALUE",
 * //     },
 * //     capabilityConfiguration: { // AssistantCapabilityConfiguration
 * //       type: "STRING_VALUE",
 * //     },
 * //     aiAgentConfiguration: { // AIAgentConfigurationMap
 * //       "<keys>": { // AIAgentConfigurationData
 * //         aiAgentId: "STRING_VALUE", // required
 * //         enabled: true || false,
 * //       },
 * //     },
 * //     orchestratorConfigurationList: [ // OrchestratorConfigurationList
 * //       { // OrchestratorConfigurationEntry
 * //         aiAgentId: "STRING_VALUE",
 * //         orchestratorUseCase: "STRING_VALUE", // required
 * //       },
 * //     ],
 * //     lastModifiedTime: new Date("TIMESTAMP"),
 * //     lastModifiedRegion: "STRING_VALUE",
 * //     assistantGlobalResiliencyStatus: "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param UpdateAssistantAIAgentCommandInput - {@link UpdateAssistantAIAgentCommandInput}
 * @returns {@link UpdateAssistantAIAgentCommandOutput}
 * @see {@link UpdateAssistantAIAgentCommandInput} for command's `input` shape.
 * @see {@link UpdateAssistantAIAgentCommandOutput} for command's `response` shape.
 * @see {@link QConnectClientResolvedConfig | config} for QConnectClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient access to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request could not be processed because of conflict in the current state of the resource. For example, if you're using a `Create`
 * API (such as `CreateAssistant`) that accepts name, a conflicting resource (usually with the same name) is being created or mutated.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The specified resource does not exist.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The throttling limit has been exceeded.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The input fails to satisfy the constraints specified by a service.
 *
 * @throws {@link QConnectServiceException}
 *
 * Base exception class for all service exceptions from QConnect service.
 *
 * @public
 */
export class UpdateAssistantAIAgentCommand extends command<UpdateAssistantAIAgentCommandInput, UpdateAssistantAIAgentCommandOutput>(
  _ep0,
  _mw0,
  "UpdateAssistantAIAgent",
  UpdateAssistantAIAgent$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateAssistantAIAgentRequest;
      output: UpdateAssistantAIAgentResponse;
    };
    sdk: {
      input: UpdateAssistantAIAgentCommandInput;
      output: UpdateAssistantAIAgentCommandOutput;
    };
  };
}
