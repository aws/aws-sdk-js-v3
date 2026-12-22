// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteMpaConfigurationRequest, DeleteMpaConfigurationResponse } from "../models/models_0";
import { DeleteMpaConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteMpaConfigurationCommand}.
 */
export interface DeleteMpaConfigurationCommandInput extends DeleteMpaConfigurationRequest {}
/**
 * @public
 *
 * The output of {@link DeleteMpaConfigurationCommand}.
 */
export interface DeleteMpaConfigurationCommandOutput extends DeleteMpaConfigurationResponse, __MetadataBearer {}

/**
 * Removes multi-party approval from the calling management account. This operation starts an approval session for the currently
 * associated team and returns an HTTP 202 response. Multi-party approval stays in effect for your account until the team approves the
 * session.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AccountClient, DeleteMpaConfigurationCommand } from "@aws-sdk/client-account"; // ES Modules import
 * // const { AccountClient, DeleteMpaConfigurationCommand } = require("@aws-sdk/client-account"); // CommonJS import
 * // import type { AccountClientConfig } from "@aws-sdk/client-account";
 * const config = {}; // type is AccountClientConfig
 * const client = new AccountClient(config);
 * const input = { // DeleteMpaConfigurationRequest
 *   ClientToken: "STRING_VALUE",
 *   RequesterComment: "STRING_VALUE",
 * };
 * const command = new DeleteMpaConfigurationCommand(input);
 * const response = await client.send(command);
 * // { // DeleteMpaConfigurationResponse
 * //   MpaSessionArn: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DeleteMpaConfigurationCommandInput - {@link DeleteMpaConfigurationCommandInput}
 * @returns {@link DeleteMpaConfigurationCommandOutput}
 * @see {@link DeleteMpaConfigurationCommandInput} for command's `input` shape.
 * @see {@link DeleteMpaConfigurationCommandOutput} for command's `response` shape.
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
export class DeleteMpaConfigurationCommand extends command<DeleteMpaConfigurationCommandInput, DeleteMpaConfigurationCommandOutput>(
  _ep0,
  _mw0,
  "DeleteMpaConfiguration",
  DeleteMpaConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteMpaConfigurationRequest;
      output: DeleteMpaConfigurationResponse;
    };
    sdk: {
      input: DeleteMpaConfigurationCommandInput;
      output: DeleteMpaConfigurationCommandOutput;
    };
  };
}
