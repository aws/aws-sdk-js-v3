// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListCurationProposalsRequest, ListCurationProposalsResponse } from "../models/models_0";
import { ListCurationProposals$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListCurationProposalsCommand}.
 */
export interface ListCurationProposalsCommandInput extends ListCurationProposalsRequest {}
/**
 * @public
 *
 * The output of {@link ListCurationProposalsCommand}.
 */
export interface ListCurationProposalsCommandOutput extends ListCurationProposalsResponse, __MetadataBearer {}

/**
 * <p>Lists an agent context's curation proposals, newest first. A curation proposal holds a change to the agent context for review.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, ListCurationProposalsCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, ListCurationProposalsCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // ListCurationProposalsRequest
 *   agentContextId: "STRING_VALUE", // required
 *   status: "PENDING_REVIEW" || "APPROVED" || "REJECTED" || "SUPERSEDED" || "FAILED" || "PUBLISHING" || "ARCHIVED", // required
 *   accessControl: "ACL_RESTRICTED" || "NO_ACL",
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListCurationProposalsCommand(input);
 * const response = await client.send(command);
 * // { // ListCurationProposalsResponse
 * //   items: [ // CurationProposalSummaryList // required
 * //     { // CurationProposalSummary
 * //       changeSetId: "STRING_VALUE", // required
 * //       title: "STRING_VALUE",
 * //       generatedBy: "DATA_SOURCE_EXTRACTION" || "DATA_SOURCE_INGESTION" || "ENTITY_RESOLUTION" || "ONTOLOGY_GROUNDING" || "TRACE_ANALYSIS" || "IMPORT_DATA_DICTIONARY_TASK" || "IMPORT_VERIFIED_QUERIES_TASK" || "IMPORT_ONTOLOGY_TASK" || "DIRECT_MODIFICATION",
 * //       revisionId: "STRING_VALUE", // required
 * //       status: "PENDING_REVIEW" || "APPROVED" || "REJECTED" || "SUPERSEDED" || "FAILED" || "PUBLISHING" || "ARCHIVED", // required
 * //       statusReasonCode: "REQUEST_EXPIRED" || "CONNECTION_REMOVED",
 * //       accessControl: "ACL_RESTRICTED" || "NO_ACL",
 * //       agentContextId: "STRING_VALUE", // required
 * //       expiresAt: new Date("TIMESTAMP"),
 * //       createdAt: new Date("TIMESTAMP"), // required
 * //       updatedAt: new Date("TIMESTAMP"), // required
 * //       statusReason: { // StatusReason
 * //         code: "REQUEST_EXPIRED" || "CONNECTION_REMOVED", // required
 * //         message: "STRING_VALUE", // required
 * //       },
 * //       id: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListCurationProposalsCommandInput - {@link ListCurationProposalsCommandInput}
 * @returns {@link ListCurationProposalsCommandOutput}
 * @see {@link ListCurationProposalsCommandInput} for command's `input` shape.
 * @see {@link ListCurationProposalsCommandOutput} for command's `response` shape.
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
 * @example List the curation proposals waiting for review
 * ```javascript
 * // The following example lists the curation proposals of an agent context that are waiting for a curator's decision, newest first.
 * const input = {
 *   agentContextId: "ac-4f2a9c1e7b3d4a6f8e0c2b5d7a9f1e3c",
 *   maxResults: 25,
 *   status: "PENDING_REVIEW"
 * };
 * const command = new ListCurationProposalsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       accessControl: "NO_ACL",
 *       agentContextId: "ac-4f2a9c1e7b3d4a6f8e0c2b5d7a9f1e3c",
 *       changeSetId: "cs-8e1f3a5c7b9d4e2f6a0c1b3d5e7f9a2b",
 *       createdAt: "2026-11-18T14:05:13Z",
 *       expiresAt: "2026-11-25T14:05:13Z",
 *       generatedBy: "DATA_SOURCE_INGESTION",
 *       id: "cp-dc0af01d4ca5847e27d63a3e30a0c9c6",
 *       revisionId: "7f3c2a1e-9b4d-4e6f-8a0c-2d5e7b9f1a3c",
 *       status: "PENDING_REVIEW",
 *       title: "Update 'orders' and 2 more entities, and 3 relationships",
 *       updatedAt: "2026-11-18T14:05:13Z"
 *     },
 *     {
 *       accessControl: "NO_ACL",
 *       agentContextId: "ac-4f2a9c1e7b3d4a6f8e0c2b5d7a9f1e3c",
 *       changeSetId: "cs-2d4f6a8c0e1b3d5f7a9c1e3b5d7f9a0c",
 *       createdAt: "2026-11-17T22:41:31Z",
 *       expiresAt: "2026-11-24T22:41:31Z",
 *       generatedBy: "DATA_SOURCE_INGESTION",
 *       id: "cp-1331654b3cbad6b265e09a4588a4e32f",
 *       revisionId: "c4e6a8b0-2d1f-4a3c-9e5b-7d9f1b3a5c7e",
 *       status: "PENDING_REVIEW",
 *       title: "Update 'customers' and 1 more entity, and 1 relationship",
 *       updatedAt: "2026-11-17T22:41:31Z"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListCurationProposalsCommand extends command<ListCurationProposalsCommandInput, ListCurationProposalsCommandOutput>(
  _ep0,
  _mw0,
  "ListCurationProposals",
  ListCurationProposals$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListCurationProposalsRequest;
      output: ListCurationProposalsResponse;
    };
    sdk: {
      input: ListCurationProposalsCommandInput;
      output: ListCurationProposalsCommandOutput;
    };
  };
}
