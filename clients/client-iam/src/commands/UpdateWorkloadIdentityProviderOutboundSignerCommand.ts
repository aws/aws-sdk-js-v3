// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  UpdateWorkloadIdentityProviderOutboundSignerRequest,
  UpdateWorkloadIdentityProviderOutboundSignerResponse,
} from "../models/models_1";
import { UpdateWorkloadIdentityProviderOutboundSigner$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateWorkloadIdentityProviderOutboundSignerCommand}.
 */
export interface UpdateWorkloadIdentityProviderOutboundSignerCommandInput extends UpdateWorkloadIdentityProviderOutboundSignerRequest {}
/**
 * @public
 *
 * The output of {@link UpdateWorkloadIdentityProviderOutboundSignerCommand}.
 */
export interface UpdateWorkloadIdentityProviderOutboundSignerCommandOutput extends UpdateWorkloadIdentityProviderOutboundSignerResponse, __MetadataBearer {}

/**
 * Rotates the X.509 outbound signer in a slot to a different Amazon Web Services Private CA certificate authority with the same key
 * algorithm. You can also use it to cancel or re-time a rotation that is already in progress.
 *
 * For an organization-scoped provider, only the organization's management account or a delegated administrator can call this operation.
 *
 * The certificate authority you specify determines what happens:
 *
 * - **A new authority** – IAM adds a new entry that starts signing after `SigningDelayInHours`. The current signer keeps signing until
 *   that moment and then stops, so there is no gap and no overlap in signing. The current signer stays `VALIDATING` for 12 hours after it
 *   stops, then becomes `INACTIVE`.
 * - **The authority that is currently signing** – If a rotation is pending, IAM cancels it and signing continues without interruption. If
 *   no rotation is pending, the request makes no change.
 * - **The authority that is being rotated in** – This changes the rotation's timing. Its start time moves to now plus
 *   `SigningDelayInHours`, and the current signer stops at that same moment. IAM adds no entry. You can shorten the delay, and IAM does
 *   not check that the delay leaves verifiers enough time to obtain the new trust material.
 * - **An authority whose entry in the slot has stopped signing** – An entry that is disabled, `VALIDATING` or `INACTIVE` attaches again
 *   as the incoming signer, following the rotation process above.
 *
 * A slot holds at most five entries. When a rotation would exceed that, IAM first deletes the oldest `INACTIVE` entries in the slot,
 * calling
 * [DeleteWorkloadIdentityProviderOutboundSigner](https://docs.aws.amazon.com/IAM/latest/APIReference/API_DeleteWorkloadIdentityProviderOutboundSigner.html)
 * on your behalf. Those deletions are permanent even if the rotation then fails. If there are not enough `INACTIVE` entries, the request
 * fails with `LimitExceededException`.
 *
 * This operation only rotates within a slot. The certificate authority must therefore use the same key algorithm as the slot's signer,
 * and it must meet the certificate authority requirements listed under
 * [CreateWorkloadIdentityProviderOutboundSigner](https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateWorkloadIdentityProviderOutboundSigner.html).
 * To start using a different key algorithm, use `CreateWorkloadIdentityProviderOutboundSigner` to fill that slot.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, UpdateWorkloadIdentityProviderOutboundSignerCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, UpdateWorkloadIdentityProviderOutboundSignerCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // UpdateWorkloadIdentityProviderOutboundSignerRequest
 *   WorkloadIdentityProviderArn: "STRING_VALUE", // required
 *   OutboundSigner: { // WorkloadIdentityOutboundSignerConfiguration Union: only one key present
 *     X509: { // WorkloadIdentityPrivateCa
 *       CertificateAuthorityId: "STRING_VALUE", // required
 *       AccountId: "STRING_VALUE", // required
 *     },
 *   },
 *   SigningDelayInHours: Number("int"),
 * };
 * const command = new UpdateWorkloadIdentityProviderOutboundSignerCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param UpdateWorkloadIdentityProviderOutboundSignerCommandInput - {@link UpdateWorkloadIdentityProviderOutboundSignerCommandInput}
 * @returns {@link UpdateWorkloadIdentityProviderOutboundSignerCommandOutput}
 * @see {@link UpdateWorkloadIdentityProviderOutboundSignerCommandInput} for command's `input` shape.
 * @see {@link UpdateWorkloadIdentityProviderOutboundSignerCommandOutput} for command's `response` shape.
 * @see {@link IAMClientResolvedConfig | config} for IAMClient's `config` shape.
 *
 * @throws {@link ConcurrentModificationException} (client fault)
 *
 * The request was rejected because multiple requests to change this object were submitted simultaneously. Wait a few minutes and submit
 * your request again.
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
export class UpdateWorkloadIdentityProviderOutboundSignerCommand extends command<UpdateWorkloadIdentityProviderOutboundSignerCommandInput, UpdateWorkloadIdentityProviderOutboundSignerCommandOutput>(
  _ep0,
  _mw0,
  "UpdateWorkloadIdentityProviderOutboundSigner",
  UpdateWorkloadIdentityProviderOutboundSigner$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateWorkloadIdentityProviderOutboundSignerRequest;
      output: {};
    };
    sdk: {
      input: UpdateWorkloadIdentityProviderOutboundSignerCommandInput;
      output: UpdateWorkloadIdentityProviderOutboundSignerCommandOutput;
    };
  };
}
