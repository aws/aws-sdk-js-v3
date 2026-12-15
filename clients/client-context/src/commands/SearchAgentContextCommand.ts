// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { SearchAgentContextRequest, SearchAgentContextResponse } from "../models/models_0";
import { SearchAgentContext$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link SearchAgentContextCommand}.
 */
export interface SearchAgentContextCommandInput extends SearchAgentContextRequest {}
/**
 * @public
 *
 * The output of {@link SearchAgentContextCommand}.
 */
export interface SearchAgentContextCommandOutput extends SearchAgentContextResponse, __MetadataBearer {}

/**
 * <p>Searches an agent context for entities matching a query. Returns ranked entities with relevance scores and metadata. To see the edges around a result node, pass its node ID to TraverseAgentContext.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, SearchAgentContextCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, SearchAgentContextCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // SearchAgentContextRequest
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 *   agentContextId: "STRING_VALUE", // required
 *   query: "STRING_VALUE", // required
 *   filter: { // SearchFilter Union: only one key present
 *     equalTo: { // FilterAttribute
 *       key: "STRING_VALUE", // required
 *       value: { // FilterValue Union: only one key present
 *         stringValue: "STRING_VALUE",
 *         numberValue: Number("double"),
 *         booleanValue: true || false,
 *         stringListValue: [ // FilterStringListValue
 *           "STRING_VALUE",
 *         ],
 *       },
 *     },
 *     notEqualTo: {
 *       key: "STRING_VALUE", // required
 *       value: {//  Union: only one key present
 *         stringValue: "STRING_VALUE",
 *         numberValue: Number("double"),
 *         booleanValue: true || false,
 *         stringListValue: [
 *           "STRING_VALUE",
 *         ],
 *       },
 *     },
 *     greaterThan: {
 *       key: "STRING_VALUE", // required
 *       value: {//  Union: only one key present
 *         stringValue: "STRING_VALUE",
 *         numberValue: Number("double"),
 *         booleanValue: true || false,
 *         stringListValue: [
 *           "STRING_VALUE",
 *         ],
 *       },
 *     },
 *     greaterThanOrEqualTo: {
 *       key: "STRING_VALUE", // required
 *       value: {//  Union: only one key present
 *         stringValue: "STRING_VALUE",
 *         numberValue: Number("double"),
 *         booleanValue: true || false,
 *         stringListValue: [
 *           "STRING_VALUE",
 *         ],
 *       },
 *     },
 *     lessThan: {
 *       key: "STRING_VALUE", // required
 *       value: {//  Union: only one key present
 *         stringValue: "STRING_VALUE",
 *         numberValue: Number("double"),
 *         booleanValue: true || false,
 *         stringListValue: [
 *           "STRING_VALUE",
 *         ],
 *       },
 *     },
 *     lessThanOrEqualTo: "<FilterAttribute>",
 *     in: "<FilterAttribute>",
 *     andAll: [ // SearchFilterList
 *       {//  Union: only one key present
 *         equalTo: "<FilterAttribute>",
 *         notEqualTo: "<FilterAttribute>",
 *         greaterThan: "<FilterAttribute>",
 *         greaterThanOrEqualTo: "<FilterAttribute>",
 *         lessThan: "<FilterAttribute>",
 *         lessThanOrEqualTo: "<FilterAttribute>",
 *         in: "<FilterAttribute>",
 *         andAll: [
 *           "<SearchFilter>",
 *         ],
 *       },
 *     ],
 *   },
 *   searchType: "KEYWORD" || "SEMANTIC" || "AUTO", // required
 * };
 * const command = new SearchAgentContextCommand(input);
 * const response = await client.send(command);
 * // { // SearchAgentContextResponse
 * //   nextToken: "STRING_VALUE",
 * //   items: [ // SearchAgentContextResultList // required
 * //     { // SearchAgentContextResultEntity
 * //       nodeId: "STRING_VALUE",
 * //       edgeId: { // EdgeIdentifier
 * //         from: "STRING_VALUE", // required
 * //         to: "STRING_VALUE", // required
 * //       },
 * //       entityType: "NODE" || "EDGE", // required
 * //       summary: "STRING_VALUE",
 * //       score: Number("double"), // required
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
 * @param SearchAgentContextCommandInput - {@link SearchAgentContextCommandInput}
 * @returns {@link SearchAgentContextCommandOutput}
 * @see {@link SearchAgentContextCommandInput} for command's `input` shape.
 * @see {@link SearchAgentContextCommandOutput} for command's `response` shape.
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
 * @example Search an agent context
 * ```javascript
 * // The following example runs a semantic search for customer orders and returns the two best-matching nodes, an AWS Glue table and one of its columns.
 * const input = {
 *   agentContextId: "ac-0123456789abcdef0123456789abcdef",
 *   maxResults: 5,
 *   query: "customer orders",
 *   searchType: "SEMANTIC"
 * };
 * const command = new SearchAgentContextCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       entityType: "NODE",
 *       nodeId: "glueTable:arn%3Aaws%3Aglue%3Aus-east-1%3A111122223333%3Atable%2Fsales_analytics%2Forders",
 *       properties: {
 *         aws:context:connection-arns: {
 *           stringValue: `["arn:aws:context:us-east-1:111122223333:connection/conn-0123456789abcdef0123456789abcdef"]`
 *         },
 *         createdAt: {
 *           stringValue: "2026-10-14T09:12:41Z"
 *         },
 *         databaseName: {
 *           stringValue: "sales_analytics"
 *         },
 *         name: {
 *           stringValue: "orders"
 *         },
 *         nodeType: {
 *           stringValue: "AWS::CONTEXT::TABLE"
 *         },
 *         tableArn: {
 *           stringValue: "arn:aws:glue:us-east-1:111122223333:table/sales_analytics/orders"
 *         },
 *         updatedAt: {
 *           stringValue: "2026-10-14T09:12:41Z"
 *         }
 *       },
 *       score: 1.0412
 *     },
 *     {
 *       entityType: "NODE",
 *       nodeId: "glueColumn:glueTable%3Aarn%253Aaws%253Aglue%253Aus-east-1%253A111122223333%253Atable%252Fsales_analytics%252Forders:customer_id",
 *       properties: {
 *         aws:context:connection-arns: {
 *           stringValue: `["arn:aws:context:us-east-1:111122223333:connection/conn-0123456789abcdef0123456789abcdef"]`
 *         },
 *         columnName: {
 *           stringValue: "customer_id"
 *         },
 *         dataType: {
 *           stringValue: "string"
 *         },
 *         isPartitionKey: {
 *           boolValue: false
 *         },
 *         name: {
 *           stringValue: "customer_id"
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
 *       },
 *       score: 0.9137
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class SearchAgentContextCommand extends command<SearchAgentContextCommandInput, SearchAgentContextCommandOutput>(
  _ep0,
  _mw0,
  "SearchAgentContext",
  SearchAgentContext$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: SearchAgentContextRequest;
      output: SearchAgentContextResponse;
    };
    sdk: {
      input: SearchAgentContextCommandInput;
      output: SearchAgentContextCommandOutput;
    };
  };
}
