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
 * <p>Attaches an Amazon Web Services Private CA certificate authority to a workload identity provider as
 *             an X.509 outbound signer, in a slot that is empty. An outbound signer is the signing
 *             authority a provider uses to issue credentials of one format. It belongs to its provider
 *             and has no ARN of its own. IAM groups X.509 signers into slots by key
 *             algorithm.</p>
 *          <p>For an organization-scoped provider, only the organization's management account or a
 *             delegated administrator can call this operation.</p>
 *          <p>The new signer starts in <code>IN_TRANSITION</code> and begins signing after
 *             <code>SigningDelayInHours</code>. Until then, the provider issues no X.509 credentials
 *             from it. To see the new signer and its <code>StartSigningTime</code>, call <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetWorkloadIdentityProvider.html">GetWorkloadIdentityProvider</a> or <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListWorkloadIdentityProviderOutboundSigners.html">ListWorkloadIdentityProviderOutboundSigners</a>.</p>
 *          <p>If the slot for the certificate authority's key algorithm already holds any signer,
 *             the request fails with <code>EntityAlreadyExistsException</code>. That includes a signer
 *             that is disabled, <code>VALIDATING</code> or <code>INACTIVE</code>. To replace the
 *             authority in a slot, use <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_UpdateWorkloadIdentityProviderOutboundSigner.html">UpdateWorkloadIdentityProviderOutboundSigner</a>. To free the slot, use <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_DeleteWorkloadIdentityProviderOutboundSigner.html">DeleteWorkloadIdentityProviderOutboundSigner</a>.</p>
 *          <p>The certificate authority must meet all of the following requirements, and a
 *             certificate authority that fails any of them returns
 *             <code>InvalidInputException</code>:</p>
 *          <ul>
 *             <li>
 *                <p>It is in the US East (N. Virginia) Amazon Web Services Region,
 *                     <code>us-east-1</code>.</p>
 *             </li>
 *             <li>
 *                <p>Its status is <code>ACTIVE</code>.</p>
 *             </li>
 *             <li>
 *                <p>Its type is <code>ROOT</code> or <code>SUBORDINATE</code>. A subordinate
 *                     certificate authority must chain up to a root certificate authority, which is
 *                     the certificate IAM publishes as the trust anchor.</p>
 *             </li>
 *             <li>
 *                <p>Its key algorithm is one of <code>EC_prime256v1</code>,
 *                     <code>EC_secp384r1</code>, <code>EC_secp521r1</code>, <code>RSA_2048</code>,
 *                     <code>RSA_3072</code> or <code>RSA_4096</code>. ML-DSA and SM2 keys are not
 *                     supported.</p>
 *             </li>
 *             <li>
 *                <p>It is a service-affiliated certificate authority created for use with IAM
 *                     Workload Identity, with a <code>UsageMode</code> of
 *                     <code>SERVICE_AFFILIATED</code> and a service affiliation code of
 *                     <code>IAM_WORKLOAD_IDENTITY</code>.</p>
 *             </li>
 *          </ul>
 *          <p>IAM chooses the signature algorithm from the certificate authority's key algorithm
 *             rather than from the certificate authority's configured signing algorithm:</p>
 *          <ul>
 *             <li>
 *                <p>
 *                   <code>EC_prime256v1</code> signs with <code>ECDSA_SHA_256</code>.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <code>EC_secp384r1</code> signs with <code>ECDSA_SHA_384</code>.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <code>EC_secp521r1</code> signs with <code>ECDSA_SHA_512</code>.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <code>RSA_2048</code> signs with
 *                     <code>RSASSA_PKCS1_V1_5_SHA_256</code>.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <code>RSA_3072</code> and <code>RSA_4096</code> sign with
 *                     <code>RSASSA_PKCS1_V1_5_SHA_384</code>.</p>
 *             </li>
 *          </ul>
 *          <note>
 *             <p>IAM calls Amazon Web Services Private CA with your credentials, so you need the
 *                 <code>acm-pca</code> permissions on the certificate authority. If the certificate
 *                 authority is in another account, that certificate authority's resource policy must
 *                 grant them too.</p>
 *          </note>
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
 *  <p>The request was rejected because multiple requests to change this object were submitted
 *       simultaneously. Wait a few minutes and submit your request again.</p>
 *
 * @throws {@link EntityAlreadyExistsException} (client fault)
 *  <p>The request was rejected because it attempted to create a resource that already
 *       exists.</p>
 *
 * @throws {@link InvalidInputException} (client fault)
 *  <p>The request was rejected because an invalid or out-of-range value was supplied for an
 *       input parameter.</p>
 *
 * @throws {@link NoSuchEntityException} (client fault)
 *  <p>The request was rejected because it referenced a resource entity that does not exist. The
 *       error message describes the resource.</p>
 *
 * @throws {@link ServiceFailureException} (server fault)
 *  <p>The request processing has failed because of an unknown error, exception or
 *       failure.</p>
 *
 * @throws {@link IAMServiceException}
 * <p>Base exception class for all service exceptions from IAM service.</p>
 *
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
