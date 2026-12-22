// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutContactInformationRequest } from "../models/models_0";
import { PutContactInformation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutContactInformationCommand}.
 */
export interface PutContactInformationCommandInput extends PutContactInformationRequest {}
/**
 * @public
 *
 * The output of {@link PutContactInformationCommand}.
 */
export interface PutContactInformationCommandOutput extends __MetadataBearer {}

/**
 * Updates the primary contact information of an Amazon Web Services account.
 *
 * Changing the phone number doesn't send a verification code. To verify the new phone number, call SendPhoneNumberVerification.
 *
 * For complete details about how to use the primary contact operations, see [Update the primary contact for your Amazon Web Services
 * account](https://docs.aws.amazon.com/accounts/latest/reference/manage-acct-update-contact-primary.html).
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AccountClient, PutContactInformationCommand } from "@aws-sdk/client-account"; // ES Modules import
 * // const { AccountClient, PutContactInformationCommand } = require("@aws-sdk/client-account"); // CommonJS import
 * // import type { AccountClientConfig } from "@aws-sdk/client-account";
 * const config = {}; // type is AccountClientConfig
 * const client = new AccountClient(config);
 * const input = { // PutContactInformationRequest
 *   ContactInformation: { // ContactInformation
 *     FullName: "STRING_VALUE", // required
 *     AddressLine1: "STRING_VALUE", // required
 *     AddressLine2: "STRING_VALUE",
 *     AddressLine3: "STRING_VALUE",
 *     City: "STRING_VALUE", // required
 *     StateOrRegion: "STRING_VALUE",
 *     DistrictOrCounty: "STRING_VALUE",
 *     PostalCode: "STRING_VALUE", // required
 *     CountryCode: "STRING_VALUE", // required
 *     PhoneNumber: "STRING_VALUE", // required
 *     CompanyName: "STRING_VALUE",
 *     WebsiteUrl: "STRING_VALUE",
 *   },
 *   AccountId: "STRING_VALUE",
 * };
 * const command = new PutContactInformationCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param PutContactInformationCommandInput - {@link PutContactInformationCommandInput}
 * @returns {@link PutContactInformationCommandOutput}
 * @see {@link PutContactInformationCommandInput} for command's `input` shape.
 * @see {@link PutContactInformationCommandOutput} for command's `response` shape.
 * @see {@link AccountClientResolvedConfig | config} for AccountClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * The operation failed because the calling identity doesn't have the minimum required permissions.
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
export class PutContactInformationCommand extends command<PutContactInformationCommandInput, PutContactInformationCommandOutput>(
  _ep0,
  _mw0,
  "PutContactInformation",
  PutContactInformation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutContactInformationRequest;
      output: {};
    };
    sdk: {
      input: PutContactInformationCommandInput;
      output: PutContactInformationCommandOutput;
    };
  };
}
