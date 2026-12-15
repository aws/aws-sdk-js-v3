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
 * Lists the usernames that Meta has reserved for the business portfolio of a WhatsApp business phone number. A reserved username is more
 * likely to be approved. To adopt one, call `UpdateWhatsAppUsername`. If a Facebook Page or Instagram account already uses a suggested
 * username, you must link your phone number to that account first.
 *
 * If your Amazon Web Services account hasn't accepted the WhatsApp username agreement, this operation returns `AccessDeniedException`.
 * Accept the agreement, and then retry the request.
 *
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
 *
 * You do not have sufficient access to perform this action.
 *
 * @throws {@link DependencyException} (server fault)
 *
 * Thrown when performing an action because a dependency would be broken.
 *
 * @throws {@link InternalServiceException} (server fault)
 *
 * The request processing has failed because of an unknown error, exception, or failure.
 *
 * @throws {@link InvalidParametersException} (client fault)
 *
 * One or more parameters provided to the action are not valid.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The resource was not found.
 *
 * @throws {@link ThrottledRequestException} (client fault)
 *
 * The request was denied due to request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request contains an invalid parameter value.
 *
 * @throws {@link SocialMessagingServiceException}
 *
 * Base exception class for all service exceptions from SocialMessaging service.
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
