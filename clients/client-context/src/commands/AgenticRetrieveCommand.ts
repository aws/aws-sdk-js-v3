// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { AgenticRetrieveRequest, AgenticRetrieveResponse } from "../models/models_0";
import { AgenticRetrieve$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AgenticRetrieveCommand}.
 */
export interface AgenticRetrieveCommandInput extends AgenticRetrieveRequest {}
/**
 * @public
 *
 * The output of {@link AgenticRetrieveCommand}.
 */
export interface AgenticRetrieveCommandOutput extends AgenticRetrieveResponse, __MetadataBearer {}

/**
 * Retrieves ranked context from an agent context for a natural-language question, in a single response.
 * Send the question as a user message in `messages` and read the ranked `retrievedContext`. AWS Context
 * searches and traverses the agent context for you until it has gathered enough context or reaches
 * `maxIterations`. Prefer this over SearchAgentContext when finding the context needs more than one search
 * or hop. To stream progress and receive a generated answer, use AgenticRetrieveStream.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContextClient, AgenticRetrieveCommand } from "@aws-sdk/client-context"; // ES Modules import
 * // const { ContextClient, AgenticRetrieveCommand } = require("@aws-sdk/client-context"); // CommonJS import
 * // import type { ContextClientConfig } from "@aws-sdk/client-context";
 * const config = {}; // type is ContextClientConfig
 * const client = new ContextClient(config);
 * const input = { // AgenticRetrieveRequest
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
 *   retrievalConfiguration: { // RetrievalConfiguration
 *     maxIterations: Number("int"),
 *   },
 * };
 * const command = new AgenticRetrieveCommand(input);
 * const response = await client.send(command);
 * // { // AgenticRetrieveResponse
 * //   retrievedContext: [ // RetrievedContextList // required
 * //     { // RetrievedContext
 * //       nodeId: "STRING_VALUE",
 * //       edgeId: { // EdgeIdentifier
 * //         from: "STRING_VALUE", // required
 * //         to: "STRING_VALUE", // required
 * //       },
 * //       documentId: "STRING_VALUE",
 * //       entityType: "NODE" || "EDGE" || "DOCUMENT", // required
 * //       summary: "STRING_VALUE",
 * //       content: { // RetrievedContextContent
 * //         byteContent: new Uint8Array(),
 * //         text: "STRING_VALUE",
 * //         mimeType: "STRING_VALUE",
 * //       },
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
 * //   answer: "STRING_VALUE",
 * //   citations: [ // CitationList
 * //     { // Citation
 * //       startIndex: Number("int"), // required
 * //       endIndex: Number("int"), // required
 * //       references: [ // ReferenceList // required
 * //         { // Reference
 * //           nodeId: "STRING_VALUE",
 * //           edgeId: {
 * //             from: "STRING_VALUE", // required
 * //             to: "STRING_VALUE", // required
 * //           },
 * //           documentId: "STRING_VALUE",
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
 * @param AgenticRetrieveCommandInput - {@link AgenticRetrieveCommandInput}
 * @returns {@link AgenticRetrieveCommandOutput}
 * @see {@link AgenticRetrieveCommandInput} for command's `input` shape.
 * @see {@link AgenticRetrieveCommandOutput} for command's `response` shape.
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
 * @example Retrieve context for a question about an agent context
 * ```javascript
 * // The following example asks which table holds customer orders and returns the retrieved context in a single response.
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
 * const command = new AgenticRetrieveCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   retrievedContext: [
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
 *       summary: "AWS Glue table orders in the sales_analytics database."
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class AgenticRetrieveCommand extends command<AgenticRetrieveCommandInput, AgenticRetrieveCommandOutput>(
  _ep0,
  _mw0,
  "AgenticRetrieve",
  AgenticRetrieve$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AgenticRetrieveRequest;
      output: AgenticRetrieveResponse;
    };
    sdk: {
      input: AgenticRetrieveCommandInput;
      output: AgenticRetrieveCommandOutput;
    };
  };
}
