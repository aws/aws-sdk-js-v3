// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { EnableRegionRequest } from "../models/models_0";
import { EnableRegion$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link EnableRegionCommand}.
 */
export interface EnableRegionCommandInput extends EnableRegionRequest {}
/**
 * @public
 *
 * The output of {@link EnableRegionCommand}.
 */
export interface EnableRegionCommandOutput extends __MetadataBearer {}

/**
 * Enables (opts-in) a particular Region for an account.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AccountClient, EnableRegionCommand } from "@aws-sdk/client-account"; // ES Modules import
 * // const { AccountClient, EnableRegionCommand } = require("@aws-sdk/client-account"); // CommonJS import
 * // import type { AccountClientConfig } from "@aws-sdk/client-account";
 * const config = {}; // type is AccountClientConfig
 * const client = new AccountClient(config);
 * const input = { // EnableRegionRequest
 *   AccountId: "STRING_VALUE",
 *   RegionName: "STRING_VALUE", // required
 * };
 * const command = new EnableRegionCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param EnableRegionCommandInput - {@link EnableRegionCommandInput}
 * @returns {@link EnableRegionCommandOutput}
 * @see {@link EnableRegionCommandInput} for command's `input` shape.
 * @see {@link EnableRegionCommandOutput} for command's `response` shape.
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
export class EnableRegionCommand extends command<EnableRegionCommandInput, EnableRegionCommandOutput>(
  _ep0,
  _mw0,
  "EnableRegion",
  EnableRegion$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: EnableRegionRequest;
      output: {};
    };
    sdk: {
      input: EnableRegionCommandInput;
      output: EnableRegionCommandOutput;
    };
  };
}
