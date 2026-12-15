// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DeleteWorkloadIdentityProviderOutboundSignerRequest,
  DeleteWorkloadIdentityProviderOutboundSignerResponse,
} from "../models/models_0";
import { DeleteWorkloadIdentityProviderOutboundSigner$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteWorkloadIdentityProviderOutboundSignerCommand}.
 */
export interface DeleteWorkloadIdentityProviderOutboundSignerCommandInput extends DeleteWorkloadIdentityProviderOutboundSignerRequest {}
/**
 * @public
 *
 * The output of {@link DeleteWorkloadIdentityProviderOutboundSignerCommand}.
 */
export interface DeleteWorkloadIdentityProviderOutboundSignerCommandOutput extends DeleteWorkloadIdentityProviderOutboundSignerResponse, __MetadataBearer {}

/**
 * <p>Permanently removes one X.509 outbound signer entry from a workload identity provider.
 *             The provider stops signing with that entry's certificate authority, and IAM stops
 *             publishing the entry's trust material. The certificate authority itself is not
 *             deleted.</p>
 *          <p>For an organization-scoped provider, only the organization's management account or a
 *             delegated administrator can call this operation.</p>
 *          <important>
 *             <p>Credentials issued by a deleted signer can no longer be verified. To stop signing
 *                 while keeping existing credentials verifiable, use <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_DisableWorkloadIdentityProviderOutboundSigner.html">DisableWorkloadIdentityProviderOutboundSigner</a> and wait until the signer
 *                 is <code>INACTIVE</code> before you delete it.</p>
 *          </important>
 *          <p>You can delete a <code>VALIDATING</code> or an <code>INACTIVE</code> entry. IAM
 *             rejects an <code>ACTIVE</code> or an <code>IN_TRANSITION</code> entry with
 *             <code>InvalidInputException</code>, so disable the signer first.</p>
 *          <p>You identify the entry by its certificate authority, through the identifier and the
 *             account. IAM removes only that entry, even if the slot holds others. After you delete
 *             the last entry in a slot, <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateWorkloadIdentityProviderOutboundSigner.html">CreateWorkloadIdentityProviderOutboundSigner</a> can fill the slot
 *             again.</p>
 *          <p>IAM releases the association in Amazon Web Services Private CA using your credentials. If Amazon Web Services
 *             Private CA refuses to release the association, IAM removes nothing. If Amazon Web Services Private
 *             CA reports that the association is already gone, the deletion goes ahead. In neither
 *             case is the certificate authority or its certificate deleted. The certificate
 *             authority remains in Amazon Web Services Private CA in your account, and deleting it there is a
 *             separate action that you take yourself.</p>
 *          <p>Delete every X.509 outbound signer on a provider before you delete the provider
 *             itself.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, DeleteWorkloadIdentityProviderOutboundSignerCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, DeleteWorkloadIdentityProviderOutboundSignerCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // DeleteWorkloadIdentityProviderOutboundSignerRequest
 *   WorkloadIdentityProviderArn: "STRING_VALUE", // required
 *   OutboundSigner: { // WorkloadIdentityOutboundSignerConfiguration Union: only one key present
 *     X509: { // WorkloadIdentityPrivateCa
 *       CertificateAuthorityId: "STRING_VALUE", // required
 *       AccountId: "STRING_VALUE", // required
 *     },
 *   },
 * };
 * const command = new DeleteWorkloadIdentityProviderOutboundSignerCommand(input);
 * const response = await client.send(command);
 * // { // DeleteWorkloadIdentityProviderOutboundSignerResponse
 * //   WorkloadIdentityProviderArn: "STRING_VALUE", // required
 * //   OutboundSigner: { // WorkloadIdentityOutboundSignerConfiguration Union: only one key present
 * //     X509: { // WorkloadIdentityPrivateCa
 * //       CertificateAuthorityId: "STRING_VALUE", // required
 * //       AccountId: "STRING_VALUE", // required
 * //     },
 * //   },
 * //   Status: "SUCCEEDED", // required
 * // };
 *
 * ```
 *
 * @param DeleteWorkloadIdentityProviderOutboundSignerCommandInput - {@link DeleteWorkloadIdentityProviderOutboundSignerCommandInput}
 * @returns {@link DeleteWorkloadIdentityProviderOutboundSignerCommandOutput}
 * @see {@link DeleteWorkloadIdentityProviderOutboundSignerCommandInput} for command's `input` shape.
 * @see {@link DeleteWorkloadIdentityProviderOutboundSignerCommandOutput} for command's `response` shape.
 * @see {@link IAMClientResolvedConfig | config} for IAMClient's `config` shape.
 *
 * @throws {@link ConcurrentModificationException} (client fault)
 *  <p>The request was rejected because multiple requests to change this object were submitted
 *       simultaneously. Wait a few minutes and submit your request again.</p>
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
export class DeleteWorkloadIdentityProviderOutboundSignerCommand extends command<DeleteWorkloadIdentityProviderOutboundSignerCommandInput, DeleteWorkloadIdentityProviderOutboundSignerCommandOutput>(
  _ep0,
  _mw0,
  "DeleteWorkloadIdentityProviderOutboundSigner",
  DeleteWorkloadIdentityProviderOutboundSigner$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteWorkloadIdentityProviderOutboundSignerRequest;
      output: DeleteWorkloadIdentityProviderOutboundSignerResponse;
    };
    sdk: {
      input: DeleteWorkloadIdentityProviderOutboundSignerCommandInput;
      output: DeleteWorkloadIdentityProviderOutboundSignerCommandOutput;
    };
  };
}
