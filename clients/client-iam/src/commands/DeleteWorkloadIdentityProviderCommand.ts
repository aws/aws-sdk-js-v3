// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteWorkloadIdentityProviderRequest, DeleteWorkloadIdentityProviderResponse } from "../models/models_0";
import { DeleteWorkloadIdentityProvider$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteWorkloadIdentityProviderCommand}.
 */
export interface DeleteWorkloadIdentityProviderCommandInput extends DeleteWorkloadIdentityProviderRequest {}
/**
 * @public
 *
 * The output of {@link DeleteWorkloadIdentityProviderCommand}.
 */
export interface DeleteWorkloadIdentityProviderCommandOutput extends DeleteWorkloadIdentityProviderResponse, __MetadataBearer {}

/**
 * <p>Deletes a workload identity provider.</p>
 *          <p>The provider must be empty first. A workload identity template that still references
 *             it causes <code>DeleteConflictException</code>. Delete every X.509 outbound signer on
 *             the provider before you delete the provider itself. A provider that does not exist
 *             returns <code>NoSuchEntityException</code> rather than success, so a mis-addressed ARN
 *             cannot read as a completed delete.</p>
 *          <p>The response carries a <code>DeletionTaskId</code>, a unique token that expires 24
 *             hours after the call. Pass it to <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetWorkloadIdentityProviderDeletionStatus.html">GetWorkloadIdentityProviderDeletionStatus</a> to read the status of the
 *             deletion.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, DeleteWorkloadIdentityProviderCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, DeleteWorkloadIdentityProviderCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // DeleteWorkloadIdentityProviderRequest
 *   WorkloadIdentityProviderArn: "STRING_VALUE", // required
 * };
 * const command = new DeleteWorkloadIdentityProviderCommand(input);
 * const response = await client.send(command);
 * // { // DeleteWorkloadIdentityProviderResponse
 * //   DeletionTaskId: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DeleteWorkloadIdentityProviderCommandInput - {@link DeleteWorkloadIdentityProviderCommandInput}
 * @returns {@link DeleteWorkloadIdentityProviderCommandOutput}
 * @see {@link DeleteWorkloadIdentityProviderCommandInput} for command's `input` shape.
 * @see {@link DeleteWorkloadIdentityProviderCommandOutput} for command's `response` shape.
 * @see {@link IAMClientResolvedConfig | config} for IAMClient's `config` shape.
 *
 * @throws {@link ConcurrentModificationException} (client fault)
 *  <p>The request was rejected because multiple requests to change this object were submitted
 *       simultaneously. Wait a few minutes and submit your request again.</p>
 *
 * @throws {@link DeleteConflictException} (client fault)
 *  <p>The request was rejected because it attempted to delete a resource that has attached
 *       subordinate entities. The error message describes these entities.</p>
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
export class DeleteWorkloadIdentityProviderCommand extends command<DeleteWorkloadIdentityProviderCommandInput, DeleteWorkloadIdentityProviderCommandOutput>(
  _ep0,
  _mw0,
  "DeleteWorkloadIdentityProvider",
  DeleteWorkloadIdentityProvider$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteWorkloadIdentityProviderRequest;
      output: DeleteWorkloadIdentityProviderResponse;
    };
    sdk: {
      input: DeleteWorkloadIdentityProviderCommandInput;
      output: DeleteWorkloadIdentityProviderCommandOutput;
    };
  };
}
