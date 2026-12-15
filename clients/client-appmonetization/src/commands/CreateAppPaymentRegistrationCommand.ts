// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateAppPaymentRegistrationRequest, CreateAppPaymentRegistrationResponse } from "../models/models_0";
import { CreateAppPaymentRegistration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateAppPaymentRegistrationCommand}.
 */
export interface CreateAppPaymentRegistrationCommandInput extends CreateAppPaymentRegistrationRequest {}
/**
 * @public
 *
 * The output of {@link CreateAppPaymentRegistrationCommand}.
 */
export interface CreateAppPaymentRegistrationCommandOutput extends CreateAppPaymentRegistrationResponse, __MetadataBearer {}

/**
 * Creates a hosted URL that an app owner uses to register payment and tax details.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, CreateAppPaymentRegistrationCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, CreateAppPaymentRegistrationCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // CreateAppPaymentRegistrationRequest
 *   appId: "STRING_VALUE", // required
 *   legalName: "STRING_VALUE",
 *   developerAddress: { // DeveloperAddress
 *     street1: "STRING_VALUE", // required
 *     street2: "STRING_VALUE",
 *     city: "STRING_VALUE", // required
 *     state: "STRING_VALUE", // required
 *     postalCode: "STRING_VALUE", // required
 *     country: "STRING_VALUE", // required
 *   },
 *   taxRegistrationNumber: "STRING_VALUE",
 *   businessType: "INDIVIDUAL" || "REGISTERED_BUSINESS",
 *   email: "STRING_VALUE",
 *   supportEmail: "STRING_VALUE",
 *   displayName: "STRING_VALUE",
 *   supportPhone: "STRING_VALUE",
 *   invoiceLogo: new Uint8Array(), // e.g. Buffer.from("") or new TextEncoder().encode("")
 *   taxRegistrations: [ // TaxRegistrationList
 *     { // TaxRegistration
 *       countryCode: "STRING_VALUE", // required
 *       state: "STRING_VALUE",
 *       collectionType: "STRING_VALUE", // required
 *       registrationType: "SALES_USE" || "RETAIL_DELIVERY_FEE" || "VAT" || "VAT_OSS" || "VAT_IOSS" || "GST" || "FEDERAL_EIN" || "CPF" || "CNPJ" || "SST" || "TIN" || "NIP" || "NPWP" || "NCID",
 *       registrationId: "STRING_VALUE",
 *       locality: "STRING_VALUE",
 *     },
 *   ],
 *   returnUrl: "STRING_VALUE", // required
 *   refreshUrl: "STRING_VALUE", // required
 *   clientToken: "STRING_VALUE",
 *   scope: "sandbox" || "live", // required
 * };
 * const command = new CreateAppPaymentRegistrationCommand(input);
 * const response = await client.send(command);
 * // { // CreateAppPaymentRegistrationResponse
 * //   registrationUrl: "STRING_VALUE", // required
 * //   expiresAt: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param CreateAppPaymentRegistrationCommandInput - {@link CreateAppPaymentRegistrationCommandInput}
 * @returns {@link CreateAppPaymentRegistrationCommandOutput}
 * @see {@link CreateAppPaymentRegistrationCommandInput} for command's `input` shape.
 * @see {@link CreateAppPaymentRegistrationCommandOutput} for command's `response` shape.
 * @see {@link AppMonetizationClientResolvedConfig | config} for AppMonetizationClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller does not have sufficient permission to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *  The request conflicts with the current state of the resource, such as a duplicate identifier or a version mismatch. Retrieve the current state of the resource and retry the request.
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
export class CreateAppPaymentRegistrationCommand extends command<CreateAppPaymentRegistrationCommandInput, CreateAppPaymentRegistrationCommandOutput>(
  _ep0,
  _mw0,
  "CreateAppPaymentRegistration",
  CreateAppPaymentRegistration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateAppPaymentRegistrationRequest;
      output: CreateAppPaymentRegistrationResponse;
    };
    sdk: {
      input: CreateAppPaymentRegistrationCommandInput;
      output: CreateAppPaymentRegistrationCommandOutput;
    };
  };
}
