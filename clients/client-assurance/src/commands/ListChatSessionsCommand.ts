// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListChatSessionsInput, ListChatSessionsOutput } from "../models/models_0";
import { ListChatSessions$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListChatSessionsCommand}.
 */
export interface ListChatSessionsCommandInput extends ListChatSessionsInput {}
/**
 * @public
 *
 * The output of {@link ListChatSessionsCommand}.
 */
export interface ListChatSessionsCommandOutput extends ListChatSessionsOutput, __MetadataBearer {}

/**
 * <p>Lists chat sessions for you in a governance environment.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, ListChatSessionsCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, ListChatSessionsCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // ListChatSessionsInput
 *   environmentArn: "STRING_VALUE", // required
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListChatSessionsCommand(input);
 * const response = await client.send(command);
 * // { // ListChatSessionsOutput
 * //   sessions: [ // ChatSessionSummaryList // required
 * //     { // ChatSessionSummary
 * //       sessionId: "STRING_VALUE", // required
 * //       lastMessageAt: new Date("TIMESTAMP"), // required
 * //       sequenceNumber: Number("long"), // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListChatSessionsCommandInput - {@link ListChatSessionsCommandInput}
 * @returns {@link ListChatSessionsCommandOutput}
 * @see {@link ListChatSessionsCommandInput} for command's `input` shape.
 * @see {@link ListChatSessionsCommandOutput} for command's `response` shape.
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
 * @example List chat sessions
 * ```javascript
 * // Lists the caller's chat sessions with the AWS Assurance agent in a governance environment.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111"
 * };
 * const command = new ListChatSessionsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   sessions: [
 *     {
 *       lastMessageAt: "2026-03-14T09:30:05Z",
 *       sequenceNumber: 3,
 *       sessionId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE88888"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListChatSessionsCommand extends command<ListChatSessionsCommandInput, ListChatSessionsCommandOutput>(
  _ep0,
  _mw0,
  "ListChatSessions",
  ListChatSessions$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListChatSessionsInput;
      output: ListChatSessionsOutput;
    };
    sdk: {
      input: ListChatSessionsCommandInput;
      output: ListChatSessionsCommandOutput;
    };
  };
}
