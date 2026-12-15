// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateChangeSetRequest, CreateChangeSetResponse } from "../models/models_0";
import { CreateChangeSet$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateChangeSetCommand}.
 */
export interface CreateChangeSetCommandInput extends CreateChangeSetRequest {}
/**
 * @public
 *
 * The output of {@link CreateChangeSetCommand}.
 */
export interface CreateChangeSetCommandOutput extends CreateChangeSetResponse, __MetadataBearer {}

/**
 * <p>Proposes a change to an agent context, as ChangeSetOperation items (the same items that ListChangeSetOperations returns), each setting one of <code>put</code>, <code>update</code>, or <code>delete</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, CreateChangeSetCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, CreateChangeSetCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // CreateChangeSetRequest
 *   clientToken: "STRING_VALUE",
 *   accessControlConfig: { // AccessControlConfig
 *     accessControlList: [ // AccessControlList
 *       { // AccessControlEntry
 *         access: "ALLOW" || "DENY", // required
 *         principalId: "STRING_VALUE", // required
 *         principalType: "USER" || "GROUP",
 *       },
 *     ],
 *   },
 *   agentContextId: "STRING_VALUE", // required
 *   operations: [ // ChangeSetOperationList // required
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
 * const command = new CreateChangeSetCommand(input);
 * const response = await client.send(command);
 * // { // CreateChangeSetResponse
 * //   status: "DRAFT" || "PENDING" || "AUTHORIZED" || "SUPPRESSED" || "PUBLISHED" || "FAILED", // required
 * //   accessControl: "ACL_RESTRICTED" || "NO_ACL",
 * //   id: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param CreateChangeSetCommandInput - {@link CreateChangeSetCommandInput}
 * @returns {@link CreateChangeSetCommandOutput}
 * @see {@link CreateChangeSetCommandInput} for command's `input` shape.
 * @see {@link CreateChangeSetCommandOutput} for command's `response` shape.
 * @see {@link ContextClientResolvedConfig | config} for ContextClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource. Check the resource's current state before you retry the request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified resource was not found. Check that the ID is correct and that the resource exists in your account and Region.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request would exceed a service quota. Check the quota that <code>quotaCode</code> names, reduce your usage, and then retry the request.</p>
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
 * @example Create or replace the retrieval instructions
 * ```javascript
 * // The following example creates or replaces the retrieval instructions of an agent context with one update operation on the fixed instructions node. No curation policy holds direct changes, so AWS Context applies the change set right away.
 * const input = {
 *   agentContextId: "ac-4f2a9c1e7b3d4a6f8e0c2b5d7a9f1e3c",
 *   clientToken: "3d5f7a9c-1e2b-4d6f-8a0c-4e6b8d0f2a5c",
 *   operations: [
 *     {
 *       update: {
 *         entity: {
 *           nodeId: "https://ontology.context.aws.dev/retrievalInstruction:default"
 *         },
 *         properties: {
 *           nodeType: {
 *             stringValue: "AWS::CONTEXT::RETRIEVAL_INSTRUCTION"
 *           },
 *           retrievalInstructionId: {
 *             stringValue: "default"
 *           },
 *           retrievalInstructionText: {
 *             stringValue: "# Rules for every query
 * - If two sources disagree, use the most recent one."
 *           }
 *         }
 *       }
 *     }
 *   ]
 * };
 * const command = new CreateChangeSetCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   accessControl: "NO_ACL",
 *   id: "cs-5a7c9e1b3d5f7a9c0e2b4d6f8a0c2e4b",
 *   status: "PUBLISHED"
 * }
 * *\/
 * ```
 *
 * @example Create a relationship in a change set that only one group can read
 * ```javascript
 * // The following example adds a relationship between two existing concepts. Because the request specifies accessControlConfig, only members of the group can read the change set's operations, and the change set is ACL_RESTRICTED. The relationship itself is visible to anyone who can read both concepts. AWS Context applies the change set right away because no curation policy holds it.
 * const input = {
 *   accessControlConfig: {
 *     accessControlList: [
 *       {
 *         access: "ALLOW",
 *         principalId: "94a8f4e8-60d1-70a4-b2c3-1f5e9d7c3a20",
 *         principalType: "GROUP"
 *       }
 *     ]
 *   },
 *   agentContextId: "ac-4f2a9c1e7b3d4a6f8e0c2b5d7a9f1e3c",
 *   clientToken: "6f8b0d2a-4c6e-4a8b-9d1f-5b7d9f1a3c6e",
 *   operations: [
 *     {
 *       put: {
 *         entity: {
 *           edgeId: {
 *             from: "concept:forecast-margin",
 *             to: "concept:gross-margin"
 *           }
 *         },
 *         properties: {
 *           edgeType: {
 *             stringValue: "AWS::CONTEXT::RELATED_TO"
 *           }
 *         }
 *       }
 *     }
 *   ]
 * };
 * const command = new CreateChangeSetCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   accessControl: "ACL_RESTRICTED",
 *   id: "cs-7b9d1f3a5c6e4a8b0d2f4a6c8e0b1d3f",
 *   status: "PUBLISHED"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateChangeSetCommand extends command<CreateChangeSetCommandInput, CreateChangeSetCommandOutput>(
  _ep0,
  _mw0,
  "CreateChangeSet",
  CreateChangeSet$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateChangeSetRequest;
      output: CreateChangeSetResponse;
    };
    sdk: {
      input: CreateChangeSetCommandInput;
      output: CreateChangeSetCommandOutput;
    };
  };
}
