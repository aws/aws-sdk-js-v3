// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DisableWorkloadIdentityProviderOutboundSignerRequest,
  DisableWorkloadIdentityProviderOutboundSignerResponse,
} from "../models/models_0";
import { DisableWorkloadIdentityProviderOutboundSigner$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DisableWorkloadIdentityProviderOutboundSignerCommand}.
 */
export interface DisableWorkloadIdentityProviderOutboundSignerCommandInput extends DisableWorkloadIdentityProviderOutboundSignerRequest {}
/**
 * @public
 *
 * The output of {@link DisableWorkloadIdentityProviderOutboundSignerCommand}.
 */
export interface DisableWorkloadIdentityProviderOutboundSignerCommandOutput extends DisableWorkloadIdentityProviderOutboundSignerResponse, __MetadataBearer {}

/**
 * <p>Immediately stops a workload identity provider from issuing X.509 credentials.</p>
 *          <p>For an organization-scoped provider, only the organization's management account or a
 *             delegated administrator can call this operation.</p>
 *          <ul>
 *             <li>
 *                <p>
 *                   <b>It stops every X.509 signer that is signing or waiting
 *                         to sign</b> – That includes both halves of a rotation in
 *                     progress, across all slots. A signing entry gets an <code>EndSigningTime</code>
 *                     of now, and an entry still in <code>IN_TRANSITION</code> stops before it ever
 *                     signs.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <b>It keeps trust material published for 12
 *                         hours</b> – Every stopped entry gets a
 *                     <code>DiscoveryExpirationTime</code> of now plus 12 hours, so credentials it
 *                     already issued keep verifying. Stopped entries become <code>VALIDATING</code>,
 *                     then <code>INACTIVE</code> after 12 hours.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <b>It removes nothing</b> – IAM keeps the
 *                     certificate authority associations and the signer configuration, so <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_EnableWorkloadIdentityProviderOutboundSigner.html">EnableWorkloadIdentityProviderOutboundSigner</a> can resume
 *                     signing.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <b>It is idempotent</b> – Calling it again
 *                     while a signer is still <code>VALIDATING</code> succeeds and changes
 *                     nothing.</p>
 *             </li>
 *          </ul>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, DisableWorkloadIdentityProviderOutboundSignerCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, DisableWorkloadIdentityProviderOutboundSignerCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // DisableWorkloadIdentityProviderOutboundSignerRequest
 *   WorkloadIdentityProviderArn: "STRING_VALUE", // required
 *   SignerType: "X509" || "JWT", // required
 * };
 * const command = new DisableWorkloadIdentityProviderOutboundSignerCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DisableWorkloadIdentityProviderOutboundSignerCommandInput - {@link DisableWorkloadIdentityProviderOutboundSignerCommandInput}
 * @returns {@link DisableWorkloadIdentityProviderOutboundSignerCommandOutput}
 * @see {@link DisableWorkloadIdentityProviderOutboundSignerCommandInput} for command's `input` shape.
 * @see {@link DisableWorkloadIdentityProviderOutboundSignerCommandOutput} for command's `response` shape.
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
export class DisableWorkloadIdentityProviderOutboundSignerCommand extends command<DisableWorkloadIdentityProviderOutboundSignerCommandInput, DisableWorkloadIdentityProviderOutboundSignerCommandOutput>(
  _ep0,
  _mw0,
  "DisableWorkloadIdentityProviderOutboundSigner",
  DisableWorkloadIdentityProviderOutboundSigner$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DisableWorkloadIdentityProviderOutboundSignerRequest;
      output: {};
    };
    sdk: {
      input: DisableWorkloadIdentityProviderOutboundSignerCommandInput;
      output: DisableWorkloadIdentityProviderOutboundSignerCommandOutput;
    };
  };
}
