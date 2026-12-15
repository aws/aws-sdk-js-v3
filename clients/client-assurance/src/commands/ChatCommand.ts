// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ChatInput, ChatOutput } from "../models/models_0";
import { Chat$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ChatCommand}.
 */
export interface ChatCommandInput extends ChatInput {}
/**
 * @public
 *
 * The output of {@link ChatCommand}.
 */
export interface ChatCommandOutput extends ChatOutput, __MetadataBearer {}

/**
 * Starts a streaming chat turn with the AWS Assurance agent. Returns an event stream of chat events, including chunks, tool calls, and
 * errors.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, ChatCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, ChatCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // ChatInput
 *   message: "STRING_VALUE", // required
 *   sessionId: "STRING_VALUE",
 *   environmentArn: "STRING_VALUE", // required
 *   expectedSequenceNumber: Number("long"),
 * };
 * const command = new ChatCommand(input);
 * const response = await client.send(command);
 * // { // ChatOutput
 * //   eventStream: { // ChatEventStream Union: only one key present
 * //     chunk: { // ChatChunkEvent
 * //       message: "STRING_VALUE",
 * //     },
 * //     toolCall: { // ChatToolCallEvent
 * //       message: "STRING_VALUE",
 * //       eventDescription: "STRING_VALUE",
 * //     },
 * //     response: {},
 * //     error: { // ChatErrorEvent
 * //       message: "STRING_VALUE",
 * //     },
 * //   },
 * //   sessionId: "STRING_VALUE", // required
 * //   sequenceNumber: Number("long"), // required
 * // };
 *
 * ```
 *
 * @param ChatCommandInput - {@link ChatCommandInput}
 * @returns {@link ChatCommandOutput}
 * @see {@link ChatCommandInput} for command's `input` shape.
 * @see {@link ChatCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated
 * but lacks permission to invoke the operation.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * A conflict occurred (for example, resource already exists).
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal server error occurred.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The requested resource was not found.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *
 * The request would exceed a service quota.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was throttled.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request failed validation.
 *
 * @throws {@link AssuranceServiceException}
 *
 * Base exception class for all service exceptions from Assurance service.
 *
 * @example Continue a chat session
 * ```javascript
 * // Sends a follow-up question to the AWS Assurance agent to review the open controls in a PCI-DSS assessment.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   expectedSequenceNumber: 2,
 *   message: "Summarize the open controls in my PCI-DSS assessment.",
 *   sessionId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE88888"
 * };
 * const command = new ChatCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   eventStream: {
 *     chunk: {
 *       message: "Your payments-prod assessment has 3 open controls awaiting evidence."
 *     }
 *   },
 *   sequenceNumber: 3,
 *   sessionId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE88888"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ChatCommand extends command<ChatCommandInput, ChatCommandOutput>(
  _ep0,
  _mw0,
  "Chat",
  Chat$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ChatInput;
      output: ChatOutput;
    };
    sdk: {
      input: ChatCommandInput;
      output: ChatCommandOutput;
    };
  };
}
