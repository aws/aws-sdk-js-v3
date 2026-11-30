// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetOAuthTokenRequest, GetOAuthTokenResponse } from "../models/models_0";
import { GetOAuthToken$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetOAuthTokenCommand}.
 */
export interface GetOAuthTokenCommandInput extends GetOAuthTokenRequest {}
/**
 * @public
 *
 * The output of {@link GetOAuthTokenCommand}.
 */
export interface GetOAuthTokenCommandOutput extends GetOAuthTokenResponse, __MetadataBearer {}

/**
 * <p>Retrieves an OAuth access token from a credential provider. The broker authenticates to the provider's authorization server with the client credentials configured on the provider, obtains a token, and returns it — so your workload never handles the provider's client secret.</p> <p>The broker caches the access token it obtains until that token expires, or for up to one hour when the token's own lifetime is longer than an hour. A call made while a cached token is still valid returns that token instead of requesting a new one; set <code>forceAuthentication</code> to bypass the cache and force a fresh request to the authorization server.</p> <p>The grant type you name must be one the provider allows. CLIENT_CREDENTIALS returns a token representing the workload itself; TOKEN_EXCHANGE returns a token that preserves the identity of the caller the workload is acting for; AUTHORIZATION_CODE returns a token representing an end user who granted consent, and requires a consent session that user has already completed, named in <code>sessionUri</code>; JWT_AUTHORIZATION_GRANT presents a signed JWT as the grant, so no client secret is sent on the token request. Of the supported vendors, only Microsoft Entra ID accepts this grant today: Entra implements on-behalf-of delegation with the RFC 7523 JWT bearer grant (<code>urn:ietf:params:oauth:grant-type:jwt-bearer</code>), where other authorization servers use RFC 8693 token exchange.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CredentialBrokerClient, GetOAuthTokenCommand } from "@aws-sdk/client-credentialbroker"; // ES Modules import
 * // const { CredentialBrokerClient, GetOAuthTokenCommand } = require("@aws-sdk/client-credentialbroker"); // CommonJS import
 * // import type { CredentialBrokerClientConfig } from "@aws-sdk/client-credentialbroker";
 * const config = {}; // type is CredentialBrokerClientConfig
 * const client = new CredentialBrokerClient(config);
 * const input = { // GetOAuthTokenRequest
 *   credentialProviderArn: "STRING_VALUE", // required
 *   grantType: "CLIENT_CREDENTIALS" || "TOKEN_EXCHANGE" || "JWT_AUTHORIZATION_GRANT" || "AUTHORIZATION_CODE", // required
 *   scopes: [ // Scopes
 *     "STRING_VALUE",
 *   ],
 *   resources: [ // Resources
 *     "STRING_VALUE",
 *   ],
 *   audiences: [ // Audiences
 *     "STRING_VALUE",
 *   ],
 *   customParameters: { // CustomParameters
 *     "<keys>": "STRING_VALUE",
 *   },
 *   forceAuthentication: true || false,
 *   sessionUri: "STRING_VALUE",
 * };
 * const command = new GetOAuthTokenCommand(input);
 * const response = await client.send(command);
 * // { // GetOAuthTokenResponse
 * //   accessToken: "STRING_VALUE",
 * //   expiresAt: new Date("TIMESTAMP"),
 * //   sessionStatus: "IN_PROGRESS" || "COMPLETED" || "FAILED",
 * // };
 *
 * ```
 *
 * @param GetOAuthTokenCommandInput - {@link GetOAuthTokenCommandInput}
 * @returns {@link GetOAuthTokenCommandOutput}
 * @see {@link GetOAuthTokenCommandInput} for command's `input` shape.
 * @see {@link GetOAuthTokenCommandOutput} for command's `response` shape.
 * @see {@link CredentialBrokerClientResolvedConfig | config} for CredentialBrokerClient's `config` shape.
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
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request would exceed a service quota, so it was rejected and nothing was created or changed. Delete resources that are no longer needed, or request a quota increase in Service Quotas using <code>serviceCode</code> and <code>quotaCode</code>, then retry.</p>
 *
 * @throws {@link ServiceUnavailableException} (server fault)
 *  <p>A downstream dependency the broker relies on is temporarily unavailable, notably the customer's external IdP token/discovery endpoint (upstream 5xx, <code>server_error</code>, or <code>temporarily_unavailable</code>). Retryable: the same request may succeed later.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because the caller exceeded a request rate limit. Nothing was changed. Retry with exponential backoff, honoring <code>retryAfterSeconds</code> when it is present.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request is not valid. The request was rejected before any change was made, so it is safe to correct the input and retry. Use <code>reason</code> to branch in code and <code>message</code> for the human-readable detail of which field or combination of fields was at fault.</p>
 *
 * @throws {@link CredentialBrokerServiceException}
 * <p>Base exception class for all service exceptions from CredentialBroker service.</p>
 *
 *
 * @public
 */
export class GetOAuthTokenCommand extends command<GetOAuthTokenCommandInput, GetOAuthTokenCommandOutput>(
  _ep0,
  _mw0,
  "GetOAuthToken",
  GetOAuthToken$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetOAuthTokenRequest;
      output: GetOAuthTokenResponse;
    };
    sdk: {
      input: GetOAuthTokenCommandInput;
      output: GetOAuthTokenCommandOutput;
    };
  };
}
