// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { SendPhoneNumberVerificationRequest, SendPhoneNumberVerificationResponse } from "../models/models_0";
import { SendPhoneNumberVerification$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link SendPhoneNumberVerificationCommand}.
 */
export interface SendPhoneNumberVerificationCommandInput extends SendPhoneNumberVerificationRequest {}
/**
 * @public
 *
 * The output of {@link SendPhoneNumberVerificationCommand}.
 */
export interface SendPhoneNumberVerificationCommandOutput extends SendPhoneNumberVerificationResponse, __MetadataBearer {}

/**
 * Sends a one-time passcode (OTP) by SMS to the primary contact phone number that is currently associated with the specified Amazon Web
 * Services account, to begin verifying that phone number. You do not supply a phone number in the request; the operation uses the number
 * currently on file for the account. To use this operation, you must have the `account:SendPhoneNumberVerification` IAM permission. After
 * the code is delivered, call VerifyPhoneNumber with that code to complete verification.
 *
 * For complete details about how to use the primary contact operations, see [Update the primary contact for your Amazon Web Services
 * account](https://docs.aws.amazon.com/accounts/latest/reference/manage-acct-update-contact-primary.html).
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AccountClient, SendPhoneNumberVerificationCommand } from "@aws-sdk/client-account"; // ES Modules import
 * // const { AccountClient, SendPhoneNumberVerificationCommand } = require("@aws-sdk/client-account"); // CommonJS import
 * // import type { AccountClientConfig } from "@aws-sdk/client-account";
 * const config = {}; // type is AccountClientConfig
 * const client = new AccountClient(config);
 * const input = { // SendPhoneNumberVerificationRequest
 *   AccountId: "STRING_VALUE",
 * };
 * const command = new SendPhoneNumberVerificationCommand(input);
 * const response = await client.send(command);
 * // { // SendPhoneNumberVerificationResponse
 * //   Status: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param SendPhoneNumberVerificationCommandInput - {@link SendPhoneNumberVerificationCommandInput}
 * @returns {@link SendPhoneNumberVerificationCommandOutput}
 * @see {@link SendPhoneNumberVerificationCommandInput} for command's `input` shape.
 * @see {@link SendPhoneNumberVerificationCommandOutput} for command's `response` shape.
 * @see {@link AccountClientResolvedConfig | config} for AccountClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * The operation failed because the calling identity doesn't have the minimum required permissions.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request could not be processed because of a conflict in the current status of the resource. This happens in cases such as the
 * following:
 *
 * - You try to enable a Region that is currently being disabled (in a status of DISABLING).
 * - You try to change an account’s root user email to an email address that is already in use.
 * - The primary contact phone number changes after you call `SendPhoneNumberVerification` and before you call `VerifyPhoneNumber`.
 * - You call `PutMpaConfiguration` or `DeleteMpaConfiguration` while the account has a pending multi-party approval configuration
 *   request.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * The operation failed because of an error internal to Amazon Web Services. Try your operation again later.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The operation failed because it specified a resource that can't be found.
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *
 * The operation failed because it was called too frequently and exceeded a throttle limit.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The operation failed because one of the input parameters was invalid.
 *
 * @throws {@link AccountServiceException}
 *
 * Base exception class for all service exceptions from Account service.
 *
 * @public
 */
export class SendPhoneNumberVerificationCommand extends command<SendPhoneNumberVerificationCommandInput, SendPhoneNumberVerificationCommandOutput>(
  _ep0,
  _mw0,
  "SendPhoneNumberVerification",
  SendPhoneNumberVerification$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: SendPhoneNumberVerificationRequest;
      output: SendPhoneNumberVerificationResponse;
    };
    sdk: {
      input: SendPhoneNumberVerificationCommandInput;
      output: SendPhoneNumberVerificationCommandOutput;
    };
  };
}
