// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateOpenIDConnectProviderRequest, CreateOpenIDConnectProviderResponse } from "../models/models_0";
import { CreateOpenIDConnectProvider$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateOpenIDConnectProviderCommand}.
 */
export interface CreateOpenIDConnectProviderCommandInput extends CreateOpenIDConnectProviderRequest {}
/**
 * @public
 *
 * The output of {@link CreateOpenIDConnectProviderCommand}.
 */
export interface CreateOpenIDConnectProviderCommandOutput extends CreateOpenIDConnectProviderResponse, __MetadataBearer {}

/**
 * Creates an IAM entity to describe an identity provider (IdP) that supports [OpenID Connect (OIDC)](http://openid.net/connect/).
 *
 * The OIDC provider that you create with this operation can be used as a principal in a role's trust policy. Such a policy establishes a
 * trust relationship between Amazon Web Services and the OIDC provider.
 *
 * If you are using an OIDC identity provider from Google, Facebook, or Amazon Cognito, you don't need to create a separate IAM identity
 * provider. These OIDC identity providers are already built-in to Amazon Web Services and are available for your use. Instead, you can
 * move directly to creating new roles using your identity provider. To learn more, see [Creating a role for web identity or OpenID
 * connect federation](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-idp_oidc.html) in the *IAM User Guide*.
 *
 * When you create the IAM OIDC provider, you specify the following:
 *
 * - The URL of the OIDC identity provider (IdP) to trust
 * - A list of client IDs (also known as audiences) that identify the application or applications allowed to authenticate using the OIDC
 *   provider
 * - A list of tags that are attached to the specified IAM OIDC provider
 * - A list of thumbprints of one or more server certificates that the IdP uses
 * - A trusted identity propagation context provider that defines how the subject is derived and how keys from the provider's token are
 *   mapped into trusted context keys. Specifying a context provider enables trusted identity propagation for the provider. For more
 *   information, see [ContextProvider](https://docs.aws.amazon.com/IAM/latest/APIReference/API_ContextProvider.html).
 * - The ARN of an IAM Identity Center instance to associate with the OIDC provider. If you specify an IAM Identity Center instance, you
 *   must also specify a context provider.
 *
 * You get the URL, client IDs, and thumbprints from the OIDC IdP you want to use to access Amazon Web Services.
 *
 * > **Note:** Amazon Web Services secures communication with OIDC identity providers (IdPs) using our library of trusted root certificate
 * > authorities (CAs) to verify the JSON Web Key Set (JWKS) endpoint's TLS certificate. If your OIDC IdP relies on a certificate that is
 * > not signed by one of these trusted CAs, only then we secure communication using the thumbprints set in the IdP's configuration.
 *
 * > **Note:** The trust for the OIDC provider is derived from the IAM provider that this operation creates. Therefore, it is best to
 * > limit access to the
 * > [CreateOpenIDConnectProvider](https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateOpenIDConnectProvider.html) operation to
 * > highly privileged users.
 *
 * To control who can configure trusted identity propagation on an OIDC provider, use the
 * [iam:EnableIdentityPropagation](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_iam-condition-keys.html#ck_EnableIdentityPropagation),
 * [iam:EnableIdentityCenterAssociation](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_iam-condition-keys.html#ck_EnableIdentityCenterAssociation),
 * [iam:RequestIdentityProviderIssuers](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_iam-condition-keys.html#ck_RequestIdentityProviderIssuers),
 * [iam:ResourceIdentityProviderIssuers](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_iam-condition-keys.html#ck_ResourceIdentityProviderIssuers),
 * [iam:RequestIdentityCenterInstanceArn](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_iam-condition-keys.html#ck_RequestIdentityCenterInstanceArn),
 * and
 * [iam:ResourceIdentityCenterInstanceArn](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_iam-condition-keys.html#ck_ResourceIdentityCenterInstanceArn)
 * condition keys in IAM policies. The `Request` keys contain the values in the request. The `Resource` keys contain the values stored on
 * the provider.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, CreateOpenIDConnectProviderCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, CreateOpenIDConnectProviderCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // CreateOpenIDConnectProviderRequest
 *   Url: "STRING_VALUE", // required
 *   ClientIDList: [ // clientIDListType
 *     "STRING_VALUE",
 *   ],
 *   ThumbprintList: [ // thumbprintListType
 *     "STRING_VALUE",
 *   ],
 *   Tags: [ // tagListType
 *     { // Tag
 *       Key: "STRING_VALUE", // required
 *       Value: "STRING_VALUE", // required
 *     },
 *   ],
 *   ContextProvider: { // ContextProvider
 *     KeyDefinitionList: [ // keyDefinitionListType
 *       { // ContextProviderKeyDefinition
 *         SourceKey: "STRING_VALUE", // required
 *         TargetKey: "STRING_VALUE",
 *       },
 *     ],
 *     SubjectSourceKey: "STRING_VALUE", // required
 *     SubjectTypeValue: "STRING_VALUE",
 *     SubjectTypeSourceKey: "STRING_VALUE",
 *   },
 *   IdentityCenterInstanceArn: "STRING_VALUE",
 * };
 * const command = new CreateOpenIDConnectProviderCommand(input);
 * const response = await client.send(command);
 * // { // CreateOpenIDConnectProviderResponse
 * //   OpenIDConnectProviderArn: "STRING_VALUE",
 * //   Tags: [ // tagListType
 * //     { // Tag
 * //       Key: "STRING_VALUE", // required
 * //       Value: "STRING_VALUE", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param CreateOpenIDConnectProviderCommandInput - {@link CreateOpenIDConnectProviderCommandInput}
 * @returns {@link CreateOpenIDConnectProviderCommandOutput}
 * @see {@link CreateOpenIDConnectProviderCommandInput} for command's `input` shape.
 * @see {@link CreateOpenIDConnectProviderCommandOutput} for command's `response` shape.
 * @see {@link IAMClientResolvedConfig | config} for IAMClient's `config` shape.
 *
 * @throws {@link ConcurrentModificationException} (client fault)
 *
 * The request was rejected because multiple requests to change this object were submitted simultaneously. Wait a few minutes and submit
 * your request again.
 *
 * @throws {@link EntityAlreadyExistsException} (client fault)
 *
 * The request was rejected because it attempted to create a resource that already exists.
 *
 * @throws {@link InvalidInputException} (client fault)
 *
 * The request was rejected because an invalid or out-of-range value was supplied for an input parameter.
 *
 * @throws {@link LimitExceededException} (client fault)
 *
 * The request was rejected because it attempted to create resources beyond the current Amazon Web Services account limits. The error
 * message describes the limit exceeded.
 *
 * @throws {@link OpenIdIdpCommunicationErrorException} (client fault)
 *
 * The request failed because IAM cannot connect to the OpenID Connect identity provider URL.
 *
 * @throws {@link ServiceFailureException} (server fault)
 *
 * The request processing has failed because of an unknown error, exception or failure.
 *
 * @throws {@link IAMServiceException}
 *
 * Base exception class for all service exceptions from IAM service.
 *
 * @example To create an instance profile
 * ```javascript
 * // The following example defines a new OIDC provider in IAM with a client ID of my-application-id and pointing at the server with a URL of https://server.example.com.
 * const input = {
 *   ClientIDList: [
 *     "my-application-id"
 *   ],
 *   ThumbprintList: [
 *     "3768084dfb3d2b68b7897bf5f565da8efEXAMPLE"
 *   ],
 *   Url: "https://server.example.com"
 * };
 * const command = new CreateOpenIDConnectProviderCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   OpenIDConnectProviderArn: "arn:aws:iam::123456789012:oidc-provider/server.example.com"
 * }
 * *\/
 * ```
 *
 * @example To create an OIDC provider with trusted identity propagation
 * ```javascript
 * // The following example creates an OIDC provider with a context provider that uses the sub claim as the subject and maps the department claim to a trusted context key. It also associates an IAM Identity Center instance with the provider.
 * const input = {
 *   ClientIDList: [
 *     "my-application-id"
 *   ],
 *   ContextProvider: {
 *     KeyDefinitionList: [
 *       {
 *         SourceKey: "department",
 *         TargetKey: "department"
 *       }
 *     ],
 *     SubjectSourceKey: "sub",
 *     SubjectTypeValue: "user"
 *   },
 *   IdentityCenterInstanceArn: "arn:aws:sso:::instance/ssoins-1234567890abcdef",
 *   ThumbprintList: [
 *     "3768084dfb3d2b68b7897bf5f565da8efEXAMPLE"
 *   ],
 *   Url: "https://server.example.com"
 * };
 * const command = new CreateOpenIDConnectProviderCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   OpenIDConnectProviderArn: "arn:aws:iam::123456789012:oidc-provider/server.example.com"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateOpenIDConnectProviderCommand extends command<CreateOpenIDConnectProviderCommandInput, CreateOpenIDConnectProviderCommandOutput>(
  _ep0,
  _mw0,
  "CreateOpenIDConnectProvider",
  CreateOpenIDConnectProvider$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateOpenIDConnectProviderRequest;
      output: CreateOpenIDConnectProviderResponse;
    };
    sdk: {
      input: CreateOpenIDConnectProviderCommandInput;
      output: CreateOpenIDConnectProviderCommandOutput;
    };
  };
}
