// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateCredentialProviderRequest, CreateCredentialProviderResponse } from "../models/models_0";
import { CreateCredentialProvider$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateCredentialProviderCommand}.
 */
export interface CreateCredentialProviderCommandInput extends CreateCredentialProviderRequest {}
/**
 * @public
 *
 * The output of {@link CreateCredentialProviderCommand}.
 */
export interface CreateCredentialProviderCommandOutput extends CreateCredentialProviderResponse, __MetadataBearer {}

/**
 * Creates a CredentialProvider under a parent CredentialProviderPool. The provider type is determined by which member of
 * `providerConfigurationInput` you set: `oauthConfiguration` creates an `OAUTH` provider, `apiKeyConfiguration` an `API_KEY` provider.
 * Set exactly one. The operation always returns 202 Accepted.
 *
 * Creation is asynchronous. The provider is returned with a transitional `status` and reaches `READY` or `FAILED` on its own; poll
 * `GetCredentialProvider` to observe the transition.
 *
 * Credentials this provider caches are encrypted under the parent pool's encryption configuration unless the provider overrides it.
 * Within `oauthConfiguration`, set `providerEncryptionConfiguration` to a customer managed key to use that key in place of the pool's, or
 * to `inheritFromPool` to follow the pool. A provider cannot select service-managed encryption on its own, the only way to use the
 * service-owned key is to inherit it from a pool configured that way. An OAuth provider's response reports which applies in
 * `encryptionSource`, as `INHERITED` or `PROVIDER_OVERRIDE`, alongside the resolved `encryptionConfiguration`.
 *
 * **Required permissions:** in addition to permission for this operation, the service performs these actions on your behalf, each only
 * when the request calls for it: `secretsmanager:GetSecretValue` and `secretsmanager:DescribeSecret` when the provider references a
 * secret you own; `secretsmanager:CreateSecret` when you supply the credential value instead, so that the service stores it in a secret
 * it creates; and `kms:CreateGrant`, `kms:DescribeKey`, `kms:GenerateDataKeyWithoutPlaintext`, `kms:ReEncryptFrom`, `kms:ReEncryptTo`,
 * `kms:Encrypt`, and `kms:Decrypt` when a customer managed KMS key is in use.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CredentialBrokerControlClient, CreateCredentialProviderCommand } from "@aws-sdk/client-credentialbroker-control"; // ES Modules import
 * // const { CredentialBrokerControlClient, CreateCredentialProviderCommand } = require("@aws-sdk/client-credentialbroker-control"); // CommonJS import
 * // import type { CredentialBrokerControlClientConfig } from "@aws-sdk/client-credentialbroker-control";
 * const config = {}; // type is CredentialBrokerControlClientConfig
 * const client = new CredentialBrokerControlClient(config);
 * const input = { // CreateCredentialProviderRequest
 *   credentialProviderPoolIdentifier: "STRING_VALUE", // required
 *   name: "STRING_VALUE", // required
 *   clientToken: "STRING_VALUE",
 *   providerConfigurationInput: { // CredentialProviderConfigurationInput Union: only one key present
 *     oauthConfiguration: { // OAuthCredentialProviderConfigurationInput
 *       allowedGrantTypes: [ // AllowedGrantTypes
 *         "CLIENT_CREDENTIALS" || "TOKEN_EXCHANGE" || "JWT_AUTHORIZATION_GRANT" || "AUTHORIZATION_CODE",
 *       ],
 *       vendorConfigurationInput: { // OAuthVendorConfigurationInput Union: only one key present
 *         githubConfiguration: { // GithubOAuthConfigurationInput
 *           clientAuthenticationConfiguration: { // ClientAuthenticationConfigurationInput
 *             clientAuthenticationMethod: "CLIENT_SECRET_BASIC" || "CLIENT_SECRET_POST" || "NONE",
 *             clientId: "STRING_VALUE", // required
 *             clientSecret: { // ClientSecretInput Union: only one key present
 *               clientSecret: "STRING_VALUE",
 *               clientSecretReference: { // SecretReference
 *                 secretId: "STRING_VALUE", // required
 *                 jsonKey: "STRING_VALUE", // required
 *               },
 *             },
 *           },
 *         },
 *         googleConfiguration: { // GoogleOAuthConfigurationInput
 *           clientAuthenticationConfiguration: {
 *             clientAuthenticationMethod: "CLIENT_SECRET_BASIC" || "CLIENT_SECRET_POST" || "NONE",
 *             clientId: "STRING_VALUE", // required
 *             clientSecret: {//  Union: only one key present
 *               clientSecret: "STRING_VALUE",
 *               clientSecretReference: {
 *                 secretId: "STRING_VALUE", // required
 *                 jsonKey: "STRING_VALUE", // required
 *               },
 *             },
 *           },
 *         },
 *         cognitoConfiguration: { // CognitoOAuthConfigurationInput
 *           clientAuthenticationConfiguration: {
 *             clientAuthenticationMethod: "CLIENT_SECRET_BASIC" || "CLIENT_SECRET_POST" || "NONE",
 *             clientId: "STRING_VALUE", // required
 *             clientSecret: {//  Union: only one key present
 *               clientSecret: "STRING_VALUE",
 *               clientSecretReference: {
 *                 secretId: "STRING_VALUE", // required
 *                 jsonKey: "STRING_VALUE", // required
 *               },
 *             },
 *           },
 *           userPoolId: "STRING_VALUE", // required
 *           cognitoRegion: "STRING_VALUE",
 *           onBehalfOfTokenExchangeConfiguration: { // OnBehalfOfTokenExchangeConfigurationInput
 *             subjectTokenSource: { // SubjectTokenSourceConfiguration Union: only one key present
 *               iamIdentityCenter: {},
 *               credentialProvider: "STRING_VALUE",
 *               credentialProviderSelf: {},
 *             },
 *             tokenExchangeActorConfiguration: { // TokenExchangeActorConfigurationInput
 *               actorTokenContent: "NONE" || "M2M", // required
 *               actorTokenScopes: [ // ScopeList
 *                 "STRING_VALUE",
 *               ],
 *             },
 *             tokenExchangeRequesterConfiguration: { // TokenExchangeRequesterConfigurationInput Union: only one key present
 *               requesterClientAuthenticationConfiguration: {
 *                 clientAuthenticationMethod: "CLIENT_SECRET_BASIC" || "CLIENT_SECRET_POST" || "NONE",
 *                 clientId: "STRING_VALUE", // required
 *                 clientSecret: {//  Union: only one key present
 *                   clientSecret: "STRING_VALUE",
 *                   clientSecretReference: {
 *                     secretId: "STRING_VALUE", // required
 *                     jsonKey: "STRING_VALUE", // required
 *                   },
 *                 },
 *               },
 *               noClient: {},
 *             },
 *           },
 *         },
 *         microsoftConfiguration: { // MicrosoftOAuthConfigurationInput
 *           clientAuthenticationConfiguration: {
 *             clientAuthenticationMethod: "CLIENT_SECRET_BASIC" || "CLIENT_SECRET_POST" || "NONE",
 *             clientId: "STRING_VALUE", // required
 *             clientSecret: {//  Union: only one key present
 *               clientSecret: "STRING_VALUE",
 *               clientSecretReference: {
 *                 secretId: "STRING_VALUE", // required
 *                 jsonKey: "STRING_VALUE", // required
 *               },
 *             },
 *           },
 *           tenantId: "STRING_VALUE",
 *           onBehalfOfTokenExchangeConfiguration: {
 *             subjectTokenSource: {//  Union: only one key present
 *               iamIdentityCenter: {},
 *               credentialProvider: "STRING_VALUE",
 *               credentialProviderSelf: {},
 *             },
 *             tokenExchangeActorConfiguration: {
 *               actorTokenContent: "NONE" || "M2M", // required
 *               actorTokenScopes: [
 *                 "STRING_VALUE",
 *               ],
 *             },
 *             tokenExchangeRequesterConfiguration: {//  Union: only one key present
 *               requesterClientAuthenticationConfiguration: "<ClientAuthenticationConfigurationInput>",
 *               noClient: {},
 *             },
 *           },
 *         },
 *         atlassianConfiguration: { // AtlassianOAuthConfigurationInput
 *           clientAuthenticationConfiguration: "<ClientAuthenticationConfigurationInput>",
 *         },
 *         oktaConfiguration: { // OktaOAuthConfigurationInput
 *           clientAuthenticationConfiguration: "<ClientAuthenticationConfigurationInput>",
 *           oktaDomain: "STRING_VALUE", // required
 *           onBehalfOfTokenExchangeConfiguration: {
 *             subjectTokenSource: {//  Union: only one key present
 *               iamIdentityCenter: {},
 *               credentialProvider: "STRING_VALUE",
 *               credentialProviderSelf: {},
 *             },
 *             tokenExchangeActorConfiguration: {
 *               actorTokenContent: "NONE" || "M2M", // required
 *               actorTokenScopes: [
 *                 "STRING_VALUE",
 *               ],
 *             },
 *             tokenExchangeRequesterConfiguration: {//  Union: only one key present
 *               requesterClientAuthenticationConfiguration: "<ClientAuthenticationConfigurationInput>",
 *               noClient: "<Unit>",
 *             },
 *           },
 *         },
 *         slackConfiguration: { // SlackOAuthConfigurationInput
 *           clientAuthenticationConfiguration: "<ClientAuthenticationConfigurationInput>",
 *         },
 *         salesforceConfiguration: { // SalesforceOAuthConfigurationInput
 *           clientAuthenticationConfiguration: "<ClientAuthenticationConfigurationInput>",
 *           instanceUrl: "STRING_VALUE", // required
 *           onBehalfOfTokenExchangeConfiguration: {
 *             subjectTokenSource: {//  Union: only one key present
 *               iamIdentityCenter: "<Unit>",
 *               credentialProvider: "STRING_VALUE",
 *               credentialProviderSelf: {},
 *             },
 *             tokenExchangeActorConfiguration: {
 *               actorTokenContent: "NONE" || "M2M", // required
 *               actorTokenScopes: [
 *                 "STRING_VALUE",
 *               ],
 *             },
 *             tokenExchangeRequesterConfiguration: {//  Union: only one key present
 *               requesterClientAuthenticationConfiguration: "<ClientAuthenticationConfigurationInput>",
 *               noClient: "<Unit>",
 *             },
 *           },
 *         },
 *         linkedinConfiguration: { // LinkedinOAuthConfigurationInput
 *           clientAuthenticationConfiguration: "<ClientAuthenticationConfigurationInput>",
 *         },
 *         customConfiguration: { // CustomOAuthConfigurationInput
 *           clientAuthenticationConfiguration: "<ClientAuthenticationConfigurationInput>",
 *           oauthDiscovery: { // OAuthDiscovery Union: only one key present
 *             discoveryUrl: "STRING_VALUE",
 *             authorizationServerMetadata: { // AuthorizationServerMetadata
 *               issuer: "STRING_VALUE", // required
 *               tokenEndpoint: "STRING_VALUE", // required
 *               authorizationEndpoint: "STRING_VALUE",
 *             },
 *           },
 *           onBehalfOfTokenExchangeConfiguration: {
 *             subjectTokenSource: {//  Union: only one key present
 *               iamIdentityCenter: "<Unit>",
 *               credentialProvider: "STRING_VALUE",
 *               credentialProviderSelf: {},
 *             },
 *             tokenExchangeActorConfiguration: {
 *               actorTokenContent: "NONE" || "M2M", // required
 *               actorTokenScopes: [
 *                 "STRING_VALUE",
 *               ],
 *             },
 *             tokenExchangeRequesterConfiguration: {//  Union: only one key present
 *               requesterClientAuthenticationConfiguration: "<ClientAuthenticationConfigurationInput>",
 *               noClient: "<Unit>",
 *             },
 *           },
 *         },
 *       },
 *       allowedSessionBindingUrls: [ // AllowedSessionBindingUrls
 *         "STRING_VALUE",
 *       ],
 *       providerEncryptionConfiguration: { // ProviderEncryptionConfiguration Union: only one key present
 *         customerManaged: { // CustomerManagedEncryption
 *           kmsKeyIdentifier: "STRING_VALUE", // required
 *         },
 *         inheritFromPool: "<Unit>",
 *       },
 *     },
 *     apiKeyConfiguration: { // ApiKeyCredentialProviderConfigurationInput
 *       apiKeySecretInput: { // ApiKeySecretInput Union: only one key present
 *         apiKey: "STRING_VALUE",
 *         apiKeySecretReference: "<SecretReference>",
 *       },
 *     },
 *   },
 *   tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new CreateCredentialProviderCommand(input);
 * const response = await client.send(command);
 * // { // CreateCredentialProviderResponse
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
 * //   tags: { // TagMap
 * //     "<keys>": "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param CreateCredentialProviderCommandInput - {@link CreateCredentialProviderCommandInput}
 * @returns {@link CreateCredentialProviderCommandOutput}
 * @see {@link CreateCredentialProviderCommandInput} for command's `input` shape.
 * @see {@link CreateCredentialProviderCommandOutput} for command's `response` shape.
 * @see {@link CredentialBrokerControlClientResolvedConfig | config} for CredentialBrokerControlClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * The caller is not authorized to perform the request, or a resource the request depends on refused access. `reason` distinguishes a
 * denial by this service from a denial reported by a dependency the caller configured, such as a customer-owned secret, KMS key, or
 * external identity provider, which usually points at a permission or configuration fix outside this API.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request conflicts with the current state of the resource. Nothing was changed. Depending on `reason`, the request may succeed if
 * retried once the resource reaches a settled state, or it may require different input (for example a name that is not already taken).
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * The request failed because of an unexpected error in the service. Whether the request took effect is undefined, so for a create or
 * update, read the resource back before retrying. Retryable: the same request may succeed later.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The requested resource does not exist, or the caller is not permitted to know that it exists. A resource that was deleted, or that is
 * still being created, can also be reported this way.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *
 * The request would exceed a service quota, so it was rejected and nothing was created or changed. Delete resources that are no longer
 * needed, or request a quota increase in Service Quotas using `serviceCode` and `quotaCode`, then retry.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied because the caller exceeded a request rate limit. Nothing was changed. Retry with exponential backoff, honoring
 * `retryAfterSeconds` when it is present.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request is not valid. The request was rejected before any change was made, so it is safe to correct the input and retry. Use
 * `reason` to branch in code and `message` for the human-readable detail of which field or combination of fields was at fault.
 *
 * @throws {@link CredentialBrokerControlServiceException}
 *
 * Base exception class for all service exceptions from CredentialBrokerControl service.
 *
 * @public
 */
export class CreateCredentialProviderCommand extends command<CreateCredentialProviderCommandInput, CreateCredentialProviderCommandOutput>(
  _ep0,
  _mw0,
  "CreateCredentialProvider",
  CreateCredentialProvider$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateCredentialProviderRequest;
      output: CreateCredentialProviderResponse;
    };
    sdk: {
      input: CreateCredentialProviderCommandInput;
      output: CreateCredentialProviderCommandOutput;
    };
  };
}
