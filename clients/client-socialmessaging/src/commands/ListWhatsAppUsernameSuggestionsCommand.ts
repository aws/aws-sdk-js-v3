// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListWhatsAppUsernameSuggestionsInput, ListWhatsAppUsernameSuggestionsOutput } from "../models/models_0";
import { ListWhatsAppUsernameSuggestions$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListWhatsAppUsernameSuggestionsCommand}.
 */
export interface ListWhatsAppUsernameSuggestionsCommandInput extends ListWhatsAppUsernameSuggestionsInput {}
/**
 * @public
 *
 * The output of {@link ListWhatsAppUsernameSuggestionsCommand}.
 */
export interface ListWhatsAppUsernameSuggestionsCommandOutput extends ListWhatsAppUsernameSuggestionsOutput, __MetadataBearer {}

/**
 * <p>Lists the usernames that Meta has reserved for the business portfolio of a WhatsApp business phone number. A reserved username is more likely to be approved. To adopt one, call <code>UpdateWhatsAppUsername</code>. If a Facebook Page or Instagram account already uses a suggested username, you must link your phone number to that account first.</p>
 *          <p>If your Amazon Web Services account hasn't accepted the WhatsApp username agreement, this operation returns <code>AccessDeniedException</code>. Accept the agreement, and then retry the request.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SocialMessagingClient, ListWhatsAppUsernameSuggestionsCommand } from "@aws-sdk/client-socialmessaging"; // ES Modules import
 * // const { SocialMessagingClient, ListWhatsAppUsernameSuggestionsCommand } = require("@aws-sdk/client-socialmessaging"); // CommonJS import
 * // import type { SocialMessagingClientConfig } from "@aws-sdk/client-socialmessaging";
 * const config = {}; // type is SocialMessagingClientConfig
 * const client = new SocialMessagingClient(config);
 * const input = { // ListWhatsAppUsernameSuggestionsInput
 *   originationPhoneNumberId: "STRING_VALUE", // required
 * };
 * const command = new ListWhatsAppUsernameSuggestionsCommand(input);
 * const response = await client.send(command);
 * // { // ListWhatsAppUsernameSuggestionsOutput
 * //   metaUsernameSuggestions: [ // MetaWhatsAppUsernameSuggestionList // required
 * //     "STRING_VALUE",
 * //   ],
 * // };
 *
 * ```
 *
 * @param ListWhatsAppUsernameSuggestionsCommandInput - {@link ListWhatsAppUsernameSuggestionsCommandInput}
 * @returns {@link ListWhatsAppUsernameSuggestionsCommandOutput}
 * @see {@link ListWhatsAppUsernameSuggestionsCommandInput} for command's `input` shape.
 * @see {@link ListWhatsAppUsernameSuggestionsCommandOutput} for command's `response` shape.
 * @see {@link SocialMessagingClientResolvedConfig | config} for SocialMessagingClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action.</p>
 *
 * @throws {@link DependencyException} (server fault)
 *  <p>Thrown when performing an action because a dependency would be broken.</p>
 *
 * @throws {@link InternalServiceException} (server fault)
 *  <p>The request processing has failed because of an unknown error, exception, or
 *          failure.</p>
 *
 * @throws {@link InvalidParametersException} (client fault)
 *  <p>One or more parameters provided to the action are not valid.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The resource was not found.</p>
 *
 * @throws {@link ThrottledRequestException} (client fault)
 *  <p>The request was denied due to request throttling.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request contains an invalid parameter value. </p>
 *
 * @throws {@link SocialMessagingServiceException}
 * <p>Base exception class for all service exceptions from SocialMessaging service.</p>
 *
 *
 * @public
 */
export class ListWhatsAppUsernameSuggestionsCommand extends command<ListWhatsAppUsernameSuggestionsCommandInput, ListWhatsAppUsernameSuggestionsCommandOutput>(
  _ep0,
  _mw0,
  "ListWhatsAppUsernameSuggestions",
  ListWhatsAppUsernameSuggestions$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListWhatsAppUsernameSuggestionsInput;
      output: ListWhatsAppUsernameSuggestionsOutput;
    };
    sdk: {
      input: ListWhatsAppUsernameSuggestionsCommandInput;
      output: ListWhatsAppUsernameSuggestionsCommandOutput;
    };
  };
}
