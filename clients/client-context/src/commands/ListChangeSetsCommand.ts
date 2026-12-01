// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListChangeSetsRequest, ListChangeSetsResponse } from "../models/models_0";
import { ListChangeSets$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListChangeSetsCommand}.
 */
export interface ListChangeSetsCommandInput extends ListChangeSetsRequest {}
/**
 * @public
 *
 * The output of {@link ListChangeSetsCommand}.
 */
export interface ListChangeSetsCommandOutput extends ListChangeSetsResponse, __MetadataBearer {}

/**
 * <p>Lists an agent context's change sets that have the specified <code>status</code>, newest first. Each item is a summary of the change set, without its operations. To see what a change set wrote, call ListChangeSetOperations with its <code>id</code> as <code>changeSetId</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, ListChangeSetsCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, ListChangeSetsCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // ListChangeSetsRequest
 *   agentContextId: "STRING_VALUE", // required
 *   status: "DRAFT" || "PENDING" || "AUTHORIZED" || "SUPPRESSED" || "PUBLISHED" || "FAILED", // required
 *   accessControl: "ACL_RESTRICTED" || "NO_ACL",
 *   generatedBy: "DATA_SOURCE_EXTRACTION" || "DATA_SOURCE_INGESTION" || "ENTITY_RESOLUTION" || "ONTOLOGY_GROUNDING" || "TRACE_ANALYSIS" || "IMPORT_DATA_DICTIONARY_TASK" || "IMPORT_VERIFIED_QUERIES_TASK" || "IMPORT_ONTOLOGY_TASK" || "DIRECT_MODIFICATION",
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListChangeSetsCommand(input);
 * const response = await client.send(command);
 * // { // ListChangeSetsResponse
 * //   items: [ // ChangeSetSummaryList // required
 * //     { // ChangeSetSummary
 * //       agentContextId: "STRING_VALUE", // required
 * //       status: "DRAFT" || "PENDING" || "AUTHORIZED" || "SUPPRESSED" || "PUBLISHED" || "FAILED", // required
 * //       createdAt: new Date("TIMESTAMP"), // required
 * //       updatedAt: new Date("TIMESTAMP"), // required
 * //       accessControl: "ACL_RESTRICTED" || "NO_ACL",
 * //       generatedBy: "DATA_SOURCE_EXTRACTION" || "DATA_SOURCE_INGESTION" || "ENTITY_RESOLUTION" || "ONTOLOGY_GROUNDING" || "TRACE_ANALYSIS" || "IMPORT_DATA_DICTIONARY_TASK" || "IMPORT_VERIFIED_QUERIES_TASK" || "IMPORT_ONTOLOGY_TASK" || "DIRECT_MODIFICATION",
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
 * @param ListChangeSetsCommandInput - {@link ListChangeSetsCommandInput}
 * @returns {@link ListChangeSetsCommandOutput}
 * @see {@link ListChangeSetsCommandInput} for command's `input` shape.
 * @see {@link ListChangeSetsCommandOutput} for command's `response` shape.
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
 * @example List published change sets
 * ```javascript
 * // The following example lists an agent context's published change sets, newest first, two per page.
 * const input = {
 *   agentContextId: "ac-4f2a9c1e7b3d4a6f8e0c2b5d7a9f1e3c",
 *   maxResults: 2,
 *   status: "PUBLISHED"
 * };
 * const command = new ListChangeSetsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       accessControl: "NO_ACL",
 *       agentContextId: "ac-4f2a9c1e7b3d4a6f8e0c2b5d7a9f1e3c",
 *       createdAt: "2026-11-20T16:02:55Z",
 *       generatedBy: "DATA_SOURCE_INGESTION",
 *       id: "cs-9c1e3a5b7d0f4b2d6e8a0c2f4b6d8e1a",
 *       status: "PUBLISHED",
 *       updatedAt: "2026-11-20T16:02:56Z"
 *     },
 *     {
 *       accessControl: "ACL_RESTRICTED",
 *       agentContextId: "ac-4f2a9c1e7b3d4a6f8e0c2b5d7a9f1e3c",
 *       createdAt: "2026-11-16T03:00:04Z",
 *       generatedBy: "DIRECT_MODIFICATION",
 *       id: "cs-7b9d1f3a5c6e4a8b0d2f4a6c8e0b1d3f",
 *       status: "PUBLISHED",
 *       updatedAt: "2026-11-16T03:00:06Z"
 *     }
 *   ],
 *   nextToken: "AgV4EXAMPLEnextTokenListChangeSets0001"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListChangeSetsCommand extends command<ListChangeSetsCommandInput, ListChangeSetsCommandOutput>(
  _ep0,
  _mw0,
  "ListChangeSets",
  ListChangeSets$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListChangeSetsRequest;
      output: ListChangeSetsResponse;
    };
    sdk: {
      input: ListChangeSetsCommandInput;
      output: ListChangeSetsCommandOutput;
    };
  };
}
