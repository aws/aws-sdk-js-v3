// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  CreateWorkloadIdentityProviderOutboundSignerRequest,
  CreateWorkloadIdentityProviderOutboundSignerResponse,
} from "../models/models_0";
import { CreateWorkloadIdentityProviderOutboundSigner$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateWorkloadIdentityProviderOutboundSignerCommand}.
 */
export interface CreateWorkloadIdentityProviderOutboundSignerCommandInput extends CreateWorkloadIdentityProviderOutboundSignerRequest {}
/**
 * @public
 *
 * The output of {@link CreateWorkloadIdentityProviderOutboundSignerCommand}.
 */
export interface CreateWorkloadIdentityProviderOutboundSignerCommandOutput extends CreateWorkloadIdentityProviderOutboundSignerResponse, __MetadataBearer {}

/**
 * Attaches an Amazon Web Services Private CA certificate authority to a workload identity provider as an X.509 outbound signer, in a slot
 * that is empty. An outbound signer is the signing authority a provider uses to issue credentials of one format. It belongs to its
 * provider and has no ARN of its own. IAM groups X.509 signers into slots by key algorithm.
 *
 * For an organization-scoped provider, only the organization's management account or a delegated administrator can call this operation.
 *
 * The new signer starts in `IN_TRANSITION` and begins signing after `SigningDelayInHours`. Until then, the provider issues no X.509
 * credentials from it. To see the new signer and its `StartSigningTime`, call
 * [GetWorkloadIdentityProvider](https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetWorkloadIdentityProvider.html) or
 * [ListWorkloadIdentityProviderOutboundSigners](https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListWorkloadIdentityProviderOutboundSigners.html).
 *
 * If the slot for the certificate authority's key algorithm already holds any signer, the request fails with
 * `EntityAlreadyExistsException`. That includes a signer that is disabled, `VALIDATING` or `INACTIVE`. To replace the authority in a
 * slot, use
 * [UpdateWorkloadIdentityProviderOutboundSigner](https://docs.aws.amazon.com/IAM/latest/APIReference/API_UpdateWorkloadIdentityProviderOutboundSigner.html).
 * To free the slot, use
 * [DeleteWorkloadIdentityProviderOutboundSigner](https://docs.aws.amazon.com/IAM/latest/APIReference/API_DeleteWorkloadIdentityProviderOutboundSigner.html).
 *
 * The certificate authority must meet all of the following requirements, and a certificate authority that fails any of them returns
 * `InvalidInputException`:
 *
 * - It is in the US East (N. Virginia) Amazon Web Services Region, `us-east-1`.
 * - Its status is `ACTIVE`.
 * - Its type is `ROOT` or `SUBORDINATE`. A subordinate certificate authority must chain up to a root certificate authority, which is the
 *   certificate IAM publishes as the trust anchor.
 * - Its key algorithm is one of `EC_prime256v1`, `EC_secp384r1`, `EC_secp521r1`, `RSA_2048`, `RSA_3072` or `RSA_4096`. ML-DSA and SM2
 *   keys are not supported.
 * - It is a service-affiliated certificate authority created for use with IAM Workload Identity, with a `UsageMode` of
 *   `SERVICE_AFFILIATED` and a service affiliation code of `IAM_WORKLOAD_IDENTITY`.
 *
 * IAM chooses the signature algorithm from the certificate authority's key algorithm rather than from the certificate authority's
 * configured signing algorithm:
 *
 * - `EC_prime256v1` signs with `ECDSA_SHA_256`.
 * - `EC_secp384r1` signs with `ECDSA_SHA_384`.
 * - `EC_secp521r1` signs with `ECDSA_SHA_512`.
 * - `RSA_2048` signs with `RSASSA_PKCS1_V1_5_SHA_256`.
 * - `RSA_3072` and `RSA_4096` sign with `RSASSA_PKCS1_V1_5_SHA_384`.
 *
 * > **Note:** IAM calls Amazon Web Services Private CA with your credentials, so you need the `acm-pca` permissions on the certificate
 * > authority. If the certificate authority is in another account, that certificate authority's resource policy must grant them too.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, CreateWorkloadIdentityProviderOutboundSignerCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, CreateWorkloadIdentityProviderOutboundSignerCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // CreateWorkloadIdentityProviderOutboundSignerRequest
 *   WorkloadIdentityProviderArn: "STRING_VALUE", // required
 *   OutboundSigner: { // WorkloadIdentityOutboundSignerConfiguration Union: only one key present
 *     X509: { // WorkloadIdentityPrivateCa
 *       CertificateAuthorityId: "STRING_VALUE", // required
 *       AccountId: "STRING_VALUE", // required
 *     },
 *   },
 *   SigningDelayInHours: Number("int"),
 * };
 * const command = new CreateWorkloadIdentityProviderOutboundSignerCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param CreateWorkloadIdentityProviderOutboundSignerCommandInput - {@link CreateWorkloadIdentityProviderOutboundSignerCommandInput}
 * @returns {@link CreateWorkloadIdentityProviderOutboundSignerCommandOutput}
 * @see {@link CreateWorkloadIdentityProviderOutboundSignerCommandInput} for command's `input` shape.
 * @see {@link CreateWorkloadIdentityProviderOutboundSignerCommandOutput} for command's `response` shape.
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
 * @throws {@link NoSuchEntityException} (client fault)
 *
 * The request was rejected because it referenced a resource entity that does not exist. The error message describes the resource.
 *
 * @throws {@link ServiceFailureException} (server fault)
 *
 * The request processing has failed because of an unknown error, exception or failure.
 *
 * @throws {@link IAMServiceException}
 *
 * Base exception class for all service exceptions from IAM service.
 *
 * @public
 */
export class CreateWorkloadIdentityProviderOutboundSignerCommand extends command<CreateWorkloadIdentityProviderOutboundSignerCommandInput, CreateWorkloadIdentityProviderOutboundSignerCommandOutput>(
  _ep0,
  _mw0,
  "CreateWorkloadIdentityProviderOutboundSigner",
  CreateWorkloadIdentityProviderOutboundSigner$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateWorkloadIdentityProviderOutboundSignerRequest;
      output: {};
    };
    sdk: {
      input: CreateWorkloadIdentityProviderOutboundSignerCommandInput;
      output: CreateWorkloadIdentityProviderOutboundSignerCommandOutput;
    };
  };
}
