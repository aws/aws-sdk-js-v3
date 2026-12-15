// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { AssociatePublisherRequest, AssociatePublisherResponse } from "../models/models_0";
import { AssociatePublisher$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AssociatePublisherCommand}.
 */
export interface AssociatePublisherCommandInput extends AssociatePublisherRequest {}
/**
 * @public
 *
 * The output of {@link AssociatePublisherCommand}.
 */
export interface AssociatePublisherCommandOutput extends AssociatePublisherResponse, __MetadataBearer {}

/**
 * <p>Associates a registry record in Amazon Web Services Agent Registry with a publisher and assigns the record a public identifier under the publisher's verified domain. The registry record must be <code>APPROVED</code>, and the publisher must be <code>ACTIVE</code>. A registry record supports only one publisher association. The new association starts in <code>PENDING_APPROVAL</code>. A curator approves or rejects it by calling <code>UpdatePublisherAssociationApprovalStatus</code>.</p> <p>The request fails with <code>ConflictException</code> in these cases:</p> <ul> <li> <p>The publisher isn't <code>ACTIVE</code>. Call <code>GetPublisher</code> to check its status.</p> </li> <li> <p>The registry record already has an association. To change it, call <code>DisassociatePublisher</code> first.</p> </li> <li> <p>Another registry record already uses the same public identifier. Specify a different <code>subdomain</code> or different <code>categories</code>.</p> </li> </ul> <p>To retry safely, repeat the request with the same <code>clientToken</code>. A retry returns the original association instead of failing.</p> <p>If the publisher has reached its association quota, the request fails with <code>ServiceQuotaExceededException</code>. You can remove an unused association or request a quota increase.</p> <p>If your account doesn't own the registry record, the request fails with <code>AccessDeniedException</code>. Call the operation from the account that owns the registry record.</p> <p>If a service that the request depends on is temporarily unavailable, the request fails with <code>DependencyException</code>. Retry the request.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AgentRegistryControlClient, AssociatePublisherCommand } from "@aws-sdk/client-agent-registry-control"; // ES Modules import
 * // const { AgentRegistryControlClient, AssociatePublisherCommand } = require("@aws-sdk/client-agent-registry-control"); // CommonJS import
 * // import type { AgentRegistryControlClientConfig } from "@aws-sdk/client-agent-registry-control";
 * const config = {}; // type is AgentRegistryControlClientConfig
 * const client = new AgentRegistryControlClient(config);
 * const input = { // AssociatePublisherRequest
 *   recordArn: "STRING_VALUE", // required
 *   publisherArn: "STRING_VALUE", // required
 *   subdomain: "STRING_VALUE",
 *   categories: [ // CategoryList
 *     "STRING_VALUE",
 *   ],
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new AssociatePublisherCommand(input);
 * const response = await client.send(command);
 * // { // AssociatePublisherResponse
 * //   recordArn: "STRING_VALUE", // required
 * //   publicIdentifier: "STRING_VALUE", // required
 * //   publisher: "STRING_VALUE", // required
 * //   status: "PENDING_APPROVAL" || "APPROVED" || "REJECTED" || "SUSPENDED", // required
 * //   statusReason: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param AssociatePublisherCommandInput - {@link AssociatePublisherCommandInput}
 * @returns {@link AssociatePublisherCommandOutput}
 * @see {@link AssociatePublisherCommandInput} for command's `input` shape.
 * @see {@link AssociatePublisherCommandOutput} for command's `response` shape.
 * @see {@link AgentRegistryControlClientResolvedConfig | config} for AgentRegistryControlClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The caller is not authorized to perform the requested action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource.</p>
 *
 * @throws {@link DependencyException} (server fault)
 *  <p>A service that the request depends on returned an error or was unavailable. Retry the request.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed due to an unexpected internal error; the caller may retry.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request would exceed a service quota.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied due to request throttling; the caller may retry after a delay.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request failed validation of one or more input fields.</p>
 *
 * @throws {@link AgentRegistryControlServiceException}
 * <p>Base exception class for all service exceptions from AgentRegistryControl service.</p>
 *
 *
 * @public
 */
export class AssociatePublisherCommand extends command<AssociatePublisherCommandInput, AssociatePublisherCommandOutput>(
  _ep0,
  _mw0,
  "AssociatePublisher",
  AssociatePublisher$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AssociatePublisherRequest;
      output: AssociatePublisherResponse;
    };
    sdk: {
      input: AssociatePublisherCommandInput;
      output: AssociatePublisherCommandOutput;
    };
  };
}
