// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListChangeSetOperationsRequest, ListChangeSetOperationsResponse } from "../models/models_0";
import { ListChangeSetOperations$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListChangeSetOperationsCommand}.
 */
export interface ListChangeSetOperationsCommandInput extends ListChangeSetOperationsRequest {}
/**
 * @public
 *
 * The output of {@link ListChangeSetOperationsCommand}.
 */
export interface ListChangeSetOperationsCommandOutput extends ListChangeSetOperationsResponse, __MetadataBearer {}

/**
 * <p>Returns what one change set wrote: every operation it holds (the nodes and relationships it adds, updates, or deletes), one page at a time, in order. This is the only read that returns a change set's contents.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, ListChangeSetOperationsCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, ListChangeSetOperationsCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // ListChangeSetOperationsRequest
 *   changeSetId: "STRING_VALUE", // required
 *   agentContextId: "STRING_VALUE", // required
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListChangeSetOperationsCommand(input);
 * const response = await client.send(command);
 * // { // ListChangeSetOperationsResponse
 * //   items: [ // ChangeSetOperationList // required
 * //     { // ChangeSetOperation Union: only one key present
 * //       put: { // PutOperation
 * //         entity: { // Entity Union: only one key present
 * //           nodeId: "STRING_VALUE",
 * //           edgeId: { // EdgeIdentifier
 * //             from: "STRING_VALUE", // required
 * //             to: "STRING_VALUE", // required
 * //           },
 * //         },
 * //         properties: { // Metadata // required
 * //           "<keys>": { // AnyValue Union: only one key present
 * //             stringValue: "STRING_VALUE",
 * //             intValue: Number("int"),
 * //             longValue: Number("long"),
 * //             boolValue: true || false,
 * //             floatValue: Number("float"),
 * //             doubleValue: Number("double"),
 * //             stringListValue: [ // StringListPropertyValue
 * //               "STRING_VALUE",
 * //             ],
 * //             intListValue: [ // IntListPropertyValue
 * //               Number("int"),
 * //             ],
 * //             longListValue: [ // LongListPropertyValue
 * //               Number("long"),
 * //             ],
 * //             floatListValue: [ // FloatListPropertyValue
 * //               Number("float"),
 * //             ],
 * //             doubleListValue: [ // DoubleListPropertyValue
 * //               Number("double"),
 * //             ],
 * //             boolListValue: [ // BoolListPropertyValue
 * //               true || false,
 * //             ],
 * //           },
 * //         },
 * //       },
 * //       update: { // UpdateOperation
 * //         entity: {//  Union: only one key present
 * //           nodeId: "STRING_VALUE",
 * //           edgeId: {
 * //             from: "STRING_VALUE", // required
 * //             to: "STRING_VALUE", // required
 * //           },
 * //         },
 * //         properties: { // required
 * //           "<keys>": {//  Union: only one key present
 * //             stringValue: "STRING_VALUE",
 * //             intValue: Number("int"),
 * //             longValue: Number("long"),
 * //             boolValue: true || false,
 * //             floatValue: Number("float"),
 * //             doubleValue: Number("double"),
 * //             stringListValue: [
 * //               "STRING_VALUE",
 * //             ],
 * //             intListValue: [
 * //               Number("int"),
 * //             ],
 * //             longListValue: [
 * //               Number("long"),
 * //             ],
 * //             floatListValue: [
 * //               Number("float"),
 * //             ],
 * //             doubleListValue: [
 * //               Number("double"),
 * //             ],
 * //             boolListValue: [
 * //               true || false,
 * //             ],
 * //           },
 * //         },
 * //       },
 * //       delete: { // DeleteOperation
 * //         entity: {//  Union: only one key present
 * //           nodeId: "STRING_VALUE",
 * //           edgeId: {
 * //             from: "STRING_VALUE", // required
 * //             to: "STRING_VALUE", // required
 * //           },
 * //         },
 * //         properties: {
 * //           "<keys>": {//  Union: only one key present
 * //             stringValue: "STRING_VALUE",
 * //             intValue: Number("int"),
 * //             longValue: Number("long"),
 * //             boolValue: true || false,
 * //             floatValue: Number("float"),
 * //             doubleValue: Number("double"),
 * //             stringListValue: [
 * //               "STRING_VALUE",
 * //             ],
 * //             intListValue: [
 * //               Number("int"),
 * //             ],
 * //             longListValue: [
 * //               Number("long"),
 * //             ],
 * //             floatListValue: [
 * //               Number("float"),
 * //             ],
 * //             doubleListValue: [
 * //               Number("double"),
 * //             ],
 * //             boolListValue: [
 * //               true || false,
 * //             ],
 * //           },
 * //         },
 * //       },
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListChangeSetOperationsCommandInput - {@link ListChangeSetOperationsCommandInput}
 * @returns {@link ListChangeSetOperationsCommandOutput}
 * @see {@link ListChangeSetOperationsCommandInput} for command's `input` shape.
 * @see {@link ListChangeSetOperationsCommandOutput} for command's `response` shape.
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
 * @example List the operations in a change set
 * ```javascript
 * // The following example returns the operations in a change set that ontology grounding produced for one table: a link from the table to an ontology class, and a link from each of two columns to an ontology property.
 * const input = {
 *   agentContextId: "ac-4f2a9c1e7b3d4a6f8e0c2b5d7a9f1e3c",
 *   changeSetId: "cs-6d8f0b2c4e1a4c7d9f3b5e7a9c1d3f5b",
 *   maxResults: 25
 * };
 * const command = new ListChangeSetOperationsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       put: {
 *         entity: {
 *           edgeId: {
 *             from: "glueTable:arn%3Aaws%3Aglue%3Aus-east-1%3A111122223333%3Atable%2Fsales_db%2Forders",
 *             to: "iri:https://example.com/ontology/sales%23Order"
 *           }
 *         },
 *         properties: {
 *           edgeType: {
 *             stringValue: "MAPPED_TO"
 *           }
 *         }
 *       }
 *     },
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
 *     },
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
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListChangeSetOperationsCommand extends command<ListChangeSetOperationsCommandInput, ListChangeSetOperationsCommandOutput>(
  _ep0,
  _mw0,
  "ListChangeSetOperations",
  ListChangeSetOperations$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListChangeSetOperationsRequest;
      output: ListChangeSetOperationsResponse;
    };
    sdk: {
      input: ListChangeSetOperationsCommandInput;
      output: ListChangeSetOperationsCommandOutput;
    };
  };
}
