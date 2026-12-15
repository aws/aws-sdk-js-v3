// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetChangeSetRequest, GetChangeSetResponse } from "../models/models_0";
import { GetChangeSet$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetChangeSetCommand}.
 */
export interface GetChangeSetCommandInput extends GetChangeSetRequest {}
/**
 * @public
 *
 * The output of {@link GetChangeSetCommand}.
 */
export interface GetChangeSetCommandOutput extends GetChangeSetResponse, __MetadataBearer {}

/**
 * <p>Returns one change set's metadata: its <code>status</code> and the other fields of the change set, without its operations. To see what the change set wrote, list its operations with ListChangeSetOperations. For <code>changeSetId</code>, pass a change set's <code>id</code> from ListChangeSets.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, GetChangeSetCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, GetChangeSetCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // GetChangeSetRequest
 *   changeSetId: "STRING_VALUE", // required
 *   agentContextId: "STRING_VALUE", // required
 * };
 * const command = new GetChangeSetCommand(input);
 * const response = await client.send(command);
 * // { // GetChangeSetResponse
 * //   agentContextId: "STRING_VALUE", // required
 * //   status: "DRAFT" || "PENDING" || "AUTHORIZED" || "SUPPRESSED" || "PUBLISHED" || "FAILED", // required
 * //   createdAt: new Date("TIMESTAMP"), // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * //   accessControl: "ACL_RESTRICTED" || "NO_ACL",
 * //   generatedBy: "DATA_SOURCE_EXTRACTION" || "DATA_SOURCE_INGESTION" || "ENTITY_RESOLUTION" || "ONTOLOGY_GROUNDING" || "TRACE_ANALYSIS" || "IMPORT_DATA_DICTIONARY_TASK" || "IMPORT_VERIFIED_QUERIES_TASK" || "IMPORT_ONTOLOGY_TASK" || "DIRECT_MODIFICATION",
 * //   statusReason: { // StatusReason
 * //     code: "REQUEST_EXPIRED" || "CONNECTION_REMOVED", // required
 * //     message: "STRING_VALUE", // required
 * //   },
 * //   id: "STRING_VALUE", // required
 * //   changeSetVersion: Number("int"), // required
 * //   connectionArn: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param GetChangeSetCommandInput - {@link GetChangeSetCommandInput}
 * @returns {@link GetChangeSetCommandOutput}
 * @see {@link GetChangeSetCommandInput} for command's `input` shape.
 * @see {@link GetChangeSetCommandOutput} for command's `response` shape.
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
 * @example Get a change set
 * ```javascript
 * // The following example returns the metadata of a change set that ontology grounding produced and that a curation policy holds for review, including the changeSetVersion to pass to UpdateChangeSet.
 * const input = {
 *   agentContextId: "ac-4f2a9c1e7b3d4a6f8e0c2b5d7a9f1e3c",
 *   changeSetId: "cs-6d8f0b2c4e1a4c7d9f3b5e7a9c1d3f5b"
 * };
 * const command = new GetChangeSetCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   accessControl: "NO_ACL",
 *   agentContextId: "ac-4f2a9c1e7b3d4a6f8e0c2b5d7a9f1e3c",
 *   changeSetVersion: 1,
 *   createdAt: "2026-11-18T14:05:12Z",
 *   generatedBy: "ONTOLOGY_GROUNDING",
 *   id: "cs-6d8f0b2c4e1a4c7d9f3b5e7a9c1d3f5b",
 *   status: "PENDING",
 *   updatedAt: "2026-11-18T14:05:12Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetChangeSetCommand extends command<GetChangeSetCommandInput, GetChangeSetCommandOutput>(
  _ep0,
  _mw0,
  "GetChangeSet",
  GetChangeSet$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetChangeSetRequest;
      output: GetChangeSetResponse;
    };
    sdk: {
      input: GetChangeSetCommandInput;
      output: GetChangeSetCommandOutput;
    };
  };
}
