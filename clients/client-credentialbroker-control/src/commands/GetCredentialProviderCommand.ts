// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetCredentialProviderRequest, GetCredentialProviderResponse } from "../models/models_0";
import { GetCredentialProvider$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetCredentialProviderCommand}.
 */
export interface GetCredentialProviderCommandInput extends GetCredentialProviderRequest {}
/**
 * @public
 *
 * The output of {@link GetCredentialProviderCommand}.
 */
export interface GetCredentialProviderCommandOutput extends GetCredentialProviderResponse, __MetadataBearer {}

/**
 * <p>Retrieves a CredentialProvider of any provider type. Credential material is never returned: the response reports the Amazon Resource Name of the secret holding each credential, not its value. Nor does the response include the provider's tags; call <code>ListTagsForResource</code> for those.</p> <p>This is also the operation to poll while an asynchronous create, update, or delete settles: <code>status</code> reports the transition. Once a delete finishes the provider no longer exists, so this operation returns <code>ResourceNotFoundException</code> rather than a deleted status.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CredentialBrokerControlClient, GetCredentialProviderCommand } from "@aws-sdk/client-credentialbroker-control"; // ES Modules import
 * // const { CredentialBrokerControlClient, GetCredentialProviderCommand } = require("@aws-sdk/client-credentialbroker-control"); // CommonJS import
 * // import type { CredentialBrokerControlClientConfig } from "@aws-sdk/client-credentialbroker-control";
 * const config = {}; // type is CredentialBrokerControlClientConfig
 * const client = new CredentialBrokerControlClient(config);
 * const input = { // GetCredentialProviderRequest
 *   credentialProviderPoolIdentifier: "STRING_VALUE", // required
 *   credentialProviderIdentifier: "STRING_VALUE", // required
 * };
 * const command = new GetCredentialProviderCommand(input);
 * const response = await client.send(command);
 * // { // GetCredentialProviderResponse
 * //   credentialProviderArn: "STRING_VALUE", // required
 * //   credentialProviderId: "STRING_VALUE", // required
 * //   credentialProviderPoolId: "STRING_VALUE", // required
 * //   name: "STRING_VALUE", // required
 * //   providerType: "OAUTH" || "API_KEY", // required
 * //   status: "CREATING" || "UPDATING" || "DELETING" || "READY" || "FAILED", // required
 * //   providerConfiguration: { // CredentialProviderConfigurationOutput Union: only one key present
 * //     oauthConfiguration: { // OAuthCredentialProviderConfigurationOutput
 * //       allowedGrantTypes: [ // AllowedGrantTypes // required
 * //         "CLIENT_CREDENTIALS" || "TOKEN_EXCHANGE" || "JWT_AUTHORIZATION_GRANT" || "AUTHORIZATION_CODE",
 * //       ],
 * //       vendorConfigurationOutput: { // OAuthVendorConfigurationOutput Union: only one key present
 * //         githubConfiguration: { // GithubOAuthConfigurationOutput
 * //           oauthDiscovery: { // OAuthDiscovery Union: only one key present
 * //             discoveryUrl: "STRING_VALUE",
 * //             authorizationServerMetadata: { // AuthorizationServerMetadata
 * //               issuer: "STRING_VALUE", // required
 * //               tokenEndpoint: "STRING_VALUE", // required
 * //               authorizationEndpoint: "STRING_VALUE",
 * //             },
 * //           },
 * //           clientAuthenticationConfiguration: { // ClientAuthenticationConfigurationOutput
 * //             clientAuthenticationMethod: "CLIENT_SECRET_BASIC" || "CLIENT_SECRET_POST" || "NONE",
 * //             clientId: "STRING_VALUE",
 * //             clientSecretArn: "STRING_VALUE",
 * //             clientSecretJsonKey: "STRING_VALUE",
 * //             clientSecretSource: "MANAGED" || "EXTERNAL",
 * //           },
 * //         },
 * //         googleConfiguration: { // GoogleOAuthConfigurationOutput
 * //           oauthDiscovery: {//  Union: only one key present
 * //             discoveryUrl: "STRING_VALUE",
 * //             authorizationServerMetadata: {
 * //               issuer: "STRING_VALUE", // required
 * //               tokenEndpoint: "STRING_VALUE", // required
 * //               authorizationEndpoint: "STRING_VALUE",
 * //             },
 * //           },
 * //           clientAuthenticationConfiguration: {
 * //             clientAuthenticationMethod: "CLIENT_SECRET_BASIC" || "CLIENT_SECRET_POST" || "NONE",
 * //             clientId: "STRING_VALUE",
 * //             clientSecretArn: "STRING_VALUE",
 * //             clientSecretJsonKey: "STRING_VALUE",
 * //             clientSecretSource: "MANAGED" || "EXTERNAL",
 * //           },
 * //         },
 * //         cognitoConfiguration: { // CognitoOAuthConfigurationOutput
 * //           oauthDiscovery: {//  Union: only one key present
 * //             discoveryUrl: "STRING_VALUE",
 * //             authorizationServerMetadata: {
 * //               issuer: "STRING_VALUE", // required
 * //               tokenEndpoint: "STRING_VALUE", // required
 * //               authorizationEndpoint: "STRING_VALUE",
 * //             },
 * //           },
 * //           clientAuthenticationConfiguration: {
 * //             clientAuthenticationMethod: "CLIENT_SECRET_BASIC" || "CLIENT_SECRET_POST" || "NONE",
 * //             clientId: "STRING_VALUE",
 * //             clientSecretArn: "STRING_VALUE",
 * //             clientSecretJsonKey: "STRING_VALUE",
 * //             clientSecretSource: "MANAGED" || "EXTERNAL",
 * //           },
 * //           onBehalfOfTokenExchangeConfiguration: { // OnBehalfOfTokenExchangeConfigurationOutput
 * //             subjectTokenSource: { // SubjectTokenSourceConfiguration Union: only one key present
 * //               iamIdentityCenter: {},
 * //               credentialProvider: "STRING_VALUE",
 * //               credentialProviderSelf: {},
 * //             },
 * //             tokenExchangeActorConfiguration: { // TokenExchangeActorConfigurationOutput
 * //               actorTokenContent: "NONE" || "M2M", // required
 * //               actorTokenScopes: [ // ScopeList
 * //                 "STRING_VALUE",
 * //               ],
 * //             },
 * //             tokenExchangeRequesterConfiguration: { // TokenExchangeRequesterConfigurationOutput Union: only one key present
 * //               requesterClientAuthenticationConfiguration: {
 * //                 clientAuthenticationMethod: "CLIENT_SECRET_BASIC" || "CLIENT_SECRET_POST" || "NONE",
 * //                 clientId: "STRING_VALUE",
 * //                 clientSecretArn: "STRING_VALUE",
 * //                 clientSecretJsonKey: "STRING_VALUE",
 * //                 clientSecretSource: "MANAGED" || "EXTERNAL",
 * //               },
 * //               noClient: {},
 * //             },
 * //           },
 * //         },
 * //         microsoftConfiguration: { // MicrosoftOAuthConfigurationOutput
 * //           oauthDiscovery: {//  Union: only one key present
 * //             discoveryUrl: "STRING_VALUE",
 * //             authorizationServerMetadata: {
 * //               issuer: "STRING_VALUE", // required
 * //               tokenEndpoint: "STRING_VALUE", // required
 * //               authorizationEndpoint: "STRING_VALUE",
 * //             },
 * //           },
 * //           clientAuthenticationConfiguration: {
 * //             clientAuthenticationMethod: "CLIENT_SECRET_BASIC" || "CLIENT_SECRET_POST" || "NONE",
 * //             clientId: "STRING_VALUE",
 * //             clientSecretArn: "STRING_VALUE",
 * //             clientSecretJsonKey: "STRING_VALUE",
 * //             clientSecretSource: "MANAGED" || "EXTERNAL",
 * //           },
 * //           onBehalfOfTokenExchangeConfiguration: {
 * //             subjectTokenSource: {//  Union: only one key present
 * //               iamIdentityCenter: {},
 * //               credentialProvider: "STRING_VALUE",
 * //               credentialProviderSelf: {},
 * //             },
 * //             tokenExchangeActorConfiguration: {
 * //               actorTokenContent: "NONE" || "M2M", // required
 * //               actorTokenScopes: [
 * //                 "STRING_VALUE",
 * //               ],
 * //             },
 * //             tokenExchangeRequesterConfiguration: {//  Union: only one key present
 * //               requesterClientAuthenticationConfiguration: "<ClientAuthenticationConfigurationOutput>",
 * //               noClient: {},
 * //             },
 * //           },
 * //         },
 * //         atlassianConfiguration: { // AtlassianOAuthConfigurationOutput
 * //           oauthDiscovery: {//  Union: only one key present
 * //             discoveryUrl: "STRING_VALUE",
 * //             authorizationServerMetadata: {
 * //               issuer: "STRING_VALUE", // required
 * //               tokenEndpoint: "STRING_VALUE", // required
 * //               authorizationEndpoint: "STRING_VALUE",
 * //             },
 * //           },
 * //           clientAuthenticationConfiguration: "<ClientAuthenticationConfigurationOutput>",
 * //         },
 * //         oktaConfiguration: { // OktaOAuthConfigurationOutput
 * //           oauthDiscovery: "<OAuthDiscovery>",
 * //           clientAuthenticationConfiguration: "<ClientAuthenticationConfigurationOutput>",
 * //           onBehalfOfTokenExchangeConfiguration: {
 * //             subjectTokenSource: {//  Union: only one key present
 * //               iamIdentityCenter: {},
 * //               credentialProvider: "STRING_VALUE",
 * //               credentialProviderSelf: {},
 * //             },
 * //             tokenExchangeActorConfiguration: {
 * //               actorTokenContent: "NONE" || "M2M", // required
 * //               actorTokenScopes: [
 * //                 "STRING_VALUE",
 * //               ],
 * //             },
 * //             tokenExchangeRequesterConfiguration: {//  Union: only one key present
 * //               requesterClientAuthenticationConfiguration: "<ClientAuthenticationConfigurationOutput>",
 * //               noClient: "<Unit>",
 * //             },
 * //           },
 * //         },
 * //         slackConfiguration: { // SlackOAuthConfigurationOutput
 * //           oauthDiscovery: "<OAuthDiscovery>",
 * //           clientAuthenticationConfiguration: "<ClientAuthenticationConfigurationOutput>",
 * //         },
 * //         salesforceConfiguration: { // SalesforceOAuthConfigurationOutput
 * //           oauthDiscovery: "<OAuthDiscovery>",
 * //           clientAuthenticationConfiguration: "<ClientAuthenticationConfigurationOutput>",
 * //           onBehalfOfTokenExchangeConfiguration: {
 * //             subjectTokenSource: {//  Union: only one key present
 * //               iamIdentityCenter: "<Unit>",
 * //               credentialProvider: "STRING_VALUE",
 * //               credentialProviderSelf: {},
 * //             },
 * //             tokenExchangeActorConfiguration: {
 * //               actorTokenContent: "NONE" || "M2M", // required
 * //               actorTokenScopes: [
 * //                 "STRING_VALUE",
 * //               ],
 * //             },
 * //             tokenExchangeRequesterConfiguration: {//  Union: only one key present
 * //               requesterClientAuthenticationConfiguration: "<ClientAuthenticationConfigurationOutput>",
 * //               noClient: "<Unit>",
 * //             },
 * //           },
 * //         },
 * //         linkedinConfiguration: { // LinkedinOAuthConfigurationOutput
 * //           oauthDiscovery: "<OAuthDiscovery>",
 * //           clientAuthenticationConfiguration: "<ClientAuthenticationConfigurationOutput>",
 * //         },
 * //         customConfiguration: { // CustomOAuthConfigurationOutput
 * //           oauthDiscovery: "<OAuthDiscovery>",
 * //           clientAuthenticationConfiguration: "<ClientAuthenticationConfigurationOutput>",
 * //           onBehalfOfTokenExchangeConfiguration: {
 * //             subjectTokenSource: {//  Union: only one key present
 * //               iamIdentityCenter: "<Unit>",
 * //               credentialProvider: "STRING_VALUE",
 * //               credentialProviderSelf: {},
 * //             },
 * //             tokenExchangeActorConfiguration: {
 * //               actorTokenContent: "NONE" || "M2M", // required
 * //               actorTokenScopes: [
 * //                 "STRING_VALUE",
 * //               ],
 * //             },
 * //             tokenExchangeRequesterConfiguration: {//  Union: only one key present
 * //               requesterClientAuthenticationConfiguration: "<ClientAuthenticationConfigurationOutput>",
 * //               noClient: "<Unit>",
 * //             },
 * //           },
 * //         },
 * //       },
 * //       encryptionConfiguration: { // EncryptionConfiguration Union: only one key present
 * //         customerManaged: { // CustomerManagedEncryption
 * //           kmsKeyIdentifier: "STRING_VALUE", // required
 * //         },
 * //         serviceManaged: "<Unit>",
 * //       },
 * //       encryptionSource: "INHERITED" || "PROVIDER_OVERRIDE",
 * //       identityCenterApplicationArn: "STRING_VALUE",
 * //       idcInstanceArn: "STRING_VALUE",
 * //       allowedSessionBindingUrls: [ // AllowedSessionBindingUrls
 * //         "STRING_VALUE",
 * //       ],
 * //       callbackUrls: [ // CallbackUrls
 * //         "STRING_VALUE",
 * //       ],
 * //     },
 * //     apiKeyConfiguration: { // ApiKeyCredentialProviderConfigurationOutput
 * //       apiKeySecretOutput: { // ApiKeySecretOutput
 * //         apiKeySecretArn: "STRING_VALUE", // required
 * //         apiKeySecretSource: "MANAGED" || "EXTERNAL", // required
 * //         apiKeySecretJsonKey: "STRING_VALUE",
 * //       },
 * //     },
 * //   },
 * //   statusReason: "STRING_VALUE",
 * //   createdAt: new Date("TIMESTAMP"),
 * //   updatedAt: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param GetCredentialProviderCommandInput - {@link GetCredentialProviderCommandInput}
 * @returns {@link GetCredentialProviderCommandOutput}
 * @see {@link GetCredentialProviderCommandInput} for command's `input` shape.
 * @see {@link GetCredentialProviderCommandOutput} for command's `response` shape.
 * @see {@link CredentialBrokerControlClientResolvedConfig | config} for CredentialBrokerControlClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The caller is not authorized to perform the request, or a resource the request depends on refused access. <code>reason</code> distinguishes a denial by this service from a denial reported by a dependency the caller configured, such as a customer-owned secret, KMS key, or external identity provider, which usually points at a permission or configuration fix outside this API.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed because of an unexpected error in the service. Whether the request took effect is undefined, so for a create or update, read the resource back before retrying. Retryable: the same request may succeed later.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource does not exist, or the caller is not permitted to know that it exists. A resource that was deleted, or that is still being created, can also be reported this way.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because the caller exceeded a request rate limit. Nothing was changed. Retry with exponential backoff, honoring <code>retryAfterSeconds</code> when it is present.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request is not valid. The request was rejected before any change was made, so it is safe to correct the input and retry. Use <code>reason</code> to branch in code and <code>message</code> for the human-readable detail of which field or combination of fields was at fault.</p>
 *
 * @throws {@link CredentialBrokerControlServiceException}
 * <p>Base exception class for all service exceptions from CredentialBrokerControl service.</p>
 *
 *
 * @public
 */
export class GetCredentialProviderCommand extends command<GetCredentialProviderCommandInput, GetCredentialProviderCommandOutput>(
  _ep0,
  _mw0,
  "GetCredentialProvider",
  GetCredentialProvider$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetCredentialProviderRequest;
      output: GetCredentialProviderResponse;
    };
    sdk: {
      input: GetCredentialProviderCommandInput;
      output: GetCredentialProviderCommandOutput;
    };
  };
}
