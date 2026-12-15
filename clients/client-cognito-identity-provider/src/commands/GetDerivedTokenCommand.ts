// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetDerivedTokenRequest, GetDerivedTokenResponse } from "../models/models_0";
import { GetDerivedToken$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetDerivedTokenCommand}.
 */
export interface GetDerivedTokenCommandInput extends GetDerivedTokenRequest {}
/**
 * @public
 *
 * The output of {@link GetDerivedTokenCommand}.
 */
export interface GetDerivedTokenCommandOutput extends GetDerivedTokenResponse, __MetadataBearer {}

/**
 * Exchanges an existing token for a new token that is scoped and audience-bound for a specific downstream service, following the
 * OAuth 2.0 Token Exchange grant type. For more information about the OAuth 2.0 Token Exchange grant type, see [RFC 8693 - OAuth 2.0
 * Token Exchange](https://tools.ietf.org/html/rfc8693) on the IETF website. Present a `SubjectToken`, the credential that you already
 * hold, to receive a new token appropriate for calling a specific resource server or audience.
 *
 * If you also present an `ActorToken` that identifies an intermediary service, the issued token carries an `act` claim that identifies
 * the intermediary, and downstream services can distinguish a user acting directly from an intermediary acting on the user's behalf. If
 * you don't present an `ActorToken`, the issued token appears as if the user acted directly.
 *
 * To use this operation, you must have IAM credentials, or you must present the requesting app client's `ClientId` and, if the client has
 * a secret, `ClientSecret`, in the request.
 *
 * The requesting app client must have `ALLOW_TOKEN_EXCHANGE_IMPERSONATION` or `ALLOW_TOKEN_EXCHANGE_DELEGATION` in its
 * `ExplicitAuthFlows` (depending on whether you include an `ActorToken`), or the request fails.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CognitoIdentityProviderClient, GetDerivedTokenCommand } from "@aws-sdk/client-cognito-identity-provider"; // ES Modules import
 * // const { CognitoIdentityProviderClient, GetDerivedTokenCommand } = require("@aws-sdk/client-cognito-identity-provider"); // CommonJS import
 * // import type { CognitoIdentityProviderClientConfig } from "@aws-sdk/client-cognito-identity-provider";
 * const config = {}; // type is CognitoIdentityProviderClientConfig
 * const client = new CognitoIdentityProviderClient(config);
 * const input = { // GetDerivedTokenRequest
 *   ClientId: "STRING_VALUE", // required
 *   ClientSecret: "STRING_VALUE",
 *   SubjectToken: "STRING_VALUE", // required
 *   SubjectTokenType: "ACCESS_TOKEN" || "ID_TOKEN" || "SAML2", // required
 *   SubjectTokenProviderName: "STRING_VALUE",
 *   ActorToken: "STRING_VALUE",
 *   ActorTokenType: "ACCESS_TOKEN" || "ID_TOKEN" || "SAML2",
 *   ActorTokenProviderName: "STRING_VALUE",
 *   Scopes: [ // ScopeListType
 *     "STRING_VALUE",
 *   ],
 *   Audiences: [ // AudienceListType
 *     "STRING_VALUE",
 *   ],
 *   Resources: [ // ResourceListType
 *     "STRING_VALUE",
 *   ],
 *   RequestedTokenType: "ACCESS_TOKEN" || "ID_TOKEN",
 * };
 * const command = new GetDerivedTokenCommand(input);
 * const response = await client.send(command);
 * // { // GetDerivedTokenResponse
 * //   IssuedToken: "STRING_VALUE", // required
 * //   IssuedTokenType: "ACCESS_TOKEN" || "ID_TOKEN", // required
 * //   TokenType: "Bearer" || "N_A", // required
 * //   ExpiresIn: Number("int"),
 * //   Scopes: [ // ScopeListType
 * //     "STRING_VALUE",
 * //   ],
 * // };
 *
 * ```
 *
 * @param GetDerivedTokenCommandInput - {@link GetDerivedTokenCommandInput}
 * @returns {@link GetDerivedTokenCommandOutput}
 * @see {@link GetDerivedTokenCommandInput} for command's `input` shape.
 * @see {@link GetDerivedTokenCommandOutput} for command's `response` shape.
 * @see {@link CognitoIdentityProviderClientResolvedConfig | config} for CognitoIdentityProviderClient's `config` shape.
 *
 * @throws {@link ForbiddenException} (client fault)
 *
 * This exception is thrown when WAF doesn't allow your request based on a web ACL that's associated with your user pool.
 *
 * @throws {@link InternalErrorException} (server fault)
 *
 * This exception is thrown when Amazon Cognito encounters an internal error.
 *
 * @throws {@link InvalidLambdaResponseException} (client fault)
 *
 * This exception is thrown when Amazon Cognito encounters an invalid Lambda response.
 *
 * @throws {@link InvalidParameterException} (client fault)
 *
 * This exception is thrown when the Amazon Cognito service encounters an invalid parameter.
 *
 * @throws {@link NotAuthorizedException} (client fault)
 *
 * This exception is thrown when a user isn't authorized.
 *
 * @throws {@link OperationNotEnabledException} (client fault)
 *
 * This exception is thrown when an operation is not available in the current region or for the current user pool configuration. This can
 * occur when attempting to perform operations that are not supported in secondary replica regions.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * This exception is thrown when the Amazon Cognito service can't find the requested resource.
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *
 * This exception is thrown when the user has made too many requests for a given operation.
 *
 * @throws {@link UnexpectedLambdaException} (client fault)
 *
 * This exception is thrown when Amazon Cognito encounters an unexpected exception with Lambda.
 *
 * @throws {@link UserLambdaValidationException} (client fault)
 *
 * This exception is thrown when the Amazon Cognito service encounters a user validation exception with the Lambda service.
 *
 * @throws {@link UserNotFoundException} (client fault)
 *
 * This exception is thrown when a user isn't found.
 *
 * @throws {@link CognitoIdentityProviderServiceException}
 *
 * Base exception class for all service exceptions from CognitoIdentityProvider service.
 *
 * @example Example exchange a subject token for an audience-bound access token
 * ```javascript
 * // The following example exchanges an access token for a new access token that is scoped and audience-bound for the solar-system-data resource server.
 * const input = {
 *   Audiences: [
 *     "solar-system-data"
 *   ],
 *   ClientId: "1example23456789",
 *   ClientSecret: "13ka4h7u28d9oo44tqpq9djqsfvhvu8rk4d2ighvpu0k8fj1c2r9",
 *   Scopes: [
 *     "solar-system-data/asteroids.read"
 *   ],
 *   SubjectToken: "eyJra456defEXAMPLE",
 *   SubjectTokenType: "ACCESS_TOKEN"
 * };
 * const command = new GetDerivedTokenCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   ExpiresIn: 3600,
 *   IssuedToken: "eyJra789ghiEXAMPLE",
 *   IssuedTokenType: "ACCESS_TOKEN",
 *   Scopes: [
 *     "solar-system-data/asteroids.read"
 *   ],
 *   TokenType: "Bearer"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetDerivedTokenCommand extends command<GetDerivedTokenCommandInput, GetDerivedTokenCommandOutput>(
  _ep0,
  _mw0,
  "GetDerivedToken",
  GetDerivedToken$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetDerivedTokenRequest;
      output: GetDerivedTokenResponse;
    };
    sdk: {
      input: GetDerivedTokenCommandInput;
      output: GetDerivedTokenCommandOutput;
    };
  };
}
