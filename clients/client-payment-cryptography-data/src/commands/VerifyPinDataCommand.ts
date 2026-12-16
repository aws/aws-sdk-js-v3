// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { VerifyPinDataInput, VerifyPinDataOutput } from "../models/models_0";
import { VerifyPinData$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link VerifyPinDataCommand}.
 */
export interface VerifyPinDataCommandInput extends VerifyPinDataInput {}
/**
 * @public
 *
 * The output of {@link VerifyPinDataCommand}.
 */
export interface VerifyPinDataCommandOutput extends VerifyPinDataOutput, __MetadataBearer {}

/**
 * Verifies pin-related data such as PIN and PIN Offset using algorithms including VISA PVV, IBM3624, and stored PIN block comparison. For
 * more information, see [Verify PIN data](https://docs.aws.amazon.com/payment-cryptography/latest/userguide/verify-pin-data.html) in
 * the *Amazon Web Services Payment Cryptography User Guide*.
 *
 * A card holder PIN data is never transmitted in clear to or from Amazon Web Services Payment Cryptography. For VISA PVV and IBM3624
 * methods, this operation uses a PIN Verification Key (PVK) for PIN or PIN Offset verification and a PIN Encryption Key (PEK) to decrypt
 * the incoming `EncryptedPinBlock`. For the stored PIN block comparison method, both keys are PIN Encryption Keys (PEKs), and Amazon Web
 * Services Payment Cryptography compares the PIN in the incoming `EncryptedPinBlock` with the PIN in the stored encrypted PIN block.
 *
 * For information about valid keys for this operation, see [Understanding key
 * attributes](https://docs.aws.amazon.com/payment-cryptography/latest/userguide/keys-validattributes.html) and [Key types for specific
 * data operations](https://docs.aws.amazon.com/payment-cryptography/latest/userguide/crypto-ops-validkeys-ops.html) in the *Amazon Web
 * Services Payment Cryptography User Guide*.
 *
 * **Cross-account use**: This operation supports cross-account use when the key has a resource-based policy that grants access. For more
 * information, see [Resource-based
 * policies](https://docs.aws.amazon.com/payment-cryptography/latest/userguide/security_iam_resource-based-policies.html).
 *
 * **Related operations:**
 *
 * - GeneratePinData
 * - TranslatePinData
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { PaymentCryptographyDataClient, VerifyPinDataCommand } from "@aws-sdk/client-payment-cryptography-data"; // ES Modules import
 * // const { PaymentCryptographyDataClient, VerifyPinDataCommand } = require("@aws-sdk/client-payment-cryptography-data"); // CommonJS import
 * // import type { PaymentCryptographyDataClientConfig } from "@aws-sdk/client-payment-cryptography-data";
 * const config = {}; // type is PaymentCryptographyDataClientConfig
 * const client = new PaymentCryptographyDataClient(config);
 * const input = { // VerifyPinDataInput
 *   VerificationKeyIdentifier: "STRING_VALUE", // required
 *   EncryptionKeyIdentifier: "STRING_VALUE", // required
 *   VerificationAttributes: { // PinVerificationAttributes Union: only one key present
 *     VisaPin: { // VisaPinVerification
 *       PinVerificationKeyIndex: Number("int"), // required
 *       VerificationValue: "STRING_VALUE", // required
 *     },
 *     Ibm3624Pin: { // Ibm3624PinVerification
 *       DecimalizationTable: "STRING_VALUE", // required
 *       PinValidationDataPadCharacter: "STRING_VALUE", // required
 *       PinValidationData: "STRING_VALUE", // required
 *       PinOffset: "STRING_VALUE", // required
 *     },
 *     StoredPinBlock: { // StoredPinBlockVerification
 *       EncryptedPinBlock: "STRING_VALUE", // required
 *       PinBlockFormat: "ISO_FORMAT_0" || "ISO_FORMAT_1" || "ISO_FORMAT_3" || "ISO_FORMAT_4", // required
 *     },
 *   },
 *   EncryptedPinBlock: "STRING_VALUE", // required
 *   PrimaryAccountNumber: "STRING_VALUE",
 *   PinBlockFormat: "ISO_FORMAT_0" || "ISO_FORMAT_1" || "ISO_FORMAT_3" || "ISO_FORMAT_4", // required
 *   PinDataLength: Number("int"),
 *   DukptAttributes: { // DukptAttributes
 *     KeySerialNumber: "STRING_VALUE", // required
 *     DukptDerivationType: "TDES_2KEY" || "TDES_3KEY" || "AES_128" || "AES_192" || "AES_256", // required
 *   },
 *   EncryptionWrappedKey: { // WrappedKey
 *     WrappedKeyMaterial: { // WrappedKeyMaterial Union: only one key present
 *       Tr31KeyBlock: "STRING_VALUE",
 *       DiffieHellmanSymmetricKey: { // EcdhDerivationAttributes
 *         CertificateAuthorityPublicKeyIdentifier: "STRING_VALUE", // required
 *         PublicKeyCertificate: "STRING_VALUE", // required
 *         KeyAlgorithm: "TDES_2KEY" || "TDES_3KEY" || "AES_128" || "AES_192" || "AES_256" || "HMAC_SHA256" || "HMAC_SHA384" || "HMAC_SHA512" || "HMAC_SHA224", // required
 *         KeyDerivationFunction: "NIST_SP800" || "ANSI_X963", // required
 *         KeyDerivationHashAlgorithm: "SHA_256" || "SHA_384" || "SHA_512", // required
 *         SharedInformation: "STRING_VALUE", // required
 *       },
 *     },
 *     KeyCheckValueAlgorithm: "CMAC" || "ANSI_X9_24" || "HMAC" || "SHA_1",
 *   },
 * };
 * const command = new VerifyPinDataCommand(input);
 * const response = await client.send(command);
 * // { // VerifyPinDataOutput
 * //   VerificationKeyArn: "STRING_VALUE", // required
 * //   VerificationKeyCheckValue: "STRING_VALUE", // required
 * //   EncryptionKeyArn: "STRING_VALUE", // required
 * //   EncryptionKeyCheckValue: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param VerifyPinDataCommandInput - {@link VerifyPinDataCommandInput}
 * @returns {@link VerifyPinDataCommandOutput}
 * @see {@link VerifyPinDataCommandInput} for command's `input` shape.
 * @see {@link VerifyPinDataCommandOutput} for command's `response` shape.
 * @see {@link PaymentCryptographyDataClientResolvedConfig | config} for PaymentCryptographyDataClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient access to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * The request processing has failed because of an unknown error, exception, or failure.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The request was denied due to an invalid resource error.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied due to request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request was denied due to an invalid request error.
 *
 * @throws {@link VerificationFailedException} (client fault)
 *
 * This request failed verification.
 *
 * @throws {@link PaymentCryptographyDataServiceException}
 *
 * Base exception class for all service exceptions from PaymentCryptographyData service.
 *
 * @public
 */
export class VerifyPinDataCommand extends command<VerifyPinDataCommandInput, VerifyPinDataCommandOutput>(
  _ep0,
  _mw0,
  "VerifyPinData",
  VerifyPinData$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: VerifyPinDataInput;
      output: VerifyPinDataOutput;
    };
    sdk: {
      input: VerifyPinDataCommandInput;
      output: VerifyPinDataCommandOutput;
    };
  };
}
