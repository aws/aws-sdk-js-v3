// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteWhatsAppUsernameInput, DeleteWhatsAppUsernameOutput } from "../models/models_0";
import { DeleteWhatsAppUsername$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteWhatsAppUsernameCommand}.
 */
export interface DeleteWhatsAppUsernameCommandInput extends DeleteWhatsAppUsernameInput {}
/**
 * @public
 *
 * The output of {@link DeleteWhatsAppUsernameCommand}.
 */
export interface DeleteWhatsAppUsernameCommandOutput extends DeleteWhatsAppUsernameOutput, __MetadataBearer {}

/**
 * Deletes the business username of a WhatsApp business phone number. Other businesses can then claim the username.
 *
 * If your Amazon Web Services account hasn't accepted the WhatsApp username agreement, this operation returns `AccessDeniedException`.
 * Accept the agreement, and then retry the request.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SocialMessagingClient, DeleteWhatsAppUsernameCommand } from "@aws-sdk/client-socialmessaging"; // ES Modules import
 * // const { SocialMessagingClient, DeleteWhatsAppUsernameCommand } = require("@aws-sdk/client-socialmessaging"); // CommonJS import
 * // import type { SocialMessagingClientConfig } from "@aws-sdk/client-socialmessaging";
 * const config = {}; // type is SocialMessagingClientConfig
 * const client = new SocialMessagingClient(config);
 * const input = { // DeleteWhatsAppUsernameInput
 *   originationPhoneNumberId: "STRING_VALUE", // required
 * };
 * const command = new DeleteWhatsAppUsernameCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteWhatsAppUsernameCommandInput - {@link DeleteWhatsAppUsernameCommandInput}
 * @returns {@link DeleteWhatsAppUsernameCommandOutput}
 * @see {@link DeleteWhatsAppUsernameCommandInput} for command's `input` shape.
 * @see {@link DeleteWhatsAppUsernameCommandOutput} for command's `response` shape.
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
export class DeleteWhatsAppUsernameCommand extends command<DeleteWhatsAppUsernameCommandInput, DeleteWhatsAppUsernameCommandOutput>(
  _ep0,
  _mw0,
  "DeleteWhatsAppUsername",
  DeleteWhatsAppUsername$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteWhatsAppUsernameInput;
      output: {};
    };
    sdk: {
      input: DeleteWhatsAppUsernameCommandInput;
      output: DeleteWhatsAppUsernameCommandOutput;
    };
  };
}
