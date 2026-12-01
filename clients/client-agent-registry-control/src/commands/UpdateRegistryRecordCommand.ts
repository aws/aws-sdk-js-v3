// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateRegistryRecordRequest, UpdateRegistryRecordResponse } from "../models/models_0";
import { UpdateRegistryRecord$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateRegistryRecordCommand}.
 */
export interface UpdateRegistryRecordCommandInput extends UpdateRegistryRecordRequest {}
/**
 * @public
 *
 * The output of {@link UpdateRegistryRecordCommand}.
 */
export interface UpdateRegistryRecordCommandOutput extends UpdateRegistryRecordResponse, __MetadataBearer {}

/**
 * <p>Updates a registry record. The update is asynchronous: the operation returns the record with the <code>UPDATING</code> status while the registry processes it. If a GitHub user must first authorize access to the record's skill source, the operation returns the record with the <code>UPDATE_PENDING_AUTH</code> status instead. Fields that use update wrappers follow PATCH semantics: omit the field to leave it unchanged.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AgentRegistryControlClient, UpdateRegistryRecordCommand } from "@aws-sdk/client-agent-registry-control"; // ES Modules import
 * // const { AgentRegistryControlClient, UpdateRegistryRecordCommand } = require("@aws-sdk/client-agent-registry-control"); // CommonJS import
 * // import type { AgentRegistryControlClientConfig } from "@aws-sdk/client-agent-registry-control";
 * const config = {}; // type is AgentRegistryControlClientConfig
 * const client = new AgentRegistryControlClient(config);
 * const input = { // UpdateRegistryRecordRequest
 *   registryId: "STRING_VALUE", // required
 *   recordId: "STRING_VALUE", // required
 *   name: "STRING_VALUE",
 *   displayName: { // UpdatedDisplayName
 *     optionalValue: "STRING_VALUE",
 *   },
 *   description: { // UpdatedDescription
 *     optionalValue: "STRING_VALUE",
 *   },
 *   recordType: "MCP" || "AGENT" || "CUSTOM" || "SKILL" || "GATEWAY" || "WEB_BOT",
 *   descriptors: { // UpdatedDescriptors
 *     optionalValue: { // UpdatedDescriptorsFields
 *       mcpServer: { // UpdatedMcpServerDescriptor
 *         optionalValue: { // UpdatedMcpServerDescriptorFields
 *           data: { // UpdatedDescriptorData
 *             optionalValue: "STRING_VALUE",
 *           },
 *           dataSchemaVersion: { // UpdatedDataSchemaVersion
 *             optionalValue: "STRING_VALUE",
 *           },
 *           source: { // UpdatedDescriptorSource
 *             optionalValue: { // DescriptorSource
 *               fromUrl: { // DescriptorSourceFromUrl
 *                 url: "STRING_VALUE", // required
 *                 credentialProviderConfigurations: [ // RegistryRecordCredentialProviderConfigurationList
 *                   { // RegistryRecordCredentialProviderConfiguration
 *                     credentialProviderType: "OAUTH" || "IAM", // required
 *                     credentialProvider: { // RegistryRecordCredentialProviderUnion Union: only one key present
 *                       oauthCredentialProvider: { // RegistryRecordOAuthCredentialProvider
 *                         providerArn: "STRING_VALUE", // required
 *                         grantType: "CLIENT_CREDENTIALS" || "AUTHORIZATION_CODE",
 *                         scopes: [ // ScopeList
 *                           "STRING_VALUE",
 *                         ],
 *                         customParameters: { // CustomParameterMap
 *                           "<keys>": "STRING_VALUE",
 *                         },
 *                         returnUrl: "STRING_VALUE",
 *                       },
 *                       iamCredentialProvider: { // RegistryRecordIamCredentialProvider
 *                         roleArn: "STRING_VALUE",
 *                         service: "STRING_VALUE",
 *                         region: "STRING_VALUE",
 *                       },
 *                     },
 *                   },
 *                 ],
 *               },
 *             },
 *           },
 *           additionalData: { // UpdatedMcpServerAdditionalData
 *             optionalValue: { // UpdatedMcpServerAdditionalDataFields
 *               tools: { // UpdatedMcpToolsDescriptor
 *                 optionalValue: { // UpdatedMcpToolsDescriptorFields
 *                   data: {
 *                     optionalValue: "STRING_VALUE",
 *                   },
 *                   dataSchemaVersion: {
 *                     optionalValue: "STRING_VALUE",
 *                   },
 *                 },
 *               },
 *             },
 *           },
 *         },
 *       },
 *       a2aAgentCard: { // UpdatedA2aAgentCardDescriptor
 *         optionalValue: { // UpdatedA2aAgentCardDescriptorFields
 *           data: {
 *             optionalValue: "STRING_VALUE",
 *           },
 *           dataSchemaVersion: {
 *             optionalValue: "STRING_VALUE",
 *           },
 *           source: {
 *             optionalValue: {
 *               fromUrl: {
 *                 url: "STRING_VALUE", // required
 *                 credentialProviderConfigurations: [
 *                   {
 *                     credentialProviderType: "OAUTH" || "IAM", // required
 *                     credentialProvider: {//  Union: only one key present
 *                       oauthCredentialProvider: {
 *                         providerArn: "STRING_VALUE", // required
 *                         grantType: "CLIENT_CREDENTIALS" || "AUTHORIZATION_CODE",
 *                         scopes: [
 *                           "STRING_VALUE",
 *                         ],
 *                         customParameters: {
 *                           "<keys>": "STRING_VALUE",
 *                         },
 *                         returnUrl: "STRING_VALUE",
 *                       },
 *                       iamCredentialProvider: {
 *                         roleArn: "STRING_VALUE",
 *                         service: "STRING_VALUE",
 *                         region: "STRING_VALUE",
 *                       },
 *                     },
 *                   },
 *                 ],
 *               },
 *             },
 *           },
 *         },
 *       },
 *       agentSkillsDefinition: { // UpdatedAgentSkillsDefinitionDescriptor
 *         optionalValue: { // UpdatedAgentSkillsDefinitionDescriptorFields
 *           data: {
 *             optionalValue: "STRING_VALUE",
 *           },
 *           dataSchemaVersion: {
 *             optionalValue: "STRING_VALUE",
 *           },
 *           additionalData: { // UpdatedAgentSkillsAdditionalData
 *             optionalValue: { // UpdatedAgentSkillsAdditionalDataFields
 *               skillMd: { // UpdatedAgentSkillsMdDescriptor
 *                 optionalValue: { // UpdatedAgentSkillsMdDescriptorFields
 *                   data: {
 *                     optionalValue: "STRING_VALUE",
 *                   },
 *                   dataSchemaVersion: {
 *                     optionalValue: "STRING_VALUE",
 *                   },
 *                   source: {
 *                     optionalValue: {
 *                       fromUrl: {
 *                         url: "STRING_VALUE", // required
 *                         credentialProviderConfigurations: [
 *                           {
 *                             credentialProviderType: "OAUTH" || "IAM", // required
 *                             credentialProvider: {//  Union: only one key present
 *                               oauthCredentialProvider: {
 *                                 providerArn: "STRING_VALUE", // required
 *                                 grantType: "CLIENT_CREDENTIALS" || "AUTHORIZATION_CODE",
 *                                 scopes: [
 *                                   "STRING_VALUE",
 *                                 ],
 *                                 customParameters: {
 *                                   "<keys>": "STRING_VALUE",
 *                                 },
 *                                 returnUrl: "STRING_VALUE",
 *                               },
 *                               iamCredentialProvider: {
 *                                 roleArn: "STRING_VALUE",
 *                                 service: "STRING_VALUE",
 *                                 region: "STRING_VALUE",
 *                               },
 *                             },
 *                           },
 *                         ],
 *                       },
 *                     },
 *                   },
 *                 },
 *               },
 *               skillPackage: { // UpdatedAgentSkillsPackageDescriptor
 *                 optionalValue: { // AgentSkillsPackageDescriptor
 *                   source: "<DescriptorSource>",
 *                 },
 *               },
 *               repositoryProvider: { // UpdatedAgentSkillsRepositoryProvider
 *                 optionalValue: "GITHUB",
 *               },
 *               sourceConfiguration: { // UpdatedAgentSkillsSourceConfiguration
 *                 optionalValue: { // AgentSkillsSourceConfiguration Union: only one key present
 *                   s3: { // S3SourceConfiguration
 *                     bucketOwnerAccountId: "STRING_VALUE",
 *                   },
 *                 },
 *               },
 *             },
 *           },
 *         },
 *       },
 *       custom: { // UpdatedCustomDescriptor
 *         optionalValue: { // UpdatedCustomDescriptorFields
 *           data: "<UpdatedDescriptorData>",
 *         },
 *       },
 *       http: { // UpdatedHttpDescriptor
 *         optionalValue: { // UpdatedHttpDescriptorFields
 *           source: {
 *             optionalValue: "<DescriptorSource>",
 *           },
 *         },
 *       },
 *       agui: { // UpdatedAgUiDescriptor
 *         optionalValue: { // UpdatedAgUiDescriptorFields
 *           source: {
 *             optionalValue: "<DescriptorSource>",
 *           },
 *         },
 *       },
 *       signatureAgentCard: { // UpdatedSignatureAgentCardDescriptor
 *         optionalValue: { // UpdatedSignatureAgentCardDescriptorFields
 *           data: "<UpdatedDescriptorData>",
 *           dataSchemaVersion: "<UpdatedDataSchemaVersion>",
 *           source: "<UpdatedDescriptorSource>",
 *           additionalData: { // UpdatedSignatureAgentCardAdditionalData
 *             optionalValue: { // UpdatedSignatureAgentCardAdditionalDataFields
 *               category: { // UpdatedBotCategory
 *                 optionalValue: "advertising" || "archiver" || "content_fetcher" || "email_client" || "http_library" || "link_checker" || "miscellaneous" || "monitoring" || "page_preview" || "scraping_framework" || "search_engine" || "security" || "seo" || "social_media" || "ai_training" || "ai_search" || "ai_assistant" || "ai_content_optimization",
 *               },
 *             },
 *           },
 *         },
 *       },
 *     },
 *   },
 *   artifact: { // UpdatedRegistryRecordArtifact
 *     optionalValue: { // RegistryRecordArtifactUpload
 *       content: new Uint8Array(), // e.g. Buffer.from("") or new TextEncoder().encode("")       // required
 *       sha256: "STRING_VALUE",
 *     },
 *   },
 *   recordVersion: "STRING_VALUE",
 *   customMetadata: { // UpdatedCustomMetadataMap
 *     optionalValue: "DOCUMENT_VALUE",
 *   },
 *   triggerSynchronization: true || false,
 *   forceAuthentication: true || false,
 *   provenance: [ // ProvenanceList
 *     { // Provenance
 *       relation: "DETECTED_FROM", // required
 *       sourceId: "STRING_VALUE", // required
 *       sourceType: "AWS::BedrockAgentCore::Runtime" || "AWS::BedrockAgentCore::Gateway" || "AWS::QuickSight::Agent" || "AWS::DevOpsAgent::AgentSpace" || "AWS::EKS::Deployment",
 *       sourceDetails: { // SourceDetails Union: only one key present
 *         agentcoreRuntime: { // AgentCoreRuntimeSourceDetails
 *           protocolConfiguration: { // AgentCoreRuntimeProtocolConfiguration
 *             serverProtocol: "HTTP" || "A2A" || "MCP" || "AGUI",
 *           },
 *           authorizerConfiguration: { // AuthorizerConfiguration Union: only one key present
 *             customJWTAuthorizer: { // CustomJWTAuthorizerConfiguration
 *               discoveryUrl: "STRING_VALUE", // required
 *               allowedAudience: [ // AllowedAudienceList
 *                 "STRING_VALUE",
 *               ],
 *               allowedClients: [ // AllowedClientsList
 *                 "STRING_VALUE",
 *               ],
 *               allowedScopes: [ // AllowedScopesType
 *                 "STRING_VALUE",
 *               ],
 *               customClaims: [ // CustomClaimValidationsType
 *                 { // CustomClaimValidationType
 *                   inboundTokenClaimName: "STRING_VALUE", // required
 *                   inboundTokenClaimValueType: "STRING" || "STRING_ARRAY", // required
 *                   authorizingClaimMatchValue: { // AuthorizingClaimMatchValueType
 *                     claimMatchValue: { // ClaimMatchValueType Union: only one key present
 *                       matchValueString: "STRING_VALUE",
 *                       matchValueStringList: [ // MatchValueStringList
 *                         "STRING_VALUE",
 *                       ],
 *                     },
 *                     claimMatchOperator: "EQUALS" || "CONTAINS" || "CONTAINS_ANY", // required
 *                   },
 *                 },
 *               ],
 *               privateEndpoint: { // PrivateEndpoint Union: only one key present
 *                 selfManagedLatticeResource: { // SelfManagedLatticeResource Union: only one key present
 *                   resourceConfigurationIdentifier: "STRING_VALUE",
 *                 },
 *                 managedVpcResource: { // ManagedVpcResource
 *                   vpcIdentifier: "STRING_VALUE", // required
 *                   subnetIds: [ // SubnetIds // required
 *                     "STRING_VALUE",
 *                   ],
 *                   endpointIpAddressType: "IPV4" || "IPV6", // required
 *                   securityGroupIds: [ // SecurityGroupIds
 *                     "STRING_VALUE",
 *                   ],
 *                   tags: { // TagsMap
 *                     "<keys>": "STRING_VALUE",
 *                   },
 *                   routingDomain: "STRING_VALUE",
 *                 },
 *               },
 *               privateEndpointOverrides: [ // PrivateEndpointOverrides
 *                 { // PrivateEndpointOverride
 *                   domain: "STRING_VALUE", // required
 *                   privateEndpoint: {//  Union: only one key present
 *                     selfManagedLatticeResource: {//  Union: only one key present
 *                       resourceConfigurationIdentifier: "STRING_VALUE",
 *                     },
 *                     managedVpcResource: {
 *                       vpcIdentifier: "STRING_VALUE", // required
 *                       subnetIds: [ // required
 *                         "STRING_VALUE",
 *                       ],
 *                       endpointIpAddressType: "IPV4" || "IPV6", // required
 *                       securityGroupIds: [
 *                         "STRING_VALUE",
 *                       ],
 *                       tags: {
 *                         "<keys>": "STRING_VALUE",
 *                       },
 *                       routingDomain: "STRING_VALUE",
 *                     },
 *                   },
 *                 },
 *               ],
 *             },
 *           },
 *           workloadIdentityDetails: { // WorkloadIdentityDetails
 *             workloadIdentityArn: "STRING_VALUE", // required
 *           },
 *           workloadIdentityTemplateArn: "STRING_VALUE",
 *         },
 *         agentcoreGateway: { // AgentCoreGatewaySourceDetails
 *           protocolType: "MCP",
 *           authorizerType: "STRING_VALUE",
 *           authorizerConfiguration: {//  Union: only one key present
 *             customJWTAuthorizer: {
 *               discoveryUrl: "STRING_VALUE", // required
 *               allowedAudience: [
 *                 "STRING_VALUE",
 *               ],
 *               allowedClients: [
 *                 "STRING_VALUE",
 *               ],
 *               allowedScopes: [
 *                 "STRING_VALUE",
 *               ],
 *               customClaims: [
 *                 {
 *                   inboundTokenClaimName: "STRING_VALUE", // required
 *                   inboundTokenClaimValueType: "STRING" || "STRING_ARRAY", // required
 *                   authorizingClaimMatchValue: {
 *                     claimMatchValue: {//  Union: only one key present
 *                       matchValueString: "STRING_VALUE",
 *                       matchValueStringList: [
 *                         "STRING_VALUE",
 *                       ],
 *                     },
 *                     claimMatchOperator: "EQUALS" || "CONTAINS" || "CONTAINS_ANY", // required
 *                   },
 *                 },
 *               ],
 *               privateEndpoint: {//  Union: only one key present
 *                 selfManagedLatticeResource: {//  Union: only one key present
 *                   resourceConfigurationIdentifier: "STRING_VALUE",
 *                 },
 *                 managedVpcResource: {
 *                   vpcIdentifier: "STRING_VALUE", // required
 *                   subnetIds: [ // required
 *                     "STRING_VALUE",
 *                   ],
 *                   endpointIpAddressType: "IPV4" || "IPV6", // required
 *                   securityGroupIds: [
 *                     "STRING_VALUE",
 *                   ],
 *                   tags: {
 *                     "<keys>": "STRING_VALUE",
 *                   },
 *                   routingDomain: "STRING_VALUE",
 *                 },
 *               },
 *               privateEndpointOverrides: [
 *                 {
 *                   domain: "STRING_VALUE", // required
 *                   privateEndpoint: {//  Union: only one key present
 *                     selfManagedLatticeResource: {//  Union: only one key present
 *                       resourceConfigurationIdentifier: "STRING_VALUE",
 *                     },
 *                     managedVpcResource: {
 *                       vpcIdentifier: "STRING_VALUE", // required
 *                       subnetIds: [ // required
 *                         "STRING_VALUE",
 *                       ],
 *                       endpointIpAddressType: "IPV4" || "IPV6", // required
 *                       securityGroupIds: [
 *                         "STRING_VALUE",
 *                       ],
 *                       tags: {
 *                         "<keys>": "STRING_VALUE",
 *                       },
 *                       routingDomain: "STRING_VALUE",
 *                     },
 *                   },
 *                 },
 *               ],
 *             },
 *           },
 *           workloadIdentityDetails: {
 *             workloadIdentityArn: "STRING_VALUE", // required
 *           },
 *           workloadIdentityTemplateArn: "STRING_VALUE",
 *         },
 *         quickAgent: { // QuickAgentSourceDetails
 *           createdAt: new Date("TIMESTAMP"),
 *           updatedAt: new Date("TIMESTAMP"),
 *         },
 *         devopsAgentAgentSpace: { // DevOpsAgentAgentSpaceSourceDetails
 *           createdAt: new Date("TIMESTAMP"),
 *           updatedAt: new Date("TIMESTAMP"),
 *         },
 *         eksDeployment: { // EksDeploymentSourceDetails
 *           clusterArn: "STRING_VALUE", // required
 *           namespace: "STRING_VALUE", // required
 *           deploymentName: "STRING_VALUE", // required
 *           serviceAccountName: "STRING_VALUE",
 *           workloadType: "STRING_VALUE", // required
 *           workloadIdentityTemplateArn: "STRING_VALUE",
 *         },
 *       },
 *     },
 *   ],
 * };
 * const command = new UpdateRegistryRecordCommand(input);
 * const response = await client.send(command);
 * // { // UpdateRegistryRecordResponse
 * //   registryArn: "STRING_VALUE", // required
 * //   recordArn: "STRING_VALUE", // required
 * //   recordId: "STRING_VALUE", // required
 * //   name: "STRING_VALUE", // required
 * //   displayName: "STRING_VALUE",
 * //   description: "STRING_VALUE",
 * //   recordType: "MCP" || "AGENT" || "CUSTOM" || "SKILL" || "GATEWAY" || "WEB_BOT", // required
 * //   descriptors: { // Descriptors
 * //     mcpServer: { // McpServerDescriptor
 * //       data: "STRING_VALUE",
 * //       dataSchemaVersion: "STRING_VALUE",
 * //       additionalData: { // McpServerAdditionalData
 * //         tools: { // McpToolsDescriptor
 * //           data: "STRING_VALUE",
 * //           dataSchemaVersion: "STRING_VALUE",
 * //         },
 * //       },
 * //       source: { // DescriptorSource
 * //         fromUrl: { // DescriptorSourceFromUrl
 * //           url: "STRING_VALUE", // required
 * //           credentialProviderConfigurations: [ // RegistryRecordCredentialProviderConfigurationList
 * //             { // RegistryRecordCredentialProviderConfiguration
 * //               credentialProviderType: "OAUTH" || "IAM", // required
 * //               credentialProvider: { // RegistryRecordCredentialProviderUnion Union: only one key present
 * //                 oauthCredentialProvider: { // RegistryRecordOAuthCredentialProvider
 * //                   providerArn: "STRING_VALUE", // required
 * //                   grantType: "CLIENT_CREDENTIALS" || "AUTHORIZATION_CODE",
 * //                   scopes: [ // ScopeList
 * //                     "STRING_VALUE",
 * //                   ],
 * //                   customParameters: { // CustomParameterMap
 * //                     "<keys>": "STRING_VALUE",
 * //                   },
 * //                   returnUrl: "STRING_VALUE",
 * //                 },
 * //                 iamCredentialProvider: { // RegistryRecordIamCredentialProvider
 * //                   roleArn: "STRING_VALUE",
 * //                   service: "STRING_VALUE",
 * //                   region: "STRING_VALUE",
 * //                 },
 * //               },
 * //             },
 * //           ],
 * //         },
 * //       },
 * //     },
 * //     a2aAgentCard: { // A2aAgentCardDescriptor
 * //       data: "STRING_VALUE",
 * //       dataSchemaVersion: "STRING_VALUE",
 * //       source: {
 * //         fromUrl: {
 * //           url: "STRING_VALUE", // required
 * //           credentialProviderConfigurations: [
 * //             {
 * //               credentialProviderType: "OAUTH" || "IAM", // required
 * //               credentialProvider: {//  Union: only one key present
 * //                 oauthCredentialProvider: {
 * //                   providerArn: "STRING_VALUE", // required
 * //                   grantType: "CLIENT_CREDENTIALS" || "AUTHORIZATION_CODE",
 * //                   scopes: [
 * //                     "STRING_VALUE",
 * //                   ],
 * //                   customParameters: {
 * //                     "<keys>": "STRING_VALUE",
 * //                   },
 * //                   returnUrl: "STRING_VALUE",
 * //                 },
 * //                 iamCredentialProvider: {
 * //                   roleArn: "STRING_VALUE",
 * //                   service: "STRING_VALUE",
 * //                   region: "STRING_VALUE",
 * //                 },
 * //               },
 * //             },
 * //           ],
 * //         },
 * //       },
 * //     },
 * //     agentSkillsDefinition: { // AgentSkillsDefinitionDescriptor
 * //       data: "STRING_VALUE",
 * //       dataSchemaVersion: "STRING_VALUE",
 * //       additionalData: { // AgentSkillsAdditionalData
 * //         skillMd: { // AgentSkillsMdDescriptor
 * //           data: "STRING_VALUE",
 * //           dataSchemaVersion: "STRING_VALUE",
 * //           source: {
 * //             fromUrl: {
 * //               url: "STRING_VALUE", // required
 * //               credentialProviderConfigurations: [
 * //                 {
 * //                   credentialProviderType: "OAUTH" || "IAM", // required
 * //                   credentialProvider: {//  Union: only one key present
 * //                     oauthCredentialProvider: {
 * //                       providerArn: "STRING_VALUE", // required
 * //                       grantType: "CLIENT_CREDENTIALS" || "AUTHORIZATION_CODE",
 * //                       scopes: [
 * //                         "STRING_VALUE",
 * //                       ],
 * //                       customParameters: {
 * //                         "<keys>": "STRING_VALUE",
 * //                       },
 * //                       returnUrl: "STRING_VALUE",
 * //                     },
 * //                     iamCredentialProvider: {
 * //                       roleArn: "STRING_VALUE",
 * //                       service: "STRING_VALUE",
 * //                       region: "STRING_VALUE",
 * //                     },
 * //                   },
 * //                 },
 * //               ],
 * //             },
 * //           },
 * //         },
 * //         skillPackage: { // AgentSkillsPackageDescriptor
 * //           source: {
 * //             fromUrl: {
 * //               url: "STRING_VALUE", // required
 * //               credentialProviderConfigurations: [
 * //                 {
 * //                   credentialProviderType: "OAUTH" || "IAM", // required
 * //                   credentialProvider: {//  Union: only one key present
 * //                     oauthCredentialProvider: {
 * //                       providerArn: "STRING_VALUE", // required
 * //                       grantType: "CLIENT_CREDENTIALS" || "AUTHORIZATION_CODE",
 * //                       scopes: [
 * //                         "STRING_VALUE",
 * //                       ],
 * //                       customParameters: {
 * //                         "<keys>": "STRING_VALUE",
 * //                       },
 * //                       returnUrl: "STRING_VALUE",
 * //                     },
 * //                     iamCredentialProvider: {
 * //                       roleArn: "STRING_VALUE",
 * //                       service: "STRING_VALUE",
 * //                       region: "STRING_VALUE",
 * //                     },
 * //                   },
 * //                 },
 * //               ],
 * //             },
 * //           },
 * //         },
 * //         repositoryProvider: "GITHUB",
 * //         sourceConfiguration: { // AgentSkillsSourceConfiguration Union: only one key present
 * //           s3: { // S3SourceConfiguration
 * //             bucketOwnerAccountId: "STRING_VALUE",
 * //           },
 * //         },
 * //       },
 * //     },
 * //     custom: { // CustomDescriptor
 * //       data: "STRING_VALUE",
 * //     },
 * //     http: { // HttpDescriptor
 * //       source: {
 * //         fromUrl: {
 * //           url: "STRING_VALUE", // required
 * //           credentialProviderConfigurations: [
 * //             {
 * //               credentialProviderType: "OAUTH" || "IAM", // required
 * //               credentialProvider: {//  Union: only one key present
 * //                 oauthCredentialProvider: {
 * //                   providerArn: "STRING_VALUE", // required
 * //                   grantType: "CLIENT_CREDENTIALS" || "AUTHORIZATION_CODE",
 * //                   scopes: [
 * //                     "STRING_VALUE",
 * //                   ],
 * //                   customParameters: {
 * //                     "<keys>": "STRING_VALUE",
 * //                   },
 * //                   returnUrl: "STRING_VALUE",
 * //                 },
 * //                 iamCredentialProvider: {
 * //                   roleArn: "STRING_VALUE",
 * //                   service: "STRING_VALUE",
 * //                   region: "STRING_VALUE",
 * //                 },
 * //               },
 * //             },
 * //           ],
 * //         },
 * //       },
 * //     },
 * //     agui: { // AgUiDescriptor
 * //       source: "<DescriptorSource>",
 * //     },
 * //     signatureAgentCard: { // SignatureAgentCardDescriptor
 * //       data: "STRING_VALUE",
 * //       dataSchemaVersion: "STRING_VALUE",
 * //       source: "<DescriptorSource>",
 * //       additionalData: { // SignatureAgentCardAdditionalData
 * //         category: "advertising" || "archiver" || "content_fetcher" || "email_client" || "http_library" || "link_checker" || "miscellaneous" || "monitoring" || "page_preview" || "scraping_framework" || "search_engine" || "security" || "seo" || "social_media" || "ai_training" || "ai_search" || "ai_assistant" || "ai_content_optimization",
 * //       },
 * //     },
 * //   },
 * //   recordVersion: "STRING_VALUE",
 * //   status: "DRAFT" || "PENDING_APPROVAL" || "APPROVED" || "REJECTED" || "DEPRECATED" || "CREATING" || "UPDATING" || "CREATE_FAILED" || "UPDATE_FAILED" || "CREATE_PENDING_AUTH" || "UPDATE_PENDING_AUTH", // required
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * //   statusReason: "STRING_VALUE",
 * //   provenance: [ // ProvenanceList
 * //     { // Provenance
 * //       relation: "DETECTED_FROM", // required
 * //       sourceId: "STRING_VALUE", // required
 * //       sourceType: "AWS::BedrockAgentCore::Runtime" || "AWS::BedrockAgentCore::Gateway" || "AWS::QuickSight::Agent" || "AWS::DevOpsAgent::AgentSpace" || "AWS::EKS::Deployment",
 * //       sourceDetails: { // SourceDetails Union: only one key present
 * //         agentcoreRuntime: { // AgentCoreRuntimeSourceDetails
 * //           protocolConfiguration: { // AgentCoreRuntimeProtocolConfiguration
 * //             serverProtocol: "HTTP" || "A2A" || "MCP" || "AGUI",
 * //           },
 * //           authorizerConfiguration: { // AuthorizerConfiguration Union: only one key present
 * //             customJWTAuthorizer: { // CustomJWTAuthorizerConfiguration
 * //               discoveryUrl: "STRING_VALUE", // required
 * //               allowedAudience: [ // AllowedAudienceList
 * //                 "STRING_VALUE",
 * //               ],
 * //               allowedClients: [ // AllowedClientsList
 * //                 "STRING_VALUE",
 * //               ],
 * //               allowedScopes: [ // AllowedScopesType
 * //                 "STRING_VALUE",
 * //               ],
 * //               customClaims: [ // CustomClaimValidationsType
 * //                 { // CustomClaimValidationType
 * //                   inboundTokenClaimName: "STRING_VALUE", // required
 * //                   inboundTokenClaimValueType: "STRING" || "STRING_ARRAY", // required
 * //                   authorizingClaimMatchValue: { // AuthorizingClaimMatchValueType
 * //                     claimMatchValue: { // ClaimMatchValueType Union: only one key present
 * //                       matchValueString: "STRING_VALUE",
 * //                       matchValueStringList: [ // MatchValueStringList
 * //                         "STRING_VALUE",
 * //                       ],
 * //                     },
 * //                     claimMatchOperator: "EQUALS" || "CONTAINS" || "CONTAINS_ANY", // required
 * //                   },
 * //                 },
 * //               ],
 * //               privateEndpoint: { // PrivateEndpoint Union: only one key present
 * //                 selfManagedLatticeResource: { // SelfManagedLatticeResource Union: only one key present
 * //                   resourceConfigurationIdentifier: "STRING_VALUE",
 * //                 },
 * //                 managedVpcResource: { // ManagedVpcResource
 * //                   vpcIdentifier: "STRING_VALUE", // required
 * //                   subnetIds: [ // SubnetIds // required
 * //                     "STRING_VALUE",
 * //                   ],
 * //                   endpointIpAddressType: "IPV4" || "IPV6", // required
 * //                   securityGroupIds: [ // SecurityGroupIds
 * //                     "STRING_VALUE",
 * //                   ],
 * //                   tags: { // TagsMap
 * //                     "<keys>": "STRING_VALUE",
 * //                   },
 * //                   routingDomain: "STRING_VALUE",
 * //                 },
 * //               },
 * //               privateEndpointOverrides: [ // PrivateEndpointOverrides
 * //                 { // PrivateEndpointOverride
 * //                   domain: "STRING_VALUE", // required
 * //                   privateEndpoint: {//  Union: only one key present
 * //                     selfManagedLatticeResource: {//  Union: only one key present
 * //                       resourceConfigurationIdentifier: "STRING_VALUE",
 * //                     },
 * //                     managedVpcResource: {
 * //                       vpcIdentifier: "STRING_VALUE", // required
 * //                       subnetIds: [ // required
 * //                         "STRING_VALUE",
 * //                       ],
 * //                       endpointIpAddressType: "IPV4" || "IPV6", // required
 * //                       securityGroupIds: [
 * //                         "STRING_VALUE",
 * //                       ],
 * //                       tags: {
 * //                         "<keys>": "STRING_VALUE",
 * //                       },
 * //                       routingDomain: "STRING_VALUE",
 * //                     },
 * //                   },
 * //                 },
 * //               ],
 * //             },
 * //           },
 * //           workloadIdentityDetails: { // WorkloadIdentityDetails
 * //             workloadIdentityArn: "STRING_VALUE", // required
 * //           },
 * //           workloadIdentityTemplateArn: "STRING_VALUE",
 * //         },
 * //         agentcoreGateway: { // AgentCoreGatewaySourceDetails
 * //           protocolType: "MCP",
 * //           authorizerType: "STRING_VALUE",
 * //           authorizerConfiguration: {//  Union: only one key present
 * //             customJWTAuthorizer: {
 * //               discoveryUrl: "STRING_VALUE", // required
 * //               allowedAudience: [
 * //                 "STRING_VALUE",
 * //               ],
 * //               allowedClients: [
 * //                 "STRING_VALUE",
 * //               ],
 * //               allowedScopes: [
 * //                 "STRING_VALUE",
 * //               ],
 * //               customClaims: [
 * //                 {
 * //                   inboundTokenClaimName: "STRING_VALUE", // required
 * //                   inboundTokenClaimValueType: "STRING" || "STRING_ARRAY", // required
 * //                   authorizingClaimMatchValue: {
 * //                     claimMatchValue: {//  Union: only one key present
 * //                       matchValueString: "STRING_VALUE",
 * //                       matchValueStringList: [
 * //                         "STRING_VALUE",
 * //                       ],
 * //                     },
 * //                     claimMatchOperator: "EQUALS" || "CONTAINS" || "CONTAINS_ANY", // required
 * //                   },
 * //                 },
 * //               ],
 * //               privateEndpoint: {//  Union: only one key present
 * //                 selfManagedLatticeResource: {//  Union: only one key present
 * //                   resourceConfigurationIdentifier: "STRING_VALUE",
 * //                 },
 * //                 managedVpcResource: {
 * //                   vpcIdentifier: "STRING_VALUE", // required
 * //                   subnetIds: [ // required
 * //                     "STRING_VALUE",
 * //                   ],
 * //                   endpointIpAddressType: "IPV4" || "IPV6", // required
 * //                   securityGroupIds: [
 * //                     "STRING_VALUE",
 * //                   ],
 * //                   tags: {
 * //                     "<keys>": "STRING_VALUE",
 * //                   },
 * //                   routingDomain: "STRING_VALUE",
 * //                 },
 * //               },
 * //               privateEndpointOverrides: [
 * //                 {
 * //                   domain: "STRING_VALUE", // required
 * //                   privateEndpoint: {//  Union: only one key present
 * //                     selfManagedLatticeResource: {//  Union: only one key present
 * //                       resourceConfigurationIdentifier: "STRING_VALUE",
 * //                     },
 * //                     managedVpcResource: {
 * //                       vpcIdentifier: "STRING_VALUE", // required
 * //                       subnetIds: [ // required
 * //                         "STRING_VALUE",
 * //                       ],
 * //                       endpointIpAddressType: "IPV4" || "IPV6", // required
 * //                       securityGroupIds: [
 * //                         "STRING_VALUE",
 * //                       ],
 * //                       tags: {
 * //                         "<keys>": "STRING_VALUE",
 * //                       },
 * //                       routingDomain: "STRING_VALUE",
 * //                     },
 * //                   },
 * //                 },
 * //               ],
 * //             },
 * //           },
 * //           workloadIdentityDetails: {
 * //             workloadIdentityArn: "STRING_VALUE", // required
 * //           },
 * //           workloadIdentityTemplateArn: "STRING_VALUE",
 * //         },
 * //         quickAgent: { // QuickAgentSourceDetails
 * //           createdAt: new Date("TIMESTAMP"),
 * //           updatedAt: new Date("TIMESTAMP"),
 * //         },
 * //         devopsAgentAgentSpace: { // DevOpsAgentAgentSpaceSourceDetails
 * //           createdAt: new Date("TIMESTAMP"),
 * //           updatedAt: new Date("TIMESTAMP"),
 * //         },
 * //         eksDeployment: { // EksDeploymentSourceDetails
 * //           clusterArn: "STRING_VALUE", // required
 * //           namespace: "STRING_VALUE", // required
 * //           deploymentName: "STRING_VALUE", // required
 * //           serviceAccountName: "STRING_VALUE",
 * //           workloadType: "STRING_VALUE", // required
 * //           workloadIdentityTemplateArn: "STRING_VALUE",
 * //         },
 * //       },
 * //     },
 * //   ],
 * //   createdByAutoDetection: true || false,
 * //   createdBy: "STRING_VALUE",
 * //   customMetadata: "DOCUMENT_VALUE",
 * //   customMetadataSchemaComplianceStatus: "COMPLIANT" || "NON_COMPLIANT",
 * //   quarantineStatus: "QUARANTINING" || "QUARANTINED" || "UNQUARANTINING",
 * //   quarantinedBy: "STRING_VALUE",
 * //   quarantinedAt: new Date("TIMESTAMP"),
 * //   quarantineReason: "STRING_VALUE",
 * //   authorizationData: { // AuthorizationData Union: only one key present
 * //     oauth2: { // OAuth2AuthorizationData
 * //       authorizationUrl: "STRING_VALUE", // required
 * //       userId: "STRING_VALUE",
 * //       authorizationAttemptId: "STRING_VALUE",
 * //       expiresAt: new Date("TIMESTAMP"),
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param UpdateRegistryRecordCommandInput - {@link UpdateRegistryRecordCommandInput}
 * @returns {@link UpdateRegistryRecordCommandOutput}
 * @see {@link UpdateRegistryRecordCommandInput} for command's `input` shape.
 * @see {@link UpdateRegistryRecordCommandOutput} for command's `response` shape.
 * @see {@link AgentRegistryControlClientResolvedConfig | config} for AgentRegistryControlClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The caller is not authorized to perform the requested action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed due to an unexpected internal error; the caller may retry.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied due to request throttling; the caller may retry after a delay.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request failed validation of one or more input fields.</p>
 *
 * @throws {@link AgentRegistryControlServiceException}
 * <p>Base exception class for all service exceptions from AgentRegistryControl service.</p>
 *
 *
 * @public
 */
export class UpdateRegistryRecordCommand extends command<UpdateRegistryRecordCommandInput, UpdateRegistryRecordCommandOutput>(
  _ep0,
  _mw0,
  "UpdateRegistryRecord",
  UpdateRegistryRecord$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateRegistryRecordRequest;
      output: UpdateRegistryRecordResponse;
    };
    sdk: {
      input: UpdateRegistryRecordCommandInput;
      output: UpdateRegistryRecordCommandOutput;
    };
  };
}
