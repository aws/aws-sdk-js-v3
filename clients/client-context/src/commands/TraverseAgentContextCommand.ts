// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { TraverseAgentContextRequest, TraverseAgentContextResponse } from "../models/models_0";
import { TraverseAgentContext$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link TraverseAgentContextCommand}.
 */
export interface TraverseAgentContextCommandInput extends TraverseAgentContextRequest {}
/**
 * @public
 *
 * The output of {@link TraverseAgentContextCommand}.
 */
export interface TraverseAgentContextCommandOutput extends TraverseAgentContextResponse, __MetadataBearer {}

/**
 * <p>Returns the neighbors of a seed node in an agent context, each with its properties, hop distance, and the edges that connect it to the seed. To get the seed node ID, call SearchAgentContext.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, TraverseAgentContextCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, TraverseAgentContextCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // TraverseAgentContextRequest
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 *   agentContextId: "STRING_VALUE", // required
 *   nodeId: "STRING_VALUE", // required
 *   traversalStrategy: { // TraversalStrategy
 *     edgeTypes: [ // EdgeTypeList
 *       "STRING_VALUE",
 *     ],
 *     direction: "OUTGOING" || "INCOMING" || "BOTH", // required
 *     maxDepth: Number("int"), // required
 *   },
 * };
 * const command = new TraverseAgentContextCommand(input);
 * const response = await client.send(command);
 * // { // TraverseAgentContextResponse
 * //   nextToken: "STRING_VALUE",
 * //   items: [ // NeighborNodeList // required
 * //     { // NeighborNode
 * //       nodeId: "STRING_VALUE", // required
 * //       properties: { // Metadata
 * //         "<keys>": { // AnyValue Union: only one key present
 * //           stringValue: "STRING_VALUE",
 * //           intValue: Number("int"),
 * //           longValue: Number("long"),
 * //           boolValue: true || false,
 * //           floatValue: Number("float"),
 * //           doubleValue: Number("double"),
 * //           stringListValue: [ // StringListPropertyValue
 * //             "STRING_VALUE",
 * //           ],
 * //           intListValue: [ // IntListPropertyValue
 * //             Number("int"),
 * //           ],
 * //           longListValue: [ // LongListPropertyValue
 * //             Number("long"),
 * //           ],
 * //           floatListValue: [ // FloatListPropertyValue
 * //             Number("float"),
 * //           ],
 * //           doubleListValue: [ // DoubleListPropertyValue
 * //             Number("double"),
 * //           ],
 * //           boolListValue: [ // BoolListPropertyValue
 * //             true || false,
 * //           ],
 * //         },
 * //       },
 * //       depth: Number("int"), // required
 * //       pathEdges: [ // PathEdgesList
 * //         { // PathEdge
 * //           edgeId: { // EdgeIdentifier
 * //             from: "STRING_VALUE", // required
 * //             to: "STRING_VALUE", // required
 * //           },
 * //           properties: {
 * //             "<keys>": {//  Union: only one key present
 * //               stringValue: "STRING_VALUE",
 * //               intValue: Number("int"),
 * //               longValue: Number("long"),
 * //               boolValue: true || false,
 * //               floatValue: Number("float"),
 * //               doubleValue: Number("double"),
 * //               stringListValue: [
 * //                 "STRING_VALUE",
 * //               ],
 * //               intListValue: [
 * //                 Number("int"),
 * //               ],
 * //               longListValue: [
 * //                 Number("long"),
 * //               ],
 * //               floatListValue: [
 * //                 Number("float"),
 * //               ],
 * //               doubleListValue: [
 * //                 Number("double"),
 * //               ],
 * //               boolListValue: [
 * //                 true || false,
 * //               ],
 * //             },
 * //           },
 * //         },
 * //       ],
 * //     },
 * //   ],
 * //   authorizationRequired: { // AuthorizationRequired
 * //     authorizationUrl: "STRING_VALUE", // required
 * //     message: "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param TraverseAgentContextCommandInput - {@link TraverseAgentContextCommandInput}
 * @returns {@link TraverseAgentContextCommandOutput}
 * @see {@link TraverseAgentContextCommandInput} for command's `input` shape.
 * @see {@link TraverseAgentContextCommandOutput} for command's `response` shape.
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
 * @example Traverse from a node
 * ```javascript
 * // The following example follows outgoing HAS_COLUMN edges one hop from an AWS Glue table node, and returns two of the table's columns with the edge that connects each one to the table.
 * const input = {
 *   agentContextId: "ac-0123456789abcdef0123456789abcdef",
 *   maxResults: 2,
 *   nodeId: "glueTable:arn%3Aaws%3Aglue%3Aus-east-1%3A111122223333%3Atable%2Fsales_analytics%2Forders",
 *   traversalStrategy: {
 *     direction: "OUTGOING",
 *     edgeTypes: [
 *       "AWS::CONTEXT::HAS_COLUMN"
 *     ],
 *     maxDepth: 1
 *   }
 * };
 * const command = new TraverseAgentContextCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       depth: 1,
 *       nodeId: "glueColumn:glueTable%3Aarn%253Aaws%253Aglue%253Aus-east-1%253A111122223333%253Atable%252Fsales_analytics%252Forders:order_id",
 *       pathEdges: [
 *         {
 *           edgeId: {
 *             from: "glueTable:arn%3Aaws%3Aglue%3Aus-east-1%3A111122223333%3Atable%2Fsales_analytics%2Forders",
 *             to: "glueColumn:glueTable%3Aarn%253Aaws%253Aglue%253Aus-east-1%253A111122223333%253Atable%252Fsales_analytics%252Forders:order_id"
 *           },
 *           properties: {
 *             edgeType: {
 *               stringValue: "AWS::CONTEXT::HAS_COLUMN"
 *             },
 *             vendor: {
 *               stringValue: "GLUE"
 *             }
 *           }
 *         }
 *       ],
 *       properties: {
 *         aws:context:connection-arns: {
 *           stringValue: `["arn:aws:context:us-east-1:111122223333:connection/conn-0123456789abcdef0123456789abcdef"]`
 *         },
 *         columnName: {
 *           stringValue: "order_id"
 *         },
 *         dataType: {
 *           stringValue: "string"
 *         },
 *         isPartitionKey: {
 *           boolValue: false
 *         },
 *         name: {
 *           stringValue: "order_id"
 *         },
 *         nodeType: {
 *           stringValue: "AWS::CONTEXT::COLUMN"
 *         },
 *         tableArn: {
 *           stringValue: "arn:aws:glue:us-east-1:111122223333:table/sales_analytics/orders"
 *         },
 *         tableNodeId: {
 *           stringValue: "glueTable:arn%3Aaws%3Aglue%3Aus-east-1%3A111122223333%3Atable%2Fsales_analytics%2Forders"
 *         },
 *         vendor: {
 *           stringValue: "GLUE"
 *         }
 *       }
 *     },
 *     {
 *       depth: 1,
 *       nodeId: "glueColumn:glueTable%3Aarn%253Aaws%253Aglue%253Aus-east-1%253A111122223333%253Atable%252Fsales_analytics%252Forders:order_total",
 *       pathEdges: [
 *         {
 *           edgeId: {
 *             from: "glueTable:arn%3Aaws%3Aglue%3Aus-east-1%3A111122223333%3Atable%2Fsales_analytics%2Forders",
 *             to: "glueColumn:glueTable%3Aarn%253Aaws%253Aglue%253Aus-east-1%253A111122223333%253Atable%252Fsales_analytics%252Forders:order_total"
 *           },
 *           properties: {
 *             edgeType: {
 *               stringValue: "AWS::CONTEXT::HAS_COLUMN"
 *             },
 *             vendor: {
 *               stringValue: "GLUE"
 *             }
 *           }
 *         }
 *       ],
 *       properties: {
 *         aws:context:connection-arns: {
 *           stringValue: `["arn:aws:context:us-east-1:111122223333:connection/conn-0123456789abcdef0123456789abcdef"]`
 *         },
 *         columnName: {
 *           stringValue: "order_total"
 *         },
 *         dataType: {
 *           stringValue: "decimal(12,2)"
 *         },
 *         isPartitionKey: {
 *           boolValue: false
 *         },
 *         name: {
 *           stringValue: "order_total"
 *         },
 *         nodeType: {
 *           stringValue: "AWS::CONTEXT::COLUMN"
 *         },
 *         tableArn: {
 *           stringValue: "arn:aws:glue:us-east-1:111122223333:table/sales_analytics/orders"
 *         },
 *         tableNodeId: {
 *           stringValue: "glueTable:arn%3Aaws%3Aglue%3Aus-east-1%3A111122223333%3Atable%2Fsales_analytics%2Forders"
 *         },
 *         vendor: {
 *           stringValue: "GLUE"
 *         }
 *       }
 *     }
 *   ],
 *   nextToken: "e1.AQIDAHhEXAMPLEnextTokenTraverseOrders0001"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class TraverseAgentContextCommand extends command<TraverseAgentContextCommandInput, TraverseAgentContextCommandOutput>(
  _ep0,
  _mw0,
  "TraverseAgentContext",
  TraverseAgentContext$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: TraverseAgentContextRequest;
      output: TraverseAgentContextResponse;
    };
    sdk: {
      input: TraverseAgentContextCommandInput;
      output: TraverseAgentContextCommandOutput;
    };
  };
}
