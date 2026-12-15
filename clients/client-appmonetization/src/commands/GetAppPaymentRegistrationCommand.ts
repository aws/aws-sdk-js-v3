// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetAppPaymentRegistrationRequest, GetAppPaymentRegistrationResponse } from "../models/models_0";
import { GetAppPaymentRegistration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetAppPaymentRegistrationCommand}.
 */
export interface GetAppPaymentRegistrationCommandInput extends GetAppPaymentRegistrationRequest {}
/**
 * @public
 *
 * The output of {@link GetAppPaymentRegistrationCommand}.
 */
export interface GetAppPaymentRegistrationCommandOutput extends GetAppPaymentRegistrationResponse, __MetadataBearer {}

/**
 * Returns the current payment registration status and seller profile for an app.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, GetAppPaymentRegistrationCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, GetAppPaymentRegistrationCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // GetAppPaymentRegistrationRequest
 *   appId: "STRING_VALUE", // required
 *   scope: "sandbox" || "live", // required
 * };
 * const command = new GetAppPaymentRegistrationCommand(input);
 * const response = await client.send(command);
 * // { // GetAppPaymentRegistrationResponse
 * //   appPaymentRegistration: { // AppPaymentRegistration
 * //     appId: "STRING_VALUE", // required
 * //     status: "ACTIVE" || "PENDING" || "FAILED", // required
 * //     paymentRegistrationId: "STRING_VALUE",
 * //     paymentRegistrationStatus: "ACTIVE" || "PENDING" || "FAILED",
 * //     additionalAppEligibility: "ELIGIBLE" || "ONBOARDING_INCOMPLETE" || "IDENTITY_PENDING" || "REGISTRATION_FAILED",
 * //     legalName: "STRING_VALUE",
 * //     developerAddress: { // DeveloperAddress
 * //       street1: "STRING_VALUE", // required
 * //       street2: "STRING_VALUE",
 * //       city: "STRING_VALUE", // required
 * //       state: "STRING_VALUE", // required
 * //       postalCode: "STRING_VALUE", // required
 * //       country: "STRING_VALUE", // required
 * //     },
 * //     taxRegistrationNumber: "STRING_VALUE",
 * //     businessType: "INDIVIDUAL" || "REGISTERED_BUSINESS",
 * //     email: "STRING_VALUE",
 * //     supportEmail: "STRING_VALUE",
 * //     displayName: "STRING_VALUE",
 * //     supportPhone: "STRING_VALUE",
 * //     taxRegistrations: [ // TaxRegistrationList
 * //       { // TaxRegistration
 * //         countryCode: "STRING_VALUE", // required
 * //         state: "STRING_VALUE",
 * //         collectionType: "STRING_VALUE", // required
 * //         registrationType: "SALES_USE" || "RETAIL_DELIVERY_FEE" || "VAT" || "VAT_OSS" || "VAT_IOSS" || "GST" || "FEDERAL_EIN" || "CPF" || "CNPJ" || "SST" || "TIN" || "NIP" || "NPWP" || "NCID",
 * //         registrationId: "STRING_VALUE",
 * //         locality: "STRING_VALUE",
 * //       },
 * //     ],
 * //     createdAt: new Date("TIMESTAMP"),
 * //     updatedAt: new Date("TIMESTAMP"),
 * //   },
 * // };
 *
 * ```
 *
 * @param GetAppPaymentRegistrationCommandInput - {@link GetAppPaymentRegistrationCommandInput}
 * @returns {@link GetAppPaymentRegistrationCommandOutput}
 * @see {@link GetAppPaymentRegistrationCommandInput} for command's `input` shape.
 * @see {@link GetAppPaymentRegistrationCommandOutput} for command's `response` shape.
 * @see {@link AppMonetizationClientResolvedConfig | config} for AppMonetizationClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller does not have sufficient permission to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The referenced resource does not exist.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was denied due to request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *  The request failed input validation.
 *
 * @throws {@link AppMonetizationServiceException}
 * <p>Base exception class for all service exceptions from AppMonetization service.</p>
 *
 *
 * @public
 */
export class GetAppPaymentRegistrationCommand extends command<GetAppPaymentRegistrationCommandInput, GetAppPaymentRegistrationCommandOutput>(
  _ep0,
  _mw0,
  "GetAppPaymentRegistration",
  GetAppPaymentRegistration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetAppPaymentRegistrationRequest;
      output: GetAppPaymentRegistrationResponse;
    };
    sdk: {
      input: GetAppPaymentRegistrationCommandInput;
      output: GetAppPaymentRegistrationCommandOutput;
    };
  };
}
