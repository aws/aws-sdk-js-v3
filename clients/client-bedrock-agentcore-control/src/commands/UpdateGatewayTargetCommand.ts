// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateGatewayTargetRequest, UpdateGatewayTargetResponse } from "../models/models_2";
import { UpdateGatewayTarget$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateGatewayTargetCommand}.
 */
export interface UpdateGatewayTargetCommandInput extends UpdateGatewayTargetRequest {}
/**
 * @public
 *
 * The output of {@link UpdateGatewayTargetCommand}.
 */
export interface UpdateGatewayTargetCommandOutput extends UpdateGatewayTargetResponse, __MetadataBearer {}

/**
 * Updates an existing gateway target.
 *
 * You cannot update a target that is in a pending authorization state (`CREATE_PENDING_AUTH`, `UPDATE_PENDING_AUTH`, or
 * `SYNCHRONIZE_PENDING_AUTH`). Wait for the authorization to complete or fail before updating the target.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BedrockAgentCoreControlClient, UpdateGatewayTargetCommand } from "@aws-sdk/client-bedrock-agentcore-control"; // ES Modules import
 * // const { BedrockAgentCoreControlClient, UpdateGatewayTargetCommand } = require("@aws-sdk/client-bedrock-agentcore-control"); // CommonJS import
 * // import type { BedrockAgentCoreControlClientConfig } from "@aws-sdk/client-bedrock-agentcore-control";
 * const config = {}; // type is BedrockAgentCoreControlClientConfig
 * const client = new BedrockAgentCoreControlClient(config);
 * const input = { // UpdateGatewayTargetRequest
 *   gatewayIdentifier: "STRING_VALUE", // required
 *   targetId: "STRING_VALUE", // required
 *   name: "STRING_VALUE",
 *   description: "STRING_VALUE",
 *   targetConfiguration: { // TargetConfiguration Union: only one key present
 *     mcp: { // McpTargetConfiguration Union: only one key present
 *       openApiSchema: { // ApiSchemaConfiguration Union: only one key present
 *         s3: { // S3Configuration
 *           uri: "STRING_VALUE",
 *           bucketOwnerAccountId: "STRING_VALUE",
 *         },
 *         inlinePayload: "STRING_VALUE",
 *       },
 *       smithyModel: {//  Union: only one key present
 *         s3: {
 *           uri: "STRING_VALUE",
 *           bucketOwnerAccountId: "STRING_VALUE",
 *         },
 *         inlinePayload: "STRING_VALUE",
 *       },
 *       lambda: { // McpLambdaTargetConfiguration
 *         lambdaArn: "STRING_VALUE", // required
 *         toolSchema: { // ToolSchema Union: only one key present
 *           s3: {
 *             uri: "STRING_VALUE",
 *             bucketOwnerAccountId: "STRING_VALUE",
 *           },
 *           inlinePayload: [ // ToolDefinitions
 *             { // ToolDefinition
 *               name: "STRING_VALUE", // required
 *               description: "STRING_VALUE", // required
 *               inputSchema: { // SchemaDefinition
 *                 type: "string" || "number" || "object" || "array" || "boolean" || "integer", // required
 *                 properties: { // SchemaProperties
 *                   "<keys>": {
 *                     type: "string" || "number" || "object" || "array" || "boolean" || "integer", // required
 *                     properties: {
 *                       "<keys>": "<SchemaDefinition>",
 *                     },
 *                     required: [ // RequiredProperties
 *                       "STRING_VALUE",
 *                     ],
 *                     items: "<SchemaDefinition>",
 *                     description: "STRING_VALUE",
 *                   },
 *                 },
 *                 required: [
 *                   "STRING_VALUE",
 *                 ],
 *                 items: "<SchemaDefinition>",
 *                 description: "STRING_VALUE",
 *               },
 *               outputSchema: "<SchemaDefinition>",
 *             },
 *           ],
 *         },
 *         propagatedHeadersEncoding: "JSON_NESTED" || "JSON_STRING",
 *       },
 *       mcpServer: { // McpServerTargetConfiguration
 *         endpoint: "STRING_VALUE", // required
 *         mcpToolSchema: { // McpToolSchemaConfiguration Union: only one key present
 *           s3: {
 *             uri: "STRING_VALUE",
 *             bucketOwnerAccountId: "STRING_VALUE",
 *           },
 *           inlinePayload: "STRING_VALUE",
 *         },
 *         listingMode: "DEFAULT" || "DYNAMIC",
 *         resourcePriority: Number("int"),
 *       },
 *       apiGateway: { // ApiGatewayTargetConfiguration
 *         restApiId: "STRING_VALUE", // required
 *         stage: "STRING_VALUE", // required
 *         apiGatewayToolConfiguration: { // ApiGatewayToolConfiguration
 *           toolOverrides: [ // ApiGatewayToolOverrides
 *             { // ApiGatewayToolOverride
 *               name: "STRING_VALUE", // required
 *               description: "STRING_VALUE",
 *               path: "STRING_VALUE", // required
 *               method: "GET" || "DELETE" || "HEAD" || "OPTIONS" || "PATCH" || "PUT" || "POST", // required
 *             },
 *           ],
 *           toolFilters: [ // ApiGatewayToolFilters // required
 *             { // ApiGatewayToolFilter
 *               filterPath: "STRING_VALUE", // required
 *               methods: [ // RestApiMethods // required
 *                 "GET" || "DELETE" || "HEAD" || "OPTIONS" || "PATCH" || "PUT" || "POST",
 *               ],
 *             },
 *           ],
 *         },
 *       },
 *       connector: { // ConnectorTargetConfiguration
 *         source: { // ConnectorSource
 *           connectorId: "STRING_VALUE", // required
 *           version: "STRING_VALUE",
 *         },
 *         enabled: [ // EnabledConnectors
 *           "STRING_VALUE",
 *         ],
 *         configurations: [ // ConnectorConfigurations
 *           { // ConnectorConfiguration
 *             name: "STRING_VALUE", // required
 *             description: "STRING_VALUE",
 *             parameterValues: "DOCUMENT_VALUE",
 *             parameterOverrides: [ // ConnectorParameterOverrides
 *               { // ConnectorParameterOverride
 *                 path: "STRING_VALUE", // required
 *                 description: "STRING_VALUE",
 *                 visible: true || false,
 *               },
 *             ],
 *           },
 *         ],
 *       },
 *     },
 *     http: { // HttpTargetConfiguration Union: only one key present
 *       agentcoreRuntime: { // RuntimeTargetConfiguration
 *         arn: "STRING_VALUE", // required
 *         qualifier: "STRING_VALUE",
 *         schema: { // HttpApiSchemaConfiguration
 *           source: {//  Union: only one key present
 *             s3: "<S3Configuration>",
 *             inlinePayload: "STRING_VALUE",
 *           },
 *         },
 *       },
 *       passthrough: { // PassthroughTargetConfiguration
 *         endpoint: "STRING_VALUE", // required
 *         protocolType: "MCP" || "A2A" || "INFERENCE" || "CUSTOM", // required
 *         schema: {
 *           source: {//  Union: only one key present
 *             s3: "<S3Configuration>",
 *             inlinePayload: "STRING_VALUE",
 *           },
 *         },
 *         stickinessConfiguration: { // StickinessConfiguration
 *           identifier: "STRING_VALUE", // required
 *           timeout: Number("int"),
 *           compositeIdentifier: [ // CompositeIdentifierList
 *             "STRING_VALUE",
 *           ],
 *         },
 *         staticQueryParameters: { // StaticQueryParameters
 *           "<keys>": "STRING_VALUE",
 *         },
 *         staticQueryParameterConflictResolution: "CLIENT_OVERRIDE" || "STATIC_OVERRIDE",
 *       },
 *       connector: { // HttpConnectorTargetConfiguration
 *         source: { // HttpConnectorSource
 *           connectorId: "STRING_VALUE", // required
 *         },
 *         parameters: { // HttpConnectorParameters
 *           "<keys>": "STRING_VALUE",
 *         },
 *       },
 *     },
 *     inference: { // InferenceTargetConfiguration Union: only one key present
 *       connector: { // InferenceConnectorTargetConfiguration
 *         source: { // InferenceConnectorSource
 *           connectorId: "STRING_VALUE", // required
 *         },
 *       },
 *       provider: { // InferenceProviderTargetConfiguration
 *         endpoint: "STRING_VALUE", // required
 *         modelMapping: { // ModelMapping
 *           providerPrefix: { // ProviderPrefix
 *             strip: true || false,
 *             separator: "STRING_VALUE",
 *           },
 *         },
 *         operations: [ // InferenceOperationConfigurations
 *           { // InferenceOperationConfiguration
 *             path: "STRING_VALUE", // required
 *             providerPath: "STRING_VALUE",
 *             models: [ // ModelEntries
 *               { // ModelEntry
 *                 model: "STRING_VALUE", // required
 *               },
 *             ],
 *           },
 *         ],
 *       },
 *     },
 *   },
 *   credentialProviderConfigurations: [ // CredentialProviderConfigurations
 *     { // CredentialProviderConfiguration
 *       credentialProviderType: "GATEWAY_IAM_ROLE" || "OAUTH" || "API_KEY" || "CALLER_IAM_CREDENTIALS" || "JWT_PASSTHROUGH" || "JWT_SVID", // required
 *       credentialProvider: { // CredentialProvider Union: only one key present
 *         oauthCredentialProvider: { // OAuthCredentialProvider
 *           providerArn: "STRING_VALUE", // required
 *           scopes: [ // OAuthScopes // required
 *             "STRING_VALUE",
 *           ],
 *           customParameters: { // OAuthCustomParameters
 *             "<keys>": "STRING_VALUE",
 *           },
 *           grantType: "CLIENT_CREDENTIALS" || "AUTHORIZATION_CODE" || "TOKEN_EXCHANGE",
 *           defaultReturnUrl: "STRING_VALUE",
 *           enableScopeDiscovery: true || false,
 *         },
 *         apiKeyCredentialProvider: { // GatewayApiKeyCredentialProvider
 *           providerArn: "STRING_VALUE", // required
 *           credentialParameterName: "STRING_VALUE",
 *           credentialPrefix: "STRING_VALUE",
 *           credentialLocation: "HEADER" || "QUERY_PARAMETER",
 *         },
 *         iamCredentialProvider: { // IamCredentialProvider
 *           service: "STRING_VALUE", // required
 *           region: "STRING_VALUE",
 *         },
 *         svidCredentialProvider: { // SvidCredentialProvider
 *           audiences: [ // JWTSvidAudienceList
 *             "STRING_VALUE",
 *           ],
 *           signingAlgorithm: "RS256" || "ES384",
 *         },
 *       },
 *     },
 *   ],
 *   metadataConfiguration: { // MetadataConfiguration
 *     allowedRequestHeaders: [ // AllowedRequestHeaders
 *       "STRING_VALUE",
 *     ],
 *     allowedQueryParameters: [ // AllowedQueryParameters
 *       "STRING_VALUE",
 *     ],
 *     allowedResponseHeaders: [ // AllowedResponseHeaders
 *       "STRING_VALUE",
 *     ],
 *   },
 *   privateEndpoint: { // PrivateEndpoint Union: only one key present
 *     selfManagedLatticeResource: { // SelfManagedLatticeResource Union: only one key present
 *       resourceConfigurationIdentifier: "STRING_VALUE",
 *     },
 *     managedVpcResource: { // ManagedVpcResource
 *       vpcIdentifier: "STRING_VALUE", // required
 *       subnetIds: [ // SubnetIds // required
 *         "STRING_VALUE",
 *       ],
 *       endpointIpAddressType: "IPV4" || "IPV6", // required
 *       securityGroupIds: [ // SecurityGroupIds
 *         "STRING_VALUE",
 *       ],
 *       tags: { // TagsMap
 *         "<keys>": "STRING_VALUE",
 *       },
 *       routingDomain: "STRING_VALUE",
 *     },
 *   },
 *   certificateConfigurations: [ // CertificateConfigurationList
 *     { // CertificateConfiguration Union: only one key present
 *       s3: { // S3CertificateConfiguration
 *         uri: "STRING_VALUE", // required
 *         bucketOwnerAccountId: "STRING_VALUE",
 *       },
 *       secretsManager: { // SecretsManagerCertificateConfiguration
 *         secretArn: "STRING_VALUE", // required
 *       },
 *     },
 *   ],
 * };
 * const command = new UpdateGatewayTargetCommand(input);
 * const response = await client.send(command);
 * // { // UpdateGatewayTargetResponse
 * //   gatewayArn: "STRING_VALUE", // required
 * //   targetId: "STRING_VALUE", // required
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * //   status: "CREATING" || "UPDATING" || "UPDATE_UNSUCCESSFUL" || "DELETING" || "READY" || "FAILED" || "SYNCHRONIZING" || "SYNCHRONIZE_UNSUCCESSFUL" || "CREATE_PENDING_AUTH" || "UPDATE_PENDING_AUTH" || "SYNCHRONIZE_PENDING_AUTH", // required
 * //   statusReasons: [ // StatusReasons
 * //     "STRING_VALUE",
 * //   ],
 * //   name: "STRING_VALUE", // required
 * //   description: "STRING_VALUE",
 * //   targetConfiguration: { // TargetConfiguration Union: only one key present
 * //     mcp: { // McpTargetConfiguration Union: only one key present
 * //       openApiSchema: { // ApiSchemaConfiguration Union: only one key present
 * //         s3: { // S3Configuration
 * //           uri: "STRING_VALUE",
 * //           bucketOwnerAccountId: "STRING_VALUE",
 * //         },
 * //         inlinePayload: "STRING_VALUE",
 * //       },
 * //       smithyModel: {//  Union: only one key present
 * //         s3: {
 * //           uri: "STRING_VALUE",
 * //           bucketOwnerAccountId: "STRING_VALUE",
 * //         },
 * //         inlinePayload: "STRING_VALUE",
 * //       },
 * //       lambda: { // McpLambdaTargetConfiguration
 * //         lambdaArn: "STRING_VALUE", // required
 * //         toolSchema: { // ToolSchema Union: only one key present
 * //           s3: {
 * //             uri: "STRING_VALUE",
 * //             bucketOwnerAccountId: "STRING_VALUE",
 * //           },
 * //           inlinePayload: [ // ToolDefinitions
 * //             { // ToolDefinition
 * //               name: "STRING_VALUE", // required
 * //               description: "STRING_VALUE", // required
 * //               inputSchema: { // SchemaDefinition
 * //                 type: "string" || "number" || "object" || "array" || "boolean" || "integer", // required
 * //                 properties: { // SchemaProperties
 * //                   "<keys>": {
 * //                     type: "string" || "number" || "object" || "array" || "boolean" || "integer", // required
 * //                     properties: {
 * //                       "<keys>": "<SchemaDefinition>",
 * //                     },
 * //                     required: [ // RequiredProperties
 * //                       "STRING_VALUE",
 * //                     ],
 * //                     items: "<SchemaDefinition>",
 * //                     description: "STRING_VALUE",
 * //                   },
 * //                 },
 * //                 required: [
 * //                   "STRING_VALUE",
 * //                 ],
 * //                 items: "<SchemaDefinition>",
 * //                 description: "STRING_VALUE",
 * //               },
 * //               outputSchema: "<SchemaDefinition>",
 * //             },
 * //           ],
 * //         },
 * //         propagatedHeadersEncoding: "JSON_NESTED" || "JSON_STRING",
 * //       },
 * //       mcpServer: { // McpServerTargetConfiguration
 * //         endpoint: "STRING_VALUE", // required
 * //         mcpToolSchema: { // McpToolSchemaConfiguration Union: only one key present
 * //           s3: {
 * //             uri: "STRING_VALUE",
 * //             bucketOwnerAccountId: "STRING_VALUE",
 * //           },
 * //           inlinePayload: "STRING_VALUE",
 * //         },
 * //         listingMode: "DEFAULT" || "DYNAMIC",
 * //         resourcePriority: Number("int"),
 * //       },
 * //       apiGateway: { // ApiGatewayTargetConfiguration
 * //         restApiId: "STRING_VALUE", // required
 * //         stage: "STRING_VALUE", // required
 * //         apiGatewayToolConfiguration: { // ApiGatewayToolConfiguration
 * //           toolOverrides: [ // ApiGatewayToolOverrides
 * //             { // ApiGatewayToolOverride
 * //               name: "STRING_VALUE", // required
 * //               description: "STRING_VALUE",
 * //               path: "STRING_VALUE", // required
 * //               method: "GET" || "DELETE" || "HEAD" || "OPTIONS" || "PATCH" || "PUT" || "POST", // required
 * //             },
 * //           ],
 * //           toolFilters: [ // ApiGatewayToolFilters // required
 * //             { // ApiGatewayToolFilter
 * //               filterPath: "STRING_VALUE", // required
 * //               methods: [ // RestApiMethods // required
 * //                 "GET" || "DELETE" || "HEAD" || "OPTIONS" || "PATCH" || "PUT" || "POST",
 * //               ],
 * //             },
 * //           ],
 * //         },
 * //       },
 * //       connector: { // ConnectorTargetConfiguration
 * //         source: { // ConnectorSource
 * //           connectorId: "STRING_VALUE", // required
 * //           version: "STRING_VALUE",
 * //         },
 * //         enabled: [ // EnabledConnectors
 * //           "STRING_VALUE",
 * //         ],
 * //         configurations: [ // ConnectorConfigurations
 * //           { // ConnectorConfiguration
 * //             name: "STRING_VALUE", // required
 * //             description: "STRING_VALUE",
 * //             parameterValues: "DOCUMENT_VALUE",
 * //             parameterOverrides: [ // ConnectorParameterOverrides
 * //               { // ConnectorParameterOverride
 * //                 path: "STRING_VALUE", // required
 * //                 description: "STRING_VALUE",
 * //                 visible: true || false,
 * //               },
 * //             ],
 * //           },
 * //         ],
 * //       },
 * //     },
 * //     http: { // HttpTargetConfiguration Union: only one key present
 * //       agentcoreRuntime: { // RuntimeTargetConfiguration
 * //         arn: "STRING_VALUE", // required
 * //         qualifier: "STRING_VALUE",
 * //         schema: { // HttpApiSchemaConfiguration
 * //           source: {//  Union: only one key present
 * //             s3: "<S3Configuration>",
 * //             inlinePayload: "STRING_VALUE",
 * //           },
 * //         },
 * //       },
 * //       passthrough: { // PassthroughTargetConfiguration
 * //         endpoint: "STRING_VALUE", // required
 * //         protocolType: "MCP" || "A2A" || "INFERENCE" || "CUSTOM", // required
 * //         schema: {
 * //           source: {//  Union: only one key present
 * //             s3: "<S3Configuration>",
 * //             inlinePayload: "STRING_VALUE",
 * //           },
 * //         },
 * //         stickinessConfiguration: { // StickinessConfiguration
 * //           identifier: "STRING_VALUE", // required
 * //           timeout: Number("int"),
 * //           compositeIdentifier: [ // CompositeIdentifierList
 * //             "STRING_VALUE",
 * //           ],
 * //         },
 * //         staticQueryParameters: { // StaticQueryParameters
 * //           "<keys>": "STRING_VALUE",
 * //         },
 * //         staticQueryParameterConflictResolution: "CLIENT_OVERRIDE" || "STATIC_OVERRIDE",
 * //       },
 * //       connector: { // HttpConnectorTargetConfiguration
 * //         source: { // HttpConnectorSource
 * //           connectorId: "STRING_VALUE", // required
 * //         },
 * //         parameters: { // HttpConnectorParameters
 * //           "<keys>": "STRING_VALUE",
 * //         },
 * //       },
 * //     },
 * //     inference: { // InferenceTargetConfiguration Union: only one key present
 * //       connector: { // InferenceConnectorTargetConfiguration
 * //         source: { // InferenceConnectorSource
 * //           connectorId: "STRING_VALUE", // required
 * //         },
 * //       },
 * //       provider: { // InferenceProviderTargetConfiguration
 * //         endpoint: "STRING_VALUE", // required
 * //         modelMapping: { // ModelMapping
 * //           providerPrefix: { // ProviderPrefix
 * //             strip: true || false,
 * //             separator: "STRING_VALUE",
 * //           },
 * //         },
 * //         operations: [ // InferenceOperationConfigurations
 * //           { // InferenceOperationConfiguration
 * //             path: "STRING_VALUE", // required
 * //             providerPath: "STRING_VALUE",
 * //             models: [ // ModelEntries
 * //               { // ModelEntry
 * //                 model: "STRING_VALUE", // required
 * //               },
 * //             ],
 * //           },
 * //         ],
 * //       },
 * //     },
 * //   },
 * //   credentialProviderConfigurations: [ // CredentialProviderConfigurations // required
 * //     { // CredentialProviderConfiguration
 * //       credentialProviderType: "GATEWAY_IAM_ROLE" || "OAUTH" || "API_KEY" || "CALLER_IAM_CREDENTIALS" || "JWT_PASSTHROUGH" || "JWT_SVID", // required
 * //       credentialProvider: { // CredentialProvider Union: only one key present
 * //         oauthCredentialProvider: { // OAuthCredentialProvider
 * //           providerArn: "STRING_VALUE", // required
 * //           scopes: [ // OAuthScopes // required
 * //             "STRING_VALUE",
 * //           ],
 * //           customParameters: { // OAuthCustomParameters
 * //             "<keys>": "STRING_VALUE",
 * //           },
 * //           grantType: "CLIENT_CREDENTIALS" || "AUTHORIZATION_CODE" || "TOKEN_EXCHANGE",
 * //           defaultReturnUrl: "STRING_VALUE",
 * //           enableScopeDiscovery: true || false,
 * //         },
 * //         apiKeyCredentialProvider: { // GatewayApiKeyCredentialProvider
 * //           providerArn: "STRING_VALUE", // required
 * //           credentialParameterName: "STRING_VALUE",
 * //           credentialPrefix: "STRING_VALUE",
 * //           credentialLocation: "HEADER" || "QUERY_PARAMETER",
 * //         },
 * //         iamCredentialProvider: { // IamCredentialProvider
 * //           service: "STRING_VALUE", // required
 * //           region: "STRING_VALUE",
 * //         },
 * //         svidCredentialProvider: { // SvidCredentialProvider
 * //           audiences: [ // JWTSvidAudienceList
 * //             "STRING_VALUE",
 * //           ],
 * //           signingAlgorithm: "RS256" || "ES384",
 * //         },
 * //       },
 * //     },
 * //   ],
 * //   lastSynchronizedAt: new Date("TIMESTAMP"),
 * //   metadataConfiguration: { // MetadataConfiguration
 * //     allowedRequestHeaders: [ // AllowedRequestHeaders
 * //       "STRING_VALUE",
 * //     ],
 * //     allowedQueryParameters: [ // AllowedQueryParameters
 * //       "STRING_VALUE",
 * //     ],
 * //     allowedResponseHeaders: [ // AllowedResponseHeaders
 * //       "STRING_VALUE",
 * //     ],
 * //   },
 * //   privateEndpoint: { // PrivateEndpoint Union: only one key present
 * //     selfManagedLatticeResource: { // SelfManagedLatticeResource Union: only one key present
 * //       resourceConfigurationIdentifier: "STRING_VALUE",
 * //     },
 * //     managedVpcResource: { // ManagedVpcResource
 * //       vpcIdentifier: "STRING_VALUE", // required
 * //       subnetIds: [ // SubnetIds // required
 * //         "STRING_VALUE",
 * //       ],
 * //       endpointIpAddressType: "IPV4" || "IPV6", // required
 * //       securityGroupIds: [ // SecurityGroupIds
 * //         "STRING_VALUE",
 * //       ],
 * //       tags: { // TagsMap
 * //         "<keys>": "STRING_VALUE",
 * //       },
 * //       routingDomain: "STRING_VALUE",
 * //     },
 * //   },
 * //   privateEndpointManagedResources: [ // PrivateEndpointManagedResources
 * //     { // ManagedResourceDetails
 * //       domain: "STRING_VALUE",
 * //       resourceGatewayArn: "STRING_VALUE",
 * //       resourceAssociationArn: "STRING_VALUE",
 * //     },
 * //   ],
 * //   authorizationData: { // AuthorizationData Union: only one key present
 * //     oauth2: { // OAuth2AuthorizationData
 * //       authorizationUrl: "STRING_VALUE", // required
 * //       userId: "STRING_VALUE",
 * //     },
 * //   },
 * //   protocolType: "MCP" || "HTTP",
 * //   certificateConfigurations: [ // CertificateConfigurationList
 * //     { // CertificateConfiguration Union: only one key present
 * //       s3: { // S3CertificateConfiguration
 * //         uri: "STRING_VALUE", // required
 * //         bucketOwnerAccountId: "STRING_VALUE",
 * //       },
 * //       secretsManager: { // SecretsManagerCertificateConfiguration
 * //         secretArn: "STRING_VALUE", // required
 * //       },
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param UpdateGatewayTargetCommandInput - {@link UpdateGatewayTargetCommandInput}
 * @returns {@link UpdateGatewayTargetCommandOutput}
 * @see {@link UpdateGatewayTargetCommandInput} for command's `input` shape.
 * @see {@link UpdateGatewayTargetCommandOutput} for command's `response` shape.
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
export class UpdateGatewayTargetCommand extends command<UpdateGatewayTargetCommandInput, UpdateGatewayTargetCommandOutput>(
  _ep0,
  _mw0,
  "UpdateGatewayTarget",
  UpdateGatewayTarget$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateGatewayTargetRequest;
      output: UpdateGatewayTargetResponse;
    };
    sdk: {
      input: UpdateGatewayTargetCommandInput;
      output: UpdateGatewayTargetCommandOutput;
    };
  };
}
