// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { AgenticRetrieveStreamRequest, AgenticRetrieveStreamResponse } from "../models/models_0";
import { AgenticRetrieveStream$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AgenticRetrieveStreamCommand}.
 */
export interface AgenticRetrieveStreamCommandInput extends AgenticRetrieveStreamRequest {}
/**
 * @public
 *
 * The output of {@link AgenticRetrieveStreamCommand}.
 */
export interface AgenticRetrieveStreamCommandOutput extends AgenticRetrieveStreamResponse, __MetadataBearer {}

/**
 * <p>Answers a natural-language question against an agent context and streams the work as it happens. The response is an event stream that contains progress events while AWS Context searches the agent context, the answer in chunks as it is generated, and a final result. The final result contains the answer and the ranked retrieved context.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, AgenticRetrieveStreamCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, AgenticRetrieveStreamCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // AgenticRetrieveStreamRequest
 *   agentContextId: "STRING_VALUE", // required
 *   messages: [ // MessageList // required
 *     { // Message
 *       role: "USER" || "ASSISTANT", // required
 *       content: "STRING_VALUE", // required
 *     },
 *   ],
 *   sessionId: "STRING_VALUE",
 *   analysisConfiguration: { // AnalysisConfiguration
 *     emitTrace: "ENABLED" || "DISABLED",
 *   },
 *   retrievalConfiguration: { // StreamRetrievalConfiguration
 *     maxIterations: Number("int"),
 *   },
 * };
 * const command = new AgenticRetrieveStreamCommand(input);
 * const response = await client.send(command);
 * // { // AgenticRetrieveStreamResponse
 * //   stream: { // AgenticRetrieveStreamOutput Union: only one key present
 * //     traceEvent: { // AgenticRetrieveTraceEvent
 * //       id: "STRING_VALUE", // required
 * //       occurredAt: new Date("TIMESTAMP"), // required
 * //       attributes: { // AgenticRetrieveTraceEventAttributes
 * //         step: "Planning" || "Retrieval", // required
 * //         status: "IN_PROGRESS" || "SUCCEEDED" || "FAILED", // required
 * //         message: "STRING_VALUE", // required
 * //         actions: [ // AgenticRetrieveActionList
 * //           { // AgenticRetrieveAction
 * //             inputQuery: "STRING_VALUE",
 * //             sourceRetrievers: [ // AgenticRetrieveSourceRetrieverList
 * //               { // AgenticRetrieveSourceRetriever
 * //                 identifier: "STRING_VALUE", // required
 * //               },
 * //             ],
 * //           },
 * //         ],
 * //         warnings: [ // AgenticRetrieveWarningList
 * //           { // AgenticRetrieveWarning
 * //             message: "STRING_VALUE", // required
 * //           },
 * //         ],
 * //         failures: [ // AgenticRetrieveFailureList
 * //           { // AgenticRetrieveFailure
 * //             message: "STRING_VALUE", // required
 * //           },
 * //         ],
 * //       },
 * //     },
 * //     responseEvent: { // AgenticRetrieveResponseEvent
 * //       text: "STRING_VALUE", // required
 * //     },
 * //     result: { // AgenticRetrieveResultEvent
 * //       retrievedContext: [ // RetrievedContextList // required
 * //         { // RetrievedContext
 * //           nodeId: "STRING_VALUE",
 * //           edgeId: { // EdgeIdentifier
 * //             from: "STRING_VALUE", // required
 * //             to: "STRING_VALUE", // required
 * //           },
 * //           documentId: "STRING_VALUE",
 * //           entityType: "NODE" || "EDGE" || "DOCUMENT", // required
 * //           summary: "STRING_VALUE",
 * //           content: { // RetrievedContextContent
 * //             byteContent: new Uint8Array(),
 * //             text: "STRING_VALUE",
 * //             mimeType: "STRING_VALUE",
 * //           },
 * //           properties: { // Metadata
 * //             "<keys>": { // AnyValue Union: only one key present
 * //               stringValue: "STRING_VALUE",
 * //               intValue: Number("int"),
 * //               longValue: Number("long"),
 * //               boolValue: true || false,
 * //               floatValue: Number("float"),
 * //               doubleValue: Number("double"),
 * //               stringListValue: [ // StringListPropertyValue
 * //                 "STRING_VALUE",
 * //               ],
 * //               intListValue: [ // IntListPropertyValue
 * //                 Number("int"),
 * //               ],
 * //               longListValue: [ // LongListPropertyValue
 * //                 Number("long"),
 * //               ],
 * //               floatListValue: [ // FloatListPropertyValue
 * //                 Number("float"),
 * //               ],
 * //               doubleListValue: [ // DoubleListPropertyValue
 * //                 Number("double"),
 * //               ],
 * //               boolListValue: [ // BoolListPropertyValue
 * //                 true || false,
 * //               ],
 * //             },
 * //           },
 * //         },
 * //       ],
 * //       answer: "STRING_VALUE",
 * //       citations: [ // CitationList
 * //         { // Citation
 * //           startIndex: Number("int"), // required
 * //           endIndex: Number("int"), // required
 * //           references: [ // ReferenceList // required
 * //             { // Reference
 * //               nodeId: "STRING_VALUE",
 * //               edgeId: {
 * //                 from: "STRING_VALUE", // required
 * //                 to: "STRING_VALUE", // required
 * //               },
 * //               documentId: "STRING_VALUE",
 * //             },
 * //           ],
 * //         },
 * //       ],
 * //     },
 * //     accessDeniedException: { // AccessDeniedException
 * //       message: "STRING_VALUE", // required
 * //     },
 * //     resourceNotFoundException: { // ResourceNotFoundException
 * //       message: "STRING_VALUE", // required
 * //       resourceId: "STRING_VALUE",
 * //       resourceType: "agent-context" || "connection" || "curation-policy" || "evaluation" || "ontology" || "ontology-induction" || "resource-policy",
 * //     },
 * //     internalServerException: { // InternalServerException
 * //       message: "STRING_VALUE", // required
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param AgenticRetrieveStreamCommandInput - {@link AgenticRetrieveStreamCommandInput}
 * @returns {@link AgenticRetrieveStreamCommandOutput}
 * @see {@link AgenticRetrieveStreamCommandInput} for command's `input` shape.
 * @see {@link AgenticRetrieveStreamCommandOutput} for command's `response` shape.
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
 * @example Ask a question about an agent context
 * ```javascript
 * // The following example asks which table holds customer orders. The response is an event stream; this example shows only its final result event, which carries the answer, the retrieved context, and a citation.
 * const input = {
 *   agentContextId: "ac-0123456789abcdef0123456789abcdef",
 *   messages: [
 *     {
 *       content: "Which table holds customer order data?",
 *       role: "USER"
 *     }
 *   ],
 *   retrievalConfiguration: {
 *     maxIterations: 10
 *   },
 *   sessionId: "sales-analytics-chat-0001"
 * };
 * const command = new AgenticRetrieveStreamCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   stream: {
 *     result: {
 *       answer: "Customer order data is in the orders table in the sales_analytics database. Each row records an order_id, a customer_id, an order_date, and an order_total.",
 *       citations: [
 *         {
 *           endIndex: 74,
 *           references: [
 *             {
 *               nodeId: "glueTable:arn%3Aaws%3Aglue%3Aus-east-1%3A111122223333%3Atable%2Fsales_analytics%2Forders"
 *             }
 *           ],
 *           startIndex: 26
 *         }
 *       ],
 *       retrievedContext: [
 *         {
 *           entityType: "NODE",
 *           nodeId: "glueTable:arn%3Aaws%3Aglue%3Aus-east-1%3A111122223333%3Atable%2Fsales_analytics%2Forders",
 *           properties: {
 *             aws:context:connection-arns: {
 *               stringValue: `["arn:aws:context:us-east-1:111122223333:connection/conn-0123456789abcdef0123456789abcdef"]`
 *             },
 *             createdAt: {
 *               stringValue: "2026-10-14T09:12:41Z"
 *             },
 *             databaseName: {
 *               stringValue: "sales_analytics"
 *             },
 *             name: {
 *               stringValue: "orders"
 *             },
 *             nodeType: {
 *               stringValue: "AWS::CONTEXT::TABLE"
 *             },
 *             tableArn: {
 *               stringValue: "arn:aws:glue:us-east-1:111122223333:table/sales_analytics/orders"
 *             },
 *             updatedAt: {
 *               stringValue: "2026-10-14T09:12:41Z"
 *             }
 *           },
 *           summary: "AWS Glue table orders in the sales_analytics database."
 *         }
 *       ]
 *     }
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class AgenticRetrieveStreamCommand extends command<AgenticRetrieveStreamCommandInput, AgenticRetrieveStreamCommandOutput>(
  _ep0,
  _mw0,
  "AgenticRetrieveStream",
  AgenticRetrieveStream$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AgenticRetrieveStreamRequest;
      output: AgenticRetrieveStreamResponse;
    };
    sdk: {
      input: AgenticRetrieveStreamCommandInput;
      output: AgenticRetrieveStreamCommandOutput;
    };
  };
}
