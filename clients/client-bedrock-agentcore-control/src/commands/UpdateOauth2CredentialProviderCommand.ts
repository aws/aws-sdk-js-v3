// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateOauth2CredentialProviderRequest, UpdateOauth2CredentialProviderResponse } from "../models/models_1";
import { UpdateOauth2CredentialProvider$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateOauth2CredentialProviderCommand}.
 */
export interface UpdateOauth2CredentialProviderCommandInput extends UpdateOauth2CredentialProviderRequest {}
/**
 * @public
 *
 * The output of {@link UpdateOauth2CredentialProviderCommand}.
 */
export interface UpdateOauth2CredentialProviderCommandOutput extends UpdateOauth2CredentialProviderResponse, __MetadataBearer {}

/**
 * Updates an existing OAuth2 credential provider.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BedrockAgentCoreControlClient, UpdateOauth2CredentialProviderCommand } from "@aws-sdk/client-bedrock-agentcore-control"; // ES Modules import
 * // const { BedrockAgentCoreControlClient, UpdateOauth2CredentialProviderCommand } = require("@aws-sdk/client-bedrock-agentcore-control"); // CommonJS import
 * // import type { BedrockAgentCoreControlClientConfig } from "@aws-sdk/client-bedrock-agentcore-control";
 * const config = {}; // type is BedrockAgentCoreControlClientConfig
 * const client = new BedrockAgentCoreControlClient(config);
 * const input = { // UpdateOauth2CredentialProviderRequest
 *   name: "STRING_VALUE", // required
 *   credentialProviderVendor: "GoogleOauth2" || "GithubOauth2" || "SlackOauth2" || "SalesforceOauth2" || "MicrosoftOauth2" || "CustomOauth2" || "AtlassianOauth2" || "LinkedinOauth2" || "XOauth2" || "OktaOauth2" || "OneLoginOauth2" || "PingOneOauth2" || "FacebookOauth2" || "YandexOauth2" || "RedditOauth2" || "ZoomOauth2" || "TwitchOauth2" || "SpotifyOauth2" || "DropboxOauth2" || "NotionOauth2" || "HubspotOauth2" || "CyberArkOauth2" || "FusionAuthOauth2" || "Auth0Oauth2" || "CognitoOauth2", // required
 *   oauth2ProviderConfigInput: { // Oauth2ProviderConfigInput Union: only one key present
 *     customOauth2ProviderConfig: { // CustomOauth2ProviderConfigInput
 *       oauthDiscovery: { // Oauth2Discovery Union: only one key present
 *         discoveryUrl: "STRING_VALUE",
 *         authorizationServerMetadata: { // Oauth2AuthorizationServerMetadata
 *           issuer: "STRING_VALUE", // required
 *           authorizationEndpoint: "STRING_VALUE", // required
 *           tokenEndpoint: "STRING_VALUE", // required
 *           responseTypes: [ // ResponseListType
 *             "STRING_VALUE",
 *           ],
 *           tokenEndpointAuthMethods: [ // TokenEndpointAuthMethodsType
 *             "STRING_VALUE",
 *           ],
 *         },
 *       },
 *       clientId: "STRING_VALUE",
 *       clientSecret: "STRING_VALUE",
 *       clientSecretConfig: { // SecretReference
 *         secretId: "STRING_VALUE", // required
 *         jsonKey: "STRING_VALUE", // required
 *       },
 *       clientSecretSource: "MANAGED" || "EXTERNAL",
 *       onBehalfOfTokenExchangeConfig: { // OnBehalfOfTokenExchangeConfigType
 *         grantType: "TOKEN_EXCHANGE" || "JWT_AUTHORIZATION_GRANT", // required
 *         tokenExchangeGrantTypeConfig: { // TokenExchangeGrantTypeConfigType
 *           actorTokenContent: "NONE" || "M2M" || "AWS_IAM_ID_TOKEN_JWT", // required
 *           actorTokenScopes: [ // ScopesListType
 *             "STRING_VALUE",
 *           ],
 *         },
 *         onBehalfOfAuthenticationConfig: { // OnBehalfOfAuthenticationConfig
 *           clientAuthenticationMethod: "NO_CLIENT", // required
 *         },
 *       },
 *       tokenRefreshConfig: { // TokenRefreshConfigType
 *         refreshBeforeExpirySeconds: Number("int"), // required
 *       },
 *       clientAuthenticationMethod: "CLIENT_SECRET_BASIC" || "CLIENT_SECRET_POST" || "AWS_IAM_ID_TOKEN_JWT" || "PRIVATE_KEY_JWT",
 *       privateKeyJwtConfig: { // PrivateKeyJwtConfig
 *         privateKeySource: { // PrivateKeySource Union: only one key present
 *           kmsKeySource: { // KmsKeySourceType
 *             kmsKeyArn: "STRING_VALUE", // required
 *           },
 *         },
 *         signingAlgorithm: "RS256" || "PS256" || "ES256",
 *         additionalHeaderClaims: { // AdditionalClaims
 *           "<keys>": "STRING_VALUE",
 *         },
 *         additionalPayloadClaims: {
 *           "<keys>": "STRING_VALUE",
 *         },
 *       },
 *       privateEndpoint: { // PrivateEndpoint Union: only one key present
 *         selfManagedLatticeResource: { // SelfManagedLatticeResource Union: only one key present
 *           resourceConfigurationIdentifier: "STRING_VALUE",
 *         },
 *         managedVpcResource: { // ManagedVpcResource
 *           vpcIdentifier: "STRING_VALUE", // required
 *           subnetIds: [ // SubnetIds // required
 *             "STRING_VALUE",
 *           ],
 *           endpointIpAddressType: "IPV4" || "IPV6", // required
 *           securityGroupIds: [ // SecurityGroupIds
 *             "STRING_VALUE",
 *           ],
 *           tags: { // TagsMap
 *             "<keys>": "STRING_VALUE",
 *           },
 *           routingDomain: "STRING_VALUE",
 *         },
 *       },
 *       privateEndpointOverrides: [ // PrivateEndpointOverrides
 *         { // PrivateEndpointOverride
 *           domain: "STRING_VALUE", // required
 *           privateEndpoint: {//  Union: only one key present
 *             selfManagedLatticeResource: {//  Union: only one key present
 *               resourceConfigurationIdentifier: "STRING_VALUE",
 *             },
 *             managedVpcResource: {
 *               vpcIdentifier: "STRING_VALUE", // required
 *               subnetIds: [ // required
 *                 "STRING_VALUE",
 *               ],
 *               endpointIpAddressType: "IPV4" || "IPV6", // required
 *               securityGroupIds: [
 *                 "STRING_VALUE",
 *               ],
 *               tags: {
 *                 "<keys>": "STRING_VALUE",
 *               },
 *               routingDomain: "STRING_VALUE",
 *             },
 *           },
 *         },
 *       ],
 *       certificateConfigurations: [ // CertificateConfigurationList
 *         { // CertificateConfiguration Union: only one key present
 *           s3: { // S3CertificateConfiguration
 *             uri: "STRING_VALUE", // required
 *             bucketOwnerAccountId: "STRING_VALUE",
 *           },
 *           secretsManager: { // SecretsManagerCertificateConfiguration
 *             secretArn: "STRING_VALUE", // required
 *           },
 *         },
 *       ],
 *     },
 *     googleOauth2ProviderConfig: { // GoogleOauth2ProviderConfigInput
 *       clientId: "STRING_VALUE", // required
 *       clientSecret: "STRING_VALUE",
 *       clientSecretConfig: {
 *         secretId: "STRING_VALUE", // required
 *         jsonKey: "STRING_VALUE", // required
 *       },
 *       clientSecretSource: "MANAGED" || "EXTERNAL",
 *     },
 *     githubOauth2ProviderConfig: { // GithubOauth2ProviderConfigInput
 *       clientId: "STRING_VALUE", // required
 *       clientSecret: "STRING_VALUE",
 *       clientSecretConfig: {
 *         secretId: "STRING_VALUE", // required
 *         jsonKey: "STRING_VALUE", // required
 *       },
 *       clientSecretSource: "MANAGED" || "EXTERNAL",
 *     },
 *     slackOauth2ProviderConfig: { // SlackOauth2ProviderConfigInput
 *       clientId: "STRING_VALUE", // required
 *       clientSecret: "STRING_VALUE",
 *       clientSecretConfig: {
 *         secretId: "STRING_VALUE", // required
 *         jsonKey: "STRING_VALUE", // required
 *       },
 *       clientSecretSource: "MANAGED" || "EXTERNAL",
 *     },
 *     salesforceOauth2ProviderConfig: { // SalesforceOauth2ProviderConfigInput
 *       clientId: "STRING_VALUE", // required
 *       clientSecret: "STRING_VALUE",
 *       clientSecretConfig: {
 *         secretId: "STRING_VALUE", // required
 *         jsonKey: "STRING_VALUE", // required
 *       },
 *       clientSecretSource: "MANAGED" || "EXTERNAL",
 *     },
 *     microsoftOauth2ProviderConfig: { // MicrosoftOauth2ProviderConfigInput
 *       clientId: "STRING_VALUE", // required
 *       clientSecret: "STRING_VALUE",
 *       clientSecretConfig: "<SecretReference>",
 *       clientSecretSource: "MANAGED" || "EXTERNAL",
 *       tenantId: "STRING_VALUE",
 *     },
 *     atlassianOauth2ProviderConfig: { // AtlassianOauth2ProviderConfigInput
 *       clientId: "STRING_VALUE", // required
 *       clientSecret: "STRING_VALUE",
 *       clientSecretConfig: "<SecretReference>",
 *       clientSecretSource: "MANAGED" || "EXTERNAL",
 *     },
 *     linkedinOauth2ProviderConfig: { // LinkedinOauth2ProviderConfigInput
 *       clientId: "STRING_VALUE", // required
 *       clientSecret: "STRING_VALUE",
 *       clientSecretConfig: "<SecretReference>",
 *       clientSecretSource: "MANAGED" || "EXTERNAL",
 *     },
 *     includedOauth2ProviderConfig: { // IncludedOauth2ProviderConfigInput
 *       clientId: "STRING_VALUE", // required
 *       clientSecret: "STRING_VALUE",
 *       clientSecretConfig: "<SecretReference>",
 *       clientSecretSource: "MANAGED" || "EXTERNAL",
 *       issuer: "STRING_VALUE",
 *       authorizationEndpoint: "STRING_VALUE",
 *       tokenEndpoint: "STRING_VALUE",
 *     },
 *   },
 * };
 * const command = new UpdateOauth2CredentialProviderCommand(input);
 * const response = await client.send(command);
 * // { // UpdateOauth2CredentialProviderResponse
 * //   clientSecretArn: { // Secret
 * //     secretArn: "STRING_VALUE", // required
 * //   },
 * //   clientSecretJsonKey: "STRING_VALUE",
 * //   clientSecretSource: "MANAGED" || "EXTERNAL",
 * //   name: "STRING_VALUE", // required
 * //   credentialProviderVendor: "GoogleOauth2" || "GithubOauth2" || "SlackOauth2" || "SalesforceOauth2" || "MicrosoftOauth2" || "CustomOauth2" || "AtlassianOauth2" || "LinkedinOauth2" || "XOauth2" || "OktaOauth2" || "OneLoginOauth2" || "PingOneOauth2" || "FacebookOauth2" || "YandexOauth2" || "RedditOauth2" || "ZoomOauth2" || "TwitchOauth2" || "SpotifyOauth2" || "DropboxOauth2" || "NotionOauth2" || "HubspotOauth2" || "CyberArkOauth2" || "FusionAuthOauth2" || "Auth0Oauth2" || "CognitoOauth2", // required
 * //   credentialProviderArn: "STRING_VALUE", // required
 * //   callbackUrl: "STRING_VALUE",
 * //   oauth2ProviderConfigOutput: { // Oauth2ProviderConfigOutput Union: only one key present
 * //     customOauth2ProviderConfig: { // CustomOauth2ProviderConfigOutput
 * //       oauthDiscovery: { // Oauth2Discovery Union: only one key present
 * //         discoveryUrl: "STRING_VALUE",
 * //         authorizationServerMetadata: { // Oauth2AuthorizationServerMetadata
 * //           issuer: "STRING_VALUE", // required
 * //           authorizationEndpoint: "STRING_VALUE", // required
 * //           tokenEndpoint: "STRING_VALUE", // required
 * //           responseTypes: [ // ResponseListType
 * //             "STRING_VALUE",
 * //           ],
 * //           tokenEndpointAuthMethods: [ // TokenEndpointAuthMethodsType
 * //             "STRING_VALUE",
 * //           ],
 * //         },
 * //       },
 * //       clientId: "STRING_VALUE",
 * //       onBehalfOfTokenExchangeConfig: { // OnBehalfOfTokenExchangeConfigType
 * //         grantType: "TOKEN_EXCHANGE" || "JWT_AUTHORIZATION_GRANT", // required
 * //         tokenExchangeGrantTypeConfig: { // TokenExchangeGrantTypeConfigType
 * //           actorTokenContent: "NONE" || "M2M" || "AWS_IAM_ID_TOKEN_JWT", // required
 * //           actorTokenScopes: [ // ScopesListType
 * //             "STRING_VALUE",
 * //           ],
 * //         },
 * //         onBehalfOfAuthenticationConfig: { // OnBehalfOfAuthenticationConfig
 * //           clientAuthenticationMethod: "NO_CLIENT", // required
 * //         },
 * //       },
 * //       tokenRefreshConfig: { // TokenRefreshConfigType
 * //         refreshBeforeExpirySeconds: Number("int"), // required
 * //       },
 * //       clientAuthenticationMethod: "CLIENT_SECRET_BASIC" || "CLIENT_SECRET_POST" || "AWS_IAM_ID_TOKEN_JWT" || "PRIVATE_KEY_JWT",
 * //       privateEndpoint: { // PrivateEndpoint Union: only one key present
 * //         selfManagedLatticeResource: { // SelfManagedLatticeResource Union: only one key present
 * //           resourceConfigurationIdentifier: "STRING_VALUE",
 * //         },
 * //         managedVpcResource: { // ManagedVpcResource
 * //           vpcIdentifier: "STRING_VALUE", // required
 * //           subnetIds: [ // SubnetIds // required
 * //             "STRING_VALUE",
 * //           ],
 * //           endpointIpAddressType: "IPV4" || "IPV6", // required
 * //           securityGroupIds: [ // SecurityGroupIds
 * //             "STRING_VALUE",
 * //           ],
 * //           tags: { // TagsMap
 * //             "<keys>": "STRING_VALUE",
 * //           },
 * //           routingDomain: "STRING_VALUE",
 * //         },
 * //       },
 * //       privateEndpointOverrides: [ // PrivateEndpointOverrides
 * //         { // PrivateEndpointOverride
 * //           domain: "STRING_VALUE", // required
 * //           privateEndpoint: {//  Union: only one key present
 * //             selfManagedLatticeResource: {//  Union: only one key present
 * //               resourceConfigurationIdentifier: "STRING_VALUE",
 * //             },
 * //             managedVpcResource: {
 * //               vpcIdentifier: "STRING_VALUE", // required
 * //               subnetIds: [ // required
 * //                 "STRING_VALUE",
 * //               ],
 * //               endpointIpAddressType: "IPV4" || "IPV6", // required
 * //               securityGroupIds: [
 * //                 "STRING_VALUE",
 * //               ],
 * //               tags: {
 * //                 "<keys>": "STRING_VALUE",
 * //               },
 * //               routingDomain: "STRING_VALUE",
 * //             },
 * //           },
 * //         },
 * //       ],
 * //       certificateConfigurations: [ // CertificateConfigurationList
 * //         { // CertificateConfiguration Union: only one key present
 * //           s3: { // S3CertificateConfiguration
 * //             uri: "STRING_VALUE", // required
 * //             bucketOwnerAccountId: "STRING_VALUE",
 * //           },
 * //           secretsManager: { // SecretsManagerCertificateConfiguration
 * //             secretArn: "STRING_VALUE", // required
 * //           },
 * //         },
 * //       ],
 * //       privateKeyJwtConfig: { // PrivateKeyJwtConfig
 * //         privateKeySource: { // PrivateKeySource Union: only one key present
 * //           kmsKeySource: { // KmsKeySourceType
 * //             kmsKeyArn: "STRING_VALUE", // required
 * //           },
 * //         },
 * //         signingAlgorithm: "RS256" || "PS256" || "ES256",
 * //         additionalHeaderClaims: { // AdditionalClaims
 * //           "<keys>": "STRING_VALUE",
 * //         },
 * //         additionalPayloadClaims: {
 * //           "<keys>": "STRING_VALUE",
 * //         },
 * //       },
 * //     },
 * //     googleOauth2ProviderConfig: { // GoogleOauth2ProviderConfigOutput
 * //       oauthDiscovery: {//  Union: only one key present
 * //         discoveryUrl: "STRING_VALUE",
 * //         authorizationServerMetadata: {
 * //           issuer: "STRING_VALUE", // required
 * //           authorizationEndpoint: "STRING_VALUE", // required
 * //           tokenEndpoint: "STRING_VALUE", // required
 * //           responseTypes: [
 * //             "STRING_VALUE",
 * //           ],
 * //           tokenEndpointAuthMethods: [
 * //             "STRING_VALUE",
 * //           ],
 * //         },
 * //       },
 * //       clientId: "STRING_VALUE",
 * //     },
 * //     githubOauth2ProviderConfig: { // GithubOauth2ProviderConfigOutput
 * //       oauthDiscovery: {//  Union: only one key present
 * //         discoveryUrl: "STRING_VALUE",
 * //         authorizationServerMetadata: {
 * //           issuer: "STRING_VALUE", // required
 * //           authorizationEndpoint: "STRING_VALUE", // required
 * //           tokenEndpoint: "STRING_VALUE", // required
 * //           responseTypes: [
 * //             "STRING_VALUE",
 * //           ],
 * //           tokenEndpointAuthMethods: [
 * //             "STRING_VALUE",
 * //           ],
 * //         },
 * //       },
 * //       clientId: "STRING_VALUE",
 * //     },
 * //     slackOauth2ProviderConfig: { // SlackOauth2ProviderConfigOutput
 * //       oauthDiscovery: {//  Union: only one key present
 * //         discoveryUrl: "STRING_VALUE",
 * //         authorizationServerMetadata: {
 * //           issuer: "STRING_VALUE", // required
 * //           authorizationEndpoint: "STRING_VALUE", // required
 * //           tokenEndpoint: "STRING_VALUE", // required
 * //           responseTypes: [
 * //             "STRING_VALUE",
 * //           ],
 * //           tokenEndpointAuthMethods: [
 * //             "STRING_VALUE",
 * //           ],
 * //         },
 * //       },
 * //       clientId: "STRING_VALUE",
 * //     },
 * //     salesforceOauth2ProviderConfig: { // SalesforceOauth2ProviderConfigOutput
 * //       oauthDiscovery: {//  Union: only one key present
 * //         discoveryUrl: "STRING_VALUE",
 * //         authorizationServerMetadata: {
 * //           issuer: "STRING_VALUE", // required
 * //           authorizationEndpoint: "STRING_VALUE", // required
 * //           tokenEndpoint: "STRING_VALUE", // required
 * //           responseTypes: [
 * //             "STRING_VALUE",
 * //           ],
 * //           tokenEndpointAuthMethods: [
 * //             "STRING_VALUE",
 * //           ],
 * //         },
 * //       },
 * //       clientId: "STRING_VALUE",
 * //     },
 * //     microsoftOauth2ProviderConfig: { // MicrosoftOauth2ProviderConfigOutput
 * //       oauthDiscovery: "<Oauth2Discovery>", // required
 * //       clientId: "STRING_VALUE",
 * //     },
 * //     atlassianOauth2ProviderConfig: { // AtlassianOauth2ProviderConfigOutput
 * //       oauthDiscovery: "<Oauth2Discovery>", // required
 * //       clientId: "STRING_VALUE",
 * //     },
 * //     linkedinOauth2ProviderConfig: { // LinkedinOauth2ProviderConfigOutput
 * //       oauthDiscovery: "<Oauth2Discovery>", // required
 * //       clientId: "STRING_VALUE",
 * //     },
 * //     includedOauth2ProviderConfig: { // IncludedOauth2ProviderConfigOutput
 * //       oauthDiscovery: "<Oauth2Discovery>", // required
 * //       clientId: "STRING_VALUE",
 * //     },
 * //   },
 * //   createdTime: new Date("TIMESTAMP"), // required
 * //   lastUpdatedTime: new Date("TIMESTAMP"), // required
 * //   status: "CREATING" || "CREATE_FAILED" || "UPDATING" || "UPDATE_FAILED" || "READY" || "DELETING" || "DELETE_FAILED",
 * // };
 *
 * ```
 *
 * @param UpdateOauth2CredentialProviderCommandInput - {@link UpdateOauth2CredentialProviderCommandInput}
 * @returns {@link UpdateOauth2CredentialProviderCommandOutput}
 * @see {@link UpdateOauth2CredentialProviderCommandInput} for command's `input` shape.
 * @see {@link UpdateOauth2CredentialProviderCommandOutput} for command's `response` shape.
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
 * @throws {@link DecryptionFailure} (client fault)
 *
 * Exception thrown when decryption of a secret fails.
 *
 * @throws {@link EncryptionFailure} (client fault)
 *
 * Exception thrown when encryption of a secret fails.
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
 * @throws {@link UnauthorizedException} (client fault)
 *
 * This exception is thrown when the JWT bearer token is invalid or not found for OAuth bearer token based access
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
export class UpdateOauth2CredentialProviderCommand extends command<UpdateOauth2CredentialProviderCommandInput, UpdateOauth2CredentialProviderCommandOutput>(
  _ep0,
  _mw0,
  "UpdateOauth2CredentialProvider",
  UpdateOauth2CredentialProvider$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateOauth2CredentialProviderRequest;
      output: UpdateOauth2CredentialProviderResponse;
    };
    sdk: {
      input: UpdateOauth2CredentialProviderCommandInput;
      output: UpdateOauth2CredentialProviderCommandOutput;
    };
  };
}
