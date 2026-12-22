// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateRegistryRecordRequest, CreateRegistryRecordResponse } from "../models/models_2";
import { CreateRegistryRecord$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateRegistryRecordCommand}.
 */
export interface CreateRegistryRecordCommandInput extends CreateRegistryRecordRequest {}
/**
 * @public
 *
 * The output of {@link CreateRegistryRecordCommand}.
 */
export interface CreateRegistryRecordCommandOutput extends CreateRegistryRecordResponse, __MetadataBearer {}

/**
 * Creates a new registry record within the specified registry. A registry record represents an individual AI resource's metadata in the
 * registry. This could be an MCP server (and associated tools), A2A agent, agent skill, or a custom resource with a custom schema.
 *
 * The record is processed asynchronously and returns HTTP 202 Accepted.
 *
 * @deprecated (since 2026-10-30) Legacy Amazon Bedrock AgentCore Registry reached end of support on 2026-10-30. Use AWS Agent Registry instead.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BedrockAgentCoreControlClient, CreateRegistryRecordCommand } from "@aws-sdk/client-bedrock-agentcore-control"; // ES Modules import
 * // const { BedrockAgentCoreControlClient, CreateRegistryRecordCommand } = require("@aws-sdk/client-bedrock-agentcore-control"); // CommonJS import
 * // import type { BedrockAgentCoreControlClientConfig } from "@aws-sdk/client-bedrock-agentcore-control";
 * const config = {}; // type is BedrockAgentCoreControlClientConfig
 * const client = new BedrockAgentCoreControlClient(config);
 * const input = { // CreateRegistryRecordRequest
 *   registryId: "STRING_VALUE", // required
 *   name: "STRING_VALUE", // required
 *   description: "STRING_VALUE",
 *   descriptorType: "MCP" || "A2A" || "CUSTOM" || "AGENT_SKILLS", // required
 *   descriptors: { // Descriptors
 *     mcp: { // McpDescriptor
 *       server: { // ServerDefinition
 *         schemaVersion: "STRING_VALUE",
 *         inlineContent: "STRING_VALUE",
 *       },
 *       tools: { // ToolsDefinition
 *         protocolVersion: "STRING_VALUE",
 *         inlineContent: "STRING_VALUE",
 *       },
 *     },
 *     a2a: { // A2aDescriptor
 *       agentCard: { // AgentCardDefinition
 *         schemaVersion: "STRING_VALUE",
 *         inlineContent: "STRING_VALUE",
 *       },
 *     },
 *     custom: { // CustomDescriptor
 *       inlineContent: "STRING_VALUE",
 *     },
 *     agentSkills: { // AgentSkillsDescriptor
 *       skillMd: { // SkillMdDefinition
 *         inlineContent: "STRING_VALUE",
 *       },
 *       skillDefinition: { // SkillDefinition
 *         schemaVersion: "STRING_VALUE",
 *         inlineContent: "STRING_VALUE",
 *       },
 *     },
 *   },
 *   recordVersion: "STRING_VALUE",
 *   synchronizationType: "URL",
 *   synchronizationConfiguration: { // SynchronizationConfiguration
 *     fromUrl: { // FromUrlSynchronizationConfiguration
 *       url: "STRING_VALUE", // required
 *       credentialProviderConfigurations: [ // RegistryRecordCredentialProviderConfigurationList
 *         { // RegistryRecordCredentialProviderConfiguration
 *           credentialProviderType: "OAUTH" || "IAM", // required
 *           credentialProvider: { // RegistryRecordCredentialProviderUnion Union: only one key present
 *             oauthCredentialProvider: { // RegistryRecordOAuthCredentialProvider
 *               providerArn: "STRING_VALUE", // required
 *               grantType: "CLIENT_CREDENTIALS",
 *               scopes: [ // ScopeList
 *                 "STRING_VALUE",
 *               ],
 *               customParameters: { // CustomParameterMap
 *                 "<keys>": "STRING_VALUE",
 *               },
 *             },
 *             iamCredentialProvider: { // RegistryRecordIamCredentialProvider
 *               roleArn: "STRING_VALUE",
 *               service: "STRING_VALUE",
 *               region: "STRING_VALUE",
 *             },
 *           },
 *         },
 *       ],
 *     },
 *   },
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new CreateRegistryRecordCommand(input);
 * const response = await client.send(command);
 * // { // CreateRegistryRecordResponse
 * //   recordArn: "STRING_VALUE", // required
 * //   status: "DRAFT" || "PENDING_APPROVAL" || "APPROVED" || "REJECTED" || "DEPRECATED" || "CREATING" || "UPDATING" || "CREATE_FAILED" || "UPDATE_FAILED", // required
 * // };
 *
 * ```
 *
 * @param CreateRegistryRecordCommandInput - {@link CreateRegistryRecordCommandInput}
 * @returns {@link CreateRegistryRecordCommandOutput}
 * @see {@link CreateRegistryRecordCommandInput} for command's `input` shape.
 * @see {@link CreateRegistryRecordCommandOutput} for command's `response` shape.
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
export class CreateRegistryRecordCommand extends command<CreateRegistryRecordCommandInput, CreateRegistryRecordCommandOutput>(
  _ep0,
  _mw0,
  "CreateRegistryRecord",
  CreateRegistryRecord$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateRegistryRecordRequest;
      output: CreateRegistryRecordResponse;
    };
    sdk: {
      input: CreateRegistryRecordCommandInput;
      output: CreateRegistryRecordCommandOutput;
    };
  };
}
