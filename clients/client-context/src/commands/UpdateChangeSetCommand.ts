// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateChangeSetRequest, UpdateChangeSetResponse } from "../models/models_0";
import { UpdateChangeSet$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateChangeSetCommand}.
 */
export interface UpdateChangeSetCommandInput extends UpdateChangeSetRequest {}
/**
 * @public
 *
 * The output of {@link UpdateChangeSetCommand}.
 */
export interface UpdateChangeSetCommandOutput extends UpdateChangeSetResponse, __MetadataBearer {}

/**
 * <p>Drops operations from a change set that is held for curator review. Returns the updated change set.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, UpdateChangeSetCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, UpdateChangeSetCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // UpdateChangeSetRequest
 *   changeSetId: "STRING_VALUE", // required
 *   agentContextId: "STRING_VALUE", // required
 *   changeSetVersion: Number("int"), // required
 *   clientToken: "STRING_VALUE",
 *   operationsToRemove: [ // ChangeSetOperationList // required
 *     { // ChangeSetOperation Union: only one key present
 *       put: { // PutOperation
 *         entity: { // Entity Union: only one key present
 *           nodeId: "STRING_VALUE",
 *           edgeId: { // EdgeIdentifier
 *             from: "STRING_VALUE", // required
 *             to: "STRING_VALUE", // required
 *           },
 *         },
 *         properties: { // Metadata // required
 *           "<keys>": { // AnyValue Union: only one key present
 *             stringValue: "STRING_VALUE",
 *             intValue: Number("int"),
 *             longValue: Number("long"),
 *             boolValue: true || false,
 *             floatValue: Number("float"),
 *             doubleValue: Number("double"),
 *             stringListValue: [ // StringListPropertyValue
 *               "STRING_VALUE",
 *             ],
 *             intListValue: [ // IntListPropertyValue
 *               Number("int"),
 *             ],
 *             longListValue: [ // LongListPropertyValue
 *               Number("long"),
 *             ],
 *             floatListValue: [ // FloatListPropertyValue
 *               Number("float"),
 *             ],
 *             doubleListValue: [ // DoubleListPropertyValue
 *               Number("double"),
 *             ],
 *             boolListValue: [ // BoolListPropertyValue
 *               true || false,
 *             ],
 *           },
 *         },
 *       },
 *       update: { // UpdateOperation
 *         entity: {//  Union: only one key present
 *           nodeId: "STRING_VALUE",
 *           edgeId: {
 *             from: "STRING_VALUE", // required
 *             to: "STRING_VALUE", // required
 *           },
 *         },
 *         properties: { // required
 *           "<keys>": {//  Union: only one key present
 *             stringValue: "STRING_VALUE",
 *             intValue: Number("int"),
 *             longValue: Number("long"),
 *             boolValue: true || false,
 *             floatValue: Number("float"),
 *             doubleValue: Number("double"),
 *             stringListValue: [
 *               "STRING_VALUE",
 *             ],
 *             intListValue: [
 *               Number("int"),
 *             ],
 *             longListValue: [
 *               Number("long"),
 *             ],
 *             floatListValue: [
 *               Number("float"),
 *             ],
 *             doubleListValue: [
 *               Number("double"),
 *             ],
 *             boolListValue: [
 *               true || false,
 *             ],
 *           },
 *         },
 *       },
 *       delete: { // DeleteOperation
 *         entity: {//  Union: only one key present
 *           nodeId: "STRING_VALUE",
 *           edgeId: {
 *             from: "STRING_VALUE", // required
 *             to: "STRING_VALUE", // required
 *           },
 *         },
 *         properties: {
 *           "<keys>": {//  Union: only one key present
 *             stringValue: "STRING_VALUE",
 *             intValue: Number("int"),
 *             longValue: Number("long"),
 *             boolValue: true || false,
 *             floatValue: Number("float"),
 *             doubleValue: Number("double"),
 *             stringListValue: [
 *               "STRING_VALUE",
 *             ],
 *             intListValue: [
 *               Number("int"),
 *             ],
 *             longListValue: [
 *               Number("long"),
 *             ],
 *             floatListValue: [
 *               Number("float"),
 *             ],
 *             doubleListValue: [
 *               Number("double"),
 *             ],
 *             boolListValue: [
 *               true || false,
 *             ],
 *           },
 *         },
 *       },
 *     },
 *   ],
 * };
 * const command = new UpdateChangeSetCommand(input);
 * const response = await client.send(command);
 * // { // UpdateChangeSetResponse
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
 * // };
 *
 * ```
 *
 * @param UpdateChangeSetCommandInput - {@link UpdateChangeSetCommandInput}
 * @returns {@link UpdateChangeSetCommandOutput}
 * @see {@link UpdateChangeSetCommandInput} for command's `input` shape.
 * @see {@link UpdateChangeSetCommandOutput} for command's `response` shape.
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
 * @example Drop a link from a change set
 * ```javascript
 * // The following example drops one column link from a grounding change set that is held for review, copying the operation unchanged from ListChangeSetOperations, and returns the change set's new version.
 * const input = {
 *   agentContextId: "ac-4f2a9c1e7b3d4a6f8e0c2b5d7a9f1e3c",
 *   changeSetId: "cs-6d8f0b2c4e1a4c7d9f3b5e7a9c1d3f5b",
 *   changeSetVersion: 1,
 *   clientToken: "2c4e6a8b-0d1f-4c3e-a5b7-9d1f3b5d7f0a",
 *   operationsToRemove: [
 *     {
 *       put: {
 *         entity: {
 *           edgeId: {
 *             from: "glueColumn:glueTable%3Aarn%253Aaws%253Aglue%253Aus-east-1%253A111122223333%253Atable%252Fsales_db%252Forders:region_code",
 *             to: "iri:https://example.com/ontology/sales%23salesRegion"
 *           }
 *         },
 *         properties: {
 *           edgeType: {
 *             stringValue: "MAPPED_TO"
 *           }
 *         }
 *       }
 *     }
 *   ]
 * };
 * const command = new UpdateChangeSetCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   accessControl: "NO_ACL",
 *   agentContextId: "ac-4f2a9c1e7b3d4a6f8e0c2b5d7a9f1e3c",
 *   changeSetVersion: 2,
 *   createdAt: "2026-11-18T14:05:12Z",
 *   generatedBy: "ONTOLOGY_GROUNDING",
 *   id: "cs-6d8f0b2c4e1a4c7d9f3b5e7a9c1d3f5b",
 *   status: "PENDING",
 *   updatedAt: "2026-11-19T08:58:20Z"
 * }
 * *\/
 * ```
 *
 * @example Update a change set with a stale version, which fails with ConflictException
 * ```javascript
 * // The following example fails with a ConflictException because the change set was edited after the caller read version 1 with GetChangeSet.
 * const input = {
 *   agentContextId: "ac-4f2a9c1e7b3d4a6f8e0c2b5d7a9f1e3c",
 *   changeSetId: "cs-6d8f0b2c4e1a4c7d9f3b5e7a9c1d3f5b",
 *   changeSetVersion: 1,
 *   operationsToRemove: [
 *     {
 *       put: {
 *         entity: {
 *           edgeId: {
 *             from: "glueColumn:glueTable%3Aarn%253Aaws%253Aglue%253Aus-east-1%253A111122223333%253Atable%252Fsales_db%252Forders:order_total",
 *             to: "iri:https://example.com/ontology/sales%23orderTotal"
 *           }
 *         },
 *         properties: {
 *           edgeType: {
 *             stringValue: "MAPPED_TO"
 *           }
 *         }
 *       }
 *     }
 *   ]
 * };
 * const command = new UpdateChangeSetCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class UpdateChangeSetCommand extends command<UpdateChangeSetCommandInput, UpdateChangeSetCommandOutput>(
  _ep0,
  _mw0,
  "UpdateChangeSet",
  UpdateChangeSet$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateChangeSetRequest;
      output: UpdateChangeSetResponse;
    };
    sdk: {
      input: UpdateChangeSetCommandInput;
      output: UpdateChangeSetCommandOutput;
    };
  };
}
