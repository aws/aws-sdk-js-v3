// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  UpdatePublisherAssociationApprovalStatusRequest,
  UpdatePublisherAssociationApprovalStatusResponse,
} from "../models/models_0";
import { UpdatePublisherAssociationApprovalStatus$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdatePublisherAssociationApprovalStatusCommand}.
 */
export interface UpdatePublisherAssociationApprovalStatusCommandInput extends UpdatePublisherAssociationApprovalStatusRequest {}
/**
 * @public
 *
 * The output of {@link UpdatePublisherAssociationApprovalStatusCommand}.
 */
export interface UpdatePublisherAssociationApprovalStatusCommandOutput extends UpdatePublisherAssociationApprovalStatusResponse, __MetadataBearer {}

/**
 * <p>Records a curator's decision, <code>APPROVED</code> or <code>REJECTED</code>, on the publisher association of a registry record. Repeating the decision that the association already has changes nothing. The same <code>approvalStatus</code> with a different <code>approvalStatusReason</code> updates the reason. If you have no access to a publisher association for the registry record, the request fails with <code>AccessDeniedException</code>. The request fails with <code>ConflictException</code> if the association isn't in a status that accepts the decision, such as <code>SUSPENDED</code>, or if it changed while the request was being applied. Get the association again before you decide whether to resubmit.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AgentRegistryControlClient, UpdatePublisherAssociationApprovalStatusCommand } from "@aws-sdk/client-agent-registry-control"; // ES Modules import
 * // const { AgentRegistryControlClient, UpdatePublisherAssociationApprovalStatusCommand } = require("@aws-sdk/client-agent-registry-control"); // CommonJS import
 * // import type { AgentRegistryControlClientConfig } from "@aws-sdk/client-agent-registry-control";
 * const config = {}; // type is AgentRegistryControlClientConfig
 * const client = new AgentRegistryControlClient(config);
 * const input = { // UpdatePublisherAssociationApprovalStatusRequest
 *   recordArn: "STRING_VALUE", // required
 *   approvalStatus: "APPROVED" || "REJECTED", // required
 *   approvalStatusReason: "STRING_VALUE", // required
 * };
 * const command = new UpdatePublisherAssociationApprovalStatusCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param UpdatePublisherAssociationApprovalStatusCommandInput - {@link UpdatePublisherAssociationApprovalStatusCommandInput}
 * @returns {@link UpdatePublisherAssociationApprovalStatusCommandOutput}
 * @see {@link UpdatePublisherAssociationApprovalStatusCommandInput} for command's `input` shape.
 * @see {@link UpdatePublisherAssociationApprovalStatusCommandOutput} for command's `response` shape.
 * @see {@link AgentRegistryControlClientResolvedConfig | config} for AgentRegistryControlClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The caller is not authorized to perform the requested action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed due to an unexpected internal error; the caller may retry.</p>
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
export class UpdatePublisherAssociationApprovalStatusCommand extends command<UpdatePublisherAssociationApprovalStatusCommandInput, UpdatePublisherAssociationApprovalStatusCommandOutput>(
  _ep0,
  _mw0,
  "UpdatePublisherAssociationApprovalStatus",
  UpdatePublisherAssociationApprovalStatus$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdatePublisherAssociationApprovalStatusRequest;
      output: {};
    };
    sdk: {
      input: UpdatePublisherAssociationApprovalStatusCommandInput;
      output: UpdatePublisherAssociationApprovalStatusCommandOutput;
    };
  };
}
