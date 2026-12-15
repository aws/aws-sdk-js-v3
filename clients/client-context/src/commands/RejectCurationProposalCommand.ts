// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { RejectCurationProposalRequest, RejectCurationProposalResponse } from "../models/models_0";
import { RejectCurationProposal$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link RejectCurationProposalCommand}.
 */
export interface RejectCurationProposalCommandInput extends RejectCurationProposalRequest {}
/**
 * @public
 *
 * The output of {@link RejectCurationProposalCommand}.
 */
export interface RejectCurationProposalCommandOutput extends RejectCurationProposalResponse, __MetadataBearer {}

/**
 * <p>Rejects a curation proposal. Its change is not applied to the agent context.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, RejectCurationProposalCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, RejectCurationProposalCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // RejectCurationProposalRequest
 *   curationProposalId: "STRING_VALUE", // required
 *   agentContextId: "STRING_VALUE", // required
 *   revisionId: "STRING_VALUE", // required
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new RejectCurationProposalCommand(input);
 * const response = await client.send(command);
 * // { // RejectCurationProposalResponse
 * //   changeSetId: "STRING_VALUE", // required
 * //   title: "STRING_VALUE",
 * //   generatedBy: "DATA_SOURCE_EXTRACTION" || "DATA_SOURCE_INGESTION" || "ENTITY_RESOLUTION" || "ONTOLOGY_GROUNDING" || "TRACE_ANALYSIS" || "IMPORT_DATA_DICTIONARY_TASK" || "IMPORT_VERIFIED_QUERIES_TASK" || "IMPORT_ONTOLOGY_TASK" || "DIRECT_MODIFICATION",
 * //   revisionId: "STRING_VALUE", // required
 * //   status: "PENDING_REVIEW" || "APPROVED" || "REJECTED" || "SUPERSEDED" || "FAILED" || "PUBLISHING" || "ARCHIVED", // required
 * //   statusReasonCode: "REQUEST_EXPIRED" || "CONNECTION_REMOVED",
 * //   accessControl: "ACL_RESTRICTED" || "NO_ACL",
 * //   agentContextId: "STRING_VALUE", // required
 * //   expiresAt: new Date("TIMESTAMP"),
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * //   statusReason: { // StatusReason
 * //     code: "REQUEST_EXPIRED" || "CONNECTION_REMOVED", // required
 * //     message: "STRING_VALUE", // required
 * //   },
 * //   id: "STRING_VALUE", // required
 * //   triggeringPolicies: [ // TriggeringPolicyList
 * //     { // TriggeringPolicy
 * //       policyId: "STRING_VALUE", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param RejectCurationProposalCommandInput - {@link RejectCurationProposalCommandInput}
 * @returns {@link RejectCurationProposalCommandOutput}
 * @see {@link RejectCurationProposalCommandInput} for command's `input` shape.
 * @see {@link RejectCurationProposalCommandOutput} for command's `response` shape.
 * @see {@link ContextClientResolvedConfig | config} for ContextClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource. Check the resource's current state before you retry the request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified resource was not found. Check that the ID is correct and that the resource exists in your account and Region.</p>
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have sufficient access to perform this operation. Verify that you have permission to perform the operation on the resource.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed because of an internal error. Retry the request.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because it exceeded a request rate quota. Wait, then retry the request.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The input fails to satisfy the constraints of the operation. Correct the input before you retry the request.</p>
 *
 * @throws {@link ContextServiceException}
 * <p>Base exception class for all service exceptions from Context service.</p>
 *
 *
 * @example Reject a curation proposal
 * ```javascript
 * // The following example rejects a curation proposal that is waiting for review, so AWS Context doesn't apply its change set to the agent context.
 * const input = {
 *   agentContextId: "ac-4f2a9c1e7b3d4a6f8e0c2b5d7a9f1e3c",
 *   clientToken: "8a1c3e5b-7d9f-4b2d-a6c8-0e2f4a6b8d1c",
 *   curationProposalId: "cp-1331654b3cbad6b265e09a4588a4e32f",
 *   revisionId: "c4e6a8b0-2d1f-4a3c-9e5b-7d9f1b3a5c7e"
 * };
 * const command = new RejectCurationProposalCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   accessControl: "NO_ACL",
 *   agentContextId: "ac-4f2a9c1e7b3d4a6f8e0c2b5d7a9f1e3c",
 *   changeSetId: "cs-2d4f6a8c0e1b3d5f7a9c1e3b5d7f9a0c",
 *   createdAt: "2026-11-17T22:41:31Z",
 *   generatedBy: "DATA_SOURCE_INGESTION",
 *   id: "cp-1331654b3cbad6b265e09a4588a4e32f",
 *   revisionId: "f2b4d6a8-0c1e-4f3a-b5d7-9e1a3c5f7b9d",
 *   status: "REJECTED",
 *   title: "Update 'customers' and 1 more entity, and 1 relationship",
 *   triggeringPolicies: [
 *     {
 *       policyId: "pol-6b8d0f2a4c1e4b7d9a3c5e7f1b3d5a8c"
 *     }
 *   ],
 *   updatedAt: "2026-11-19T09:12:07Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class RejectCurationProposalCommand extends command<RejectCurationProposalCommandInput, RejectCurationProposalCommandOutput>(
  _ep0,
  _mw0,
  "RejectCurationProposal",
  RejectCurationProposal$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: RejectCurationProposalRequest;
      output: RejectCurationProposalResponse;
    };
    sdk: {
      input: RejectCurationProposalCommandInput;
      output: RejectCurationProposalCommandOutput;
    };
  };
}
