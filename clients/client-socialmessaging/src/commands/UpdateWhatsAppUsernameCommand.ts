// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateWhatsAppUsernameInput, UpdateWhatsAppUsernameOutput } from "../models/models_0";
import { UpdateWhatsAppUsername$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateWhatsAppUsernameCommand}.
 */
export interface UpdateWhatsAppUsernameCommandInput extends UpdateWhatsAppUsernameInput {}
/**
 * @public
 *
 * The output of {@link UpdateWhatsAppUsernameCommand}.
 */
export interface UpdateWhatsAppUsernameCommandOutput extends UpdateWhatsAppUsernameOutput, __MetadataBearer {}

/**
 * Adopts or changes the business username of a WhatsApp business phone number. A phone number can have only one username, and usernames
 * are unique across WhatsApp.
 *
 * If your Amazon Web Services account hasn't accepted the WhatsApp username agreement, this operation returns `AccessDeniedException`.
 * Accept the agreement, and then retry the request.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SocialMessagingClient, UpdateWhatsAppUsernameCommand } from "@aws-sdk/client-socialmessaging"; // ES Modules import
 * // const { SocialMessagingClient, UpdateWhatsAppUsernameCommand } = require("@aws-sdk/client-socialmessaging"); // CommonJS import
 * // import type { SocialMessagingClientConfig } from "@aws-sdk/client-socialmessaging";
 * const config = {}; // type is SocialMessagingClientConfig
 * const client = new SocialMessagingClient(config);
 * const input = { // UpdateWhatsAppUsernameInput
 *   originationPhoneNumberId: "STRING_VALUE", // required
 *   username: "STRING_VALUE", // required
 *   transferAction: "STRING_VALUE",
 * };
 * const command = new UpdateWhatsAppUsernameCommand(input);
 * const response = await client.send(command);
 * // { // UpdateWhatsAppUsernameOutput
 * //   status: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param UpdateWhatsAppUsernameCommandInput - {@link UpdateWhatsAppUsernameCommandInput}
 * @returns {@link UpdateWhatsAppUsernameCommandOutput}
 * @see {@link UpdateWhatsAppUsernameCommandInput} for command's `input` shape.
 * @see {@link UpdateWhatsAppUsernameCommandOutput} for command's `response` shape.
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
export class UpdateWhatsAppUsernameCommand extends command<UpdateWhatsAppUsernameCommandInput, UpdateWhatsAppUsernameCommandOutput>(
  _ep0,
  _mw0,
  "UpdateWhatsAppUsername",
  UpdateWhatsAppUsername$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateWhatsAppUsernameInput;
      output: UpdateWhatsAppUsernameOutput;
    };
    sdk: {
      input: UpdateWhatsAppUsernameCommandInput;
      output: UpdateWhatsAppUsernameCommandOutput;
    };
  };
}
