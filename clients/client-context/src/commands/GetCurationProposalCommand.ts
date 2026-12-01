// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetCurationProposalRequest, GetCurationProposalResponse } from "../models/models_0";
import { GetCurationProposal$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetCurationProposalCommand}.
 */
export interface GetCurationProposalCommandInput extends GetCurationProposalRequest {}
/**
 * @public
 *
 * The output of {@link GetCurationProposalCommand}.
 */
export interface GetCurationProposalCommandOutput extends GetCurationProposalResponse, __MetadataBearer {}

/**
 * <p>Returns a curation proposal and a summary of the change that it holds for review. ListChangeSetOperations returns the change's individual operations.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, GetCurationProposalCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, GetCurationProposalCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // GetCurationProposalRequest
 *   agentContextId: "STRING_VALUE", // required
 *   curationProposalId: "STRING_VALUE", // required
 * };
 * const command = new GetCurationProposalCommand(input);
 * const response = await client.send(command);
 * // { // GetCurationProposalResponse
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
 * @param GetCurationProposalCommandInput - {@link GetCurationProposalCommandInput}
 * @returns {@link GetCurationProposalCommandOutput}
 * @see {@link GetCurationProposalCommandInput} for command's `input` shape.
 * @see {@link GetCurationProposalCommandOutput} for command's `response` shape.
 * @see {@link ContextClientResolvedConfig | config} for ContextClient's `config` shape.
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
 * @example Get a curation proposal
 * ```javascript
 * // The following example returns a curation proposal that a curation policy held for review, including the revisionId to pass when you accept or reject it.
 * const input = {
 *   agentContextId: "ac-4f2a9c1e7b3d4a6f8e0c2b5d7a9f1e3c",
 *   curationProposalId: "cp-dc0af01d4ca5847e27d63a3e30a0c9c6"
 * };
 * const command = new GetCurationProposalCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   accessControl: "NO_ACL",
 *   agentContextId: "ac-4f2a9c1e7b3d4a6f8e0c2b5d7a9f1e3c",
 *   changeSetId: "cs-8e1f3a5c7b9d4e2f6a0c1b3d5e7f9a2b",
 *   createdAt: "2026-11-18T14:05:13Z",
 *   expiresAt: "2026-11-25T14:05:13Z",
 *   generatedBy: "DATA_SOURCE_INGESTION",
 *   id: "cp-dc0af01d4ca5847e27d63a3e30a0c9c6",
 *   revisionId: "7f3c2a1e-9b4d-4e6f-8a0c-2d5e7b9f1a3c",
 *   status: "PENDING_REVIEW",
 *   title: "Update 'orders' and 2 more entities, and 3 relationships",
 *   triggeringPolicies: [
 *     {
 *       policyId: "pol-6b8d0f2a4c1e4b7d9a3c5e7f1b3d5a8c"
 *     }
 *   ],
 *   updatedAt: "2026-11-18T14:05:13Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetCurationProposalCommand extends command<GetCurationProposalCommandInput, GetCurationProposalCommandOutput>(
  _ep0,
  _mw0,
  "GetCurationProposal",
  GetCurationProposal$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetCurationProposalRequest;
      output: GetCurationProposalResponse;
    };
    sdk: {
      input: GetCurationProposalCommandInput;
      output: GetCurationProposalCommandOutput;
    };
  };
}
