// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  PutWorkloadIdentityProviderResourcePolicyRequest,
  PutWorkloadIdentityProviderResourcePolicyResponse,
} from "../models/models_1";
import { PutWorkloadIdentityProviderResourcePolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutWorkloadIdentityProviderResourcePolicyCommand}.
 */
export interface PutWorkloadIdentityProviderResourcePolicyCommandInput extends PutWorkloadIdentityProviderResourcePolicyRequest {}
/**
 * @public
 *
 * The output of {@link PutWorkloadIdentityProviderResourcePolicyCommand}.
 */
export interface PutWorkloadIdentityProviderResourcePolicyCommandOutput extends PutWorkloadIdentityProviderResourcePolicyResponse, __MetadataBearer {}

/**
 * <p>Attaches a resource policy to a workload identity provider, or replaces the one
 *             attached. A provider carries at most one resource policy, and the policy is a property
 *             of the provider rather than a resource of its own.</p>
 *          <p>A member account binding to an organization-scoped provider needs a matching
 *             <code>Allow</code> here for <code>iam:AssociateWorkloadIdentityTemplate</code> or
 *             <code>iam:DisassociateWorkloadIdentityTemplate</code>, in addition to its own identity
 *             policy.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, PutWorkloadIdentityProviderResourcePolicyCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, PutWorkloadIdentityProviderResourcePolicyCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // PutWorkloadIdentityProviderResourcePolicyRequest
 *   WorkloadIdentityProviderArn: "STRING_VALUE", // required
 *   PolicyDocument: "STRING_VALUE", // required
 * };
 * const command = new PutWorkloadIdentityProviderResourcePolicyCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param PutWorkloadIdentityProviderResourcePolicyCommandInput - {@link PutWorkloadIdentityProviderResourcePolicyCommandInput}
 * @returns {@link PutWorkloadIdentityProviderResourcePolicyCommandOutput}
 * @see {@link PutWorkloadIdentityProviderResourcePolicyCommandInput} for command's `input` shape.
 * @see {@link PutWorkloadIdentityProviderResourcePolicyCommandOutput} for command's `response` shape.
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
 * @throws {@link LimitExceededException} (client fault)
 *  <p>The request was rejected because it attempted to create resources beyond the current
 *       Amazon Web Services account limits. The error message describes the limit exceeded.</p>
 *
 * @throws {@link MalformedPolicyDocumentException} (client fault)
 *  <p>The request was rejected because the policy document was malformed. The error message
 *       describes the specific error.</p>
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
export class PutWorkloadIdentityProviderResourcePolicyCommand extends command<PutWorkloadIdentityProviderResourcePolicyCommandInput, PutWorkloadIdentityProviderResourcePolicyCommandOutput>(
  _ep0,
  _mw0,
  "PutWorkloadIdentityProviderResourcePolicy",
  PutWorkloadIdentityProviderResourcePolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutWorkloadIdentityProviderResourcePolicyRequest;
      output: {};
    };
    sdk: {
      input: PutWorkloadIdentityProviderResourcePolicyCommandInput;
      output: PutWorkloadIdentityProviderResourcePolicyCommandOutput;
    };
  };
}
