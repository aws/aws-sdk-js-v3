// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListKeysInput, ListKeysOutput } from "../models/models_0";
import { ListKeys$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListKeysCommand}.
 */
export interface ListKeysCommandInput extends ListKeysInput {}
/**
 * @public
 *
 * The output of {@link ListKeysCommand}.
 */
export interface ListKeysCommandOutput extends ListKeysOutput, __MetadataBearer {}

/**
 * <p>Lists the keys in the caller's Amazon Web Services account and Amazon Web Services Region. You can filter the list of keys.</p> <p>This is a paginated operation, which means that each response might contain only a subset of all the keys. When the response contains only a subset of keys, it includes a <code>NextToken</code> value. Use this value in a subsequent <code>ListKeys</code> request to get more keys. When you receive a response with no NextToken (or an empty or null value), that means there are no more keys to get.</p> <p> <b>Cross-account use:</b> This operation can't be used across different Amazon Web Services accounts.</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/payment-cryptography/latest/APIReference/API_CreateKey.html">CreateKey</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/payment-cryptography/latest/APIReference/API_DeleteKey.html">DeleteKey</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/payment-cryptography/latest/APIReference/API_GetKey.html">GetKey</a> </p> </li> </ul>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { PaymentCryptographyClient, ListKeysCommand } from "@aws-sdk/client-payment-cryptography"; // ES Modules import
 * // const { PaymentCryptographyClient, ListKeysCommand } = require("@aws-sdk/client-payment-cryptography"); // CommonJS import
 * // import type { PaymentCryptographyClientConfig } from "@aws-sdk/client-payment-cryptography";
 * const config = {}; // type is PaymentCryptographyClientConfig
 * const client = new PaymentCryptographyClient(config);
 * const input = { // ListKeysInput
 *   KeyState: "CREATE_IN_PROGRESS" || "CREATE_COMPLETE" || "DELETE_PENDING" || "DELETE_COMPLETE",
 *   NextToken: "STRING_VALUE",
 *   MaxResults: Number("int"),
 * };
 * const command = new ListKeysCommand(input);
 * const response = await client.send(command);
 * // { // ListKeysOutput
 * //   Keys: [ // KeySummaryList // required
 * //     { // KeySummary
 * //       KeyArn: "STRING_VALUE", // required
 * //       KeyState: "CREATE_IN_PROGRESS" || "CREATE_COMPLETE" || "DELETE_PENDING" || "DELETE_COMPLETE", // required
 * //       KeyAttributes: { // KeyAttributes
 * //         KeyUsage: "TR31_B0_BASE_DERIVATION_KEY" || "TR31_C0_CARD_VERIFICATION_KEY" || "TR31_D0_SYMMETRIC_DATA_ENCRYPTION_KEY" || "TR31_D1_ASYMMETRIC_KEY_FOR_DATA_ENCRYPTION" || "TR31_E0_EMV_MKEY_APP_CRYPTOGRAMS" || "TR31_E1_EMV_MKEY_CONFIDENTIALITY" || "TR31_E2_EMV_MKEY_INTEGRITY" || "TR31_E4_EMV_MKEY_DYNAMIC_NUMBERS" || "TR31_E5_EMV_MKEY_CARD_PERSONALIZATION" || "TR31_E6_EMV_MKEY_OTHER" || "TR31_K0_KEY_ENCRYPTION_KEY" || "TR31_K1_KEY_BLOCK_PROTECTION_KEY" || "TR31_K3_ASYMMETRIC_KEY_FOR_KEY_AGREEMENT" || "TR31_M0_ISO_16609_MAC_KEY" || "TR31_M3_ISO_9797_3_MAC_KEY" || "TR31_M1_ISO_9797_1_MAC_KEY" || "TR31_M6_ISO_9797_5_CMAC_KEY" || "TR31_M7_HMAC_KEY" || "TR31_P0_PIN_ENCRYPTION_KEY" || "TR31_P1_PIN_GENERATION_KEY" || "TR31_S0_ASYMMETRIC_KEY_FOR_DIGITAL_SIGNATURE" || "TR31_V1_IBM3624_PIN_VERIFICATION_KEY" || "TR31_V2_VISA_PIN_VERIFICATION_KEY" || "TR31_K2_TR34_ASYMMETRIC_KEY" || "TR31_11_ZKA_MASTER_KEY", // required
 * //         KeyClass: "SYMMETRIC_KEY" || "ASYMMETRIC_KEY_PAIR" || "PRIVATE_KEY" || "PUBLIC_KEY", // required
 * //         KeyAlgorithm: "TDES_2KEY" || "TDES_3KEY" || "AES_128" || "AES_192" || "AES_256" || "HMAC_SHA256" || "HMAC_SHA384" || "HMAC_SHA512" || "HMAC_SHA224" || "RSA_2048" || "RSA_3072" || "RSA_4096" || "ECC_NIST_P256" || "ECC_NIST_P384" || "ECC_NIST_P521", // required
 * //         KeyModesOfUse: { // KeyModesOfUse
 * //           Encrypt: true || false,
 * //           Decrypt: true || false,
 * //           Wrap: true || false,
 * //           Unwrap: true || false,
 * //           Generate: true || false,
 * //           Sign: true || false,
 * //           Verify: true || false,
 * //           DeriveKey: true || false,
 * //           NoRestrictions: true || false,
 * //         },
 * //       },
 * //       KeyCheckValue: "STRING_VALUE", // required
 * //       Exportable: true || false, // required
 * //       Enabled: true || false, // required
 * //       MultiRegionKeyType: "PRIMARY" || "REPLICA",
 * //       PrimaryRegion: "STRING_VALUE",
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListKeysCommandInput - {@link ListKeysCommandInput}
 * @returns {@link ListKeysCommandOutput}
 * @see {@link ListKeysCommandInput} for command's `input` shape.
 * @see {@link ListKeysCommandOutput} for command's `response` shape.
 * @see {@link PaymentCryptographyClientResolvedConfig | config} for PaymentCryptographyClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action.</p> <p>This exception is thrown when the caller lacks the necessary IAM permissions to perform the requested operation. Verify that your IAM policy includes the required permissions for the specific Amazon Web Services Payment Cryptography action you're attempting.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request processing has failed because of an unknown error, exception, or failure.</p> <p>This indicates a server-side error within the Amazon Web Services Payment Cryptography service. If this error persists, contact support for assistance.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The request was denied due to resource not found.</p> <p>The specified key, alias, or other resource does not exist in your account or region. Verify that the resource identifier is correct and that the resource exists in the expected region.</p>
 *
 * @throws {@link ServiceUnavailableException} (server fault)
 *  <p>The service cannot complete the request.</p> <p>The Amazon Web Services Payment Cryptography service is temporarily unavailable. This is typically a temporary condition - retry your request after a brief delay.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied due to request throttling.</p> <p>You have exceeded the rate limits for Amazon Web Services Payment Cryptography API calls. Implement exponential backoff and retry logic in your application to handle throttling gracefully.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request was denied due to an invalid request error.</p> <p>One or more parameters in your request are invalid. Check the parameter values, formats, and constraints specified in the API documentation.</p>
 *
 * @throws {@link PaymentCryptographyServiceException}
 * <p>Base exception class for all service exceptions from PaymentCryptography service.</p>
 *
 *
 * @public
 */
export class ListKeysCommand extends command<ListKeysCommandInput, ListKeysCommandOutput>(
  _ep0,
  _mw0,
  "ListKeys",
  ListKeys$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListKeysInput;
      output: ListKeysOutput;
    };
    sdk: {
      input: ListKeysCommandInput;
      output: ListKeysCommandOutput;
    };
  };
}
