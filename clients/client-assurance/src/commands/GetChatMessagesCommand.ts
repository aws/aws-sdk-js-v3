// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetChatMessagesInput, GetChatMessagesOutput } from "../models/models_0";
import { GetChatMessages$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetChatMessagesCommand}.
 */
export interface GetChatMessagesCommandInput extends GetChatMessagesInput {}
/**
 * @public
 *
 * The output of {@link GetChatMessagesCommand}.
 */
export interface GetChatMessagesCommandOutput extends GetChatMessagesOutput, __MetadataBearer {}

/**
 * <p>Gets messages for a chat session in chronological order.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, GetChatMessagesCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, GetChatMessagesCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // GetChatMessagesInput
 *   environmentArn: "STRING_VALUE", // required
 *   sessionId: "STRING_VALUE", // required
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new GetChatMessagesCommand(input);
 * const response = await client.send(command);
 * // { // GetChatMessagesOutput
 * //   messages: [ // ChatMessageList // required
 * //     { // ChatMessage
 * //       author: "user" || "agent", // required
 * //       content: "STRING_VALUE", // required
 * //       createdAt: new Date("TIMESTAMP"), // required
 * //       sequenceNumber: Number("long"), // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param GetChatMessagesCommandInput - {@link GetChatMessagesCommandInput}
 * @returns {@link GetChatMessagesCommandOutput}
 * @see {@link GetChatMessagesCommandInput} for command's `input` shape.
 * @see {@link GetChatMessagesCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated but lacks permission to invoke the operation.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal server error occurred.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request failed validation.</p>
 *
 * @throws {@link AssuranceServiceException}
 * <p>Base exception class for all service exceptions from Assurance service.</p>
 *
 *
 * @example Get chat session messages
 * ```javascript
 * // Retrieves the messages in a chat session in chronological order to review a PCI-DSS assessment conversation.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   sessionId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE88888"
 * };
 * const command = new GetChatMessagesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   messages: [
 *     {
 *       author: "user",
 *       content: "Summarize the open controls in my PCI-DSS assessment.",
 *       createdAt: "2026-03-14T09:30:00Z",
 *       sequenceNumber: 3
 *     },
 *     {
 *       author: "agent",
 *       content: "Your payments-prod assessment has 3 open controls awaiting evidence.",
 *       createdAt: "2026-03-14T09:30:05Z",
 *       sequenceNumber: 3
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetChatMessagesCommand extends command<GetChatMessagesCommandInput, GetChatMessagesCommandOutput>(
  _ep0,
  _mw0,
  "GetChatMessages",
  GetChatMessages$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetChatMessagesInput;
      output: GetChatMessagesOutput;
    };
    sdk: {
      input: GetChatMessagesCommandInput;
      output: GetChatMessagesCommandOutput;
    };
  };
}
