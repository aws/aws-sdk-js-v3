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
 * Records a curator's decision, `APPROVED` or `REJECTED`, on the publisher association of a registry record. Repeating the decision that
 * the association already has changes nothing. The same `approvalStatus` with a different `approvalStatusReason` updates the reason. If
 * you have no access to a publisher association for the registry record, the request fails with `AccessDeniedException`. The request
 * fails with `ConflictException` if the association isn't in a status that accepts the decision, such as `SUSPENDED`, or if it changed
 * while the request was being applied. Get the association again before you decide whether to resubmit.
 *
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
 *
 * The caller is not authorized to perform the requested action.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request conflicts with the current state of the resource.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * The request failed due to an unexpected internal error; the caller may retry.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied due to request throttling; the caller may retry after a delay.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request failed validation of one or more input fields.
 *
 * @throws {@link AgentRegistryControlServiceException}
 *
 * Base exception class for all service exceptions from AgentRegistryControl service.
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
