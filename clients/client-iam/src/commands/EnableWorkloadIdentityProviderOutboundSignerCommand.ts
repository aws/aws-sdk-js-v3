// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  EnableWorkloadIdentityProviderOutboundSignerRequest,
  EnableWorkloadIdentityProviderOutboundSignerResponse,
} from "../models/models_0";
import { EnableWorkloadIdentityProviderOutboundSigner$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link EnableWorkloadIdentityProviderOutboundSignerCommand}.
 */
export interface EnableWorkloadIdentityProviderOutboundSignerCommandInput extends EnableWorkloadIdentityProviderOutboundSignerRequest {}
/**
 * @public
 *
 * The output of {@link EnableWorkloadIdentityProviderOutboundSignerCommand}.
 */
export interface EnableWorkloadIdentityProviderOutboundSignerCommandOutput extends EnableWorkloadIdentityProviderOutboundSignerResponse, __MetadataBearer {}

/**
 * Resumes X.509 signing that was stopped with
 * [DisableWorkloadIdentityProviderOutboundSigner](https://docs.aws.amazon.com/IAM/latest/APIReference/API_DisableWorkloadIdentityProviderOutboundSigner.html).
 *
 * For an organization-scoped provider, only the organization's management account or a delegated administrator can call this operation.
 *
 * In each slot, IAM resumes the entry that stopped signing most recently, even if that entry has already become `INACTIVE`. Each resumed
 * entry returns to `IN_TRANSITION` and IAM clears its end and expiration times. The entry starts signing after `SigningDelayInHours`, so
 * its trust material reaches verifiers again first. Other entries keep retiring on their own schedule.
 *
 * Two rules govern which entries IAM can resume. IAM never resumes an entry that a cancelled rotation stopped before it ever signed, and
 * it does resume an entry that you disabled during its `IN_TRANSITION` period.
 *
 * > **Important:** IAM does not recheck the certificate authority when it resumes a signer. Confirm that the certificate authority is
 * > still active in Amazon Web Services Private CA before you enable the signer. Otherwise, credentials issued after signing resumes
 * > fail.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, EnableWorkloadIdentityProviderOutboundSignerCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, EnableWorkloadIdentityProviderOutboundSignerCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // EnableWorkloadIdentityProviderOutboundSignerRequest
 *   WorkloadIdentityProviderArn: "STRING_VALUE", // required
 *   SignerType: "X509" || "JWT", // required
 *   SigningDelayInHours: Number("int"),
 * };
 * const command = new EnableWorkloadIdentityProviderOutboundSignerCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param EnableWorkloadIdentityProviderOutboundSignerCommandInput - {@link EnableWorkloadIdentityProviderOutboundSignerCommandInput}
 * @returns {@link EnableWorkloadIdentityProviderOutboundSignerCommandOutput}
 * @see {@link EnableWorkloadIdentityProviderOutboundSignerCommandInput} for command's `input` shape.
 * @see {@link EnableWorkloadIdentityProviderOutboundSignerCommandOutput} for command's `response` shape.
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
export class EnableWorkloadIdentityProviderOutboundSignerCommand extends command<EnableWorkloadIdentityProviderOutboundSignerCommandInput, EnableWorkloadIdentityProviderOutboundSignerCommandOutput>(
  _ep0,
  _mw0,
  "EnableWorkloadIdentityProviderOutboundSigner",
  EnableWorkloadIdentityProviderOutboundSigner$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: EnableWorkloadIdentityProviderOutboundSignerRequest;
      output: {};
    };
    sdk: {
      input: EnableWorkloadIdentityProviderOutboundSignerCommandInput;
      output: EnableWorkloadIdentityProviderOutboundSignerCommandOutput;
    };
  };
}
