// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutMpaConfigurationRequest, PutMpaConfigurationResponse } from "../models/models_0";
import { PutMpaConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutMpaConfigurationCommand}.
 */
export interface PutMpaConfigurationCommandInput extends PutMpaConfigurationRequest {}
/**
 * @public
 *
 * The output of {@link PutMpaConfigurationCommand}.
 */
export interface PutMpaConfigurationCommandOutput extends PutMpaConfigurationResponse, __MetadataBearer {}

/**
 * Enables multi-party approval for the calling management account, or changes its approval team. The operation starts the required
 * approval sessions and returns an HTTP 202 response. The change takes effect only after every session is approved.
 *
 * To enable multi-party approval, the new team must approve. To change the team, both the new team and the currently associated team must
 * approve.
 *
 * Each approval session lasts 24 hours. If a session is rejected or expires, the configuration doesn't change. The account can have only
 * one pending configuration request at a time.
 *
 * When multi-party approval isn't yet enabled, the request must come from the root user of the management account.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AccountClient, PutMpaConfigurationCommand } from "@aws-sdk/client-account"; // ES Modules import
 * // const { AccountClient, PutMpaConfigurationCommand } = require("@aws-sdk/client-account"); // CommonJS import
 * // import type { AccountClientConfig } from "@aws-sdk/client-account";
 * const config = {}; // type is AccountClientConfig
 * const client = new AccountClient(config);
 * const input = { // PutMpaConfigurationRequest
 *   MpaApprovalTeamArn: "STRING_VALUE", // required
 *   ProtectedActionsVersion: "STRING_VALUE", // required
 *   ClientToken: "STRING_VALUE",
 *   RequesterComment: "STRING_VALUE",
 * };
 * const command = new PutMpaConfigurationCommand(input);
 * const response = await client.send(command);
 * // { // PutMpaConfigurationResponse
 * //   CurrentTeamSessionArn: "STRING_VALUE",
 * //   NewTeamSessionArn: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param PutMpaConfigurationCommandInput - {@link PutMpaConfigurationCommandInput}
 * @returns {@link PutMpaConfigurationCommandOutput}
 * @see {@link PutMpaConfigurationCommandInput} for command's `input` shape.
 * @see {@link PutMpaConfigurationCommandOutput} for command's `response` shape.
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
export class PutMpaConfigurationCommand extends command<PutMpaConfigurationCommandInput, PutMpaConfigurationCommandOutput>(
  _ep0,
  _mw0,
  "PutMpaConfiguration",
  PutMpaConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutMpaConfigurationRequest;
      output: PutMpaConfigurationResponse;
    };
    sdk: {
      input: PutMpaConfigurationCommandInput;
      output: PutMpaConfigurationCommandOutput;
    };
  };
}
