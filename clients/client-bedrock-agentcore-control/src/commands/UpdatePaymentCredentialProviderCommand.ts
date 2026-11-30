// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  UpdatePaymentCredentialProviderRequest,
  UpdatePaymentCredentialProviderResponse,
} from "../models/models_2";
import { UpdatePaymentCredentialProvider$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdatePaymentCredentialProviderCommand}.
 */
export interface UpdatePaymentCredentialProviderCommandInput extends UpdatePaymentCredentialProviderRequest {}
/**
 * @public
 *
 * The output of {@link UpdatePaymentCredentialProviderCommand}.
 */
export interface UpdatePaymentCredentialProviderCommandOutput extends UpdatePaymentCredentialProviderResponse, __MetadataBearer {}

/**
 * <p>Updates an existing payment credential provider with new authentication credentials.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BedrockAgentCoreControlClient, UpdatePaymentCredentialProviderCommand } from "@aws-sdk/client-bedrock-agentcore-control"; // ES Modules import
 * // const { BedrockAgentCoreControlClient, UpdatePaymentCredentialProviderCommand } = require("@aws-sdk/client-bedrock-agentcore-control"); // CommonJS import
 * // import type { BedrockAgentCoreControlClientConfig } from "@aws-sdk/client-bedrock-agentcore-control";
 * const config = {}; // type is BedrockAgentCoreControlClientConfig
 * const client = new BedrockAgentCoreControlClient(config);
 * const input = { // UpdatePaymentCredentialProviderRequest
 *   name: "STRING_VALUE", // required
 *   credentialProviderVendor: "CoinbaseCDP" || "StripePrivy" || "Stripe" || "PayPal" || "AmazonPay", // required
 *   providerConfigurationInput: { // PaymentProviderConfigurationInput Union: only one key present
 *     coinbaseCdpConfiguration: { // CoinbaseCdpConfigurationInput
 *       apiKeyId: "STRING_VALUE", // required
 *       apiKeySecret: "STRING_VALUE",
 *       apiKeySecretSource: "MANAGED" || "EXTERNAL",
 *       apiKeySecretConfig: { // SecretReference
 *         secretId: "STRING_VALUE", // required
 *         jsonKey: "STRING_VALUE", // required
 *       },
 *       walletSecret: "STRING_VALUE",
 *       walletSecretSource: "MANAGED" || "EXTERNAL",
 *       walletSecretConfig: {
 *         secretId: "STRING_VALUE", // required
 *         jsonKey: "STRING_VALUE", // required
 *       },
 *     },
 *     stripePrivyConfiguration: { // StripePrivyConfigurationInput
 *       appId: "STRING_VALUE", // required
 *       appSecret: "STRING_VALUE",
 *       appSecretSource: "MANAGED" || "EXTERNAL",
 *       appSecretConfig: {
 *         secretId: "STRING_VALUE", // required
 *         jsonKey: "STRING_VALUE", // required
 *       },
 *       authorizationPrivateKey: "STRING_VALUE",
 *       authorizationPrivateKeySource: "MANAGED" || "EXTERNAL",
 *       authorizationPrivateKeyConfig: {
 *         secretId: "STRING_VALUE", // required
 *         jsonKey: "STRING_VALUE", // required
 *       },
 *       authorizationId: "STRING_VALUE", // required
 *     },
 *     stripeConfiguration: { // StripeConfigurationInput
 *       restrictedKey: "STRING_VALUE",
 *       restrictedKeySource: "MANAGED" || "EXTERNAL",
 *       restrictedKeyConfig: {
 *         secretId: "STRING_VALUE", // required
 *         jsonKey: "STRING_VALUE", // required
 *       },
 *       publishableKey: "STRING_VALUE",
 *     },
 *     payPalConfiguration: { // PayPalConfigurationInput
 *       clientId: "STRING_VALUE", // required
 *       clientSecret: "STRING_VALUE",
 *       clientSecretSource: "MANAGED" || "EXTERNAL",
 *       clientSecretConfig: "<SecretReference>",
 *       environment: "LIVE" || "SANDBOX", // required
 *     },
 *     amazonPayConfiguration: { // AmazonPayConfigurationInput
 *       merchantId: "STRING_VALUE", // required
 *       storeId: "STRING_VALUE", // required
 *       authorizationToken: "STRING_VALUE",
 *       authorizationTokenSource: "MANAGED" || "EXTERNAL",
 *       authorizationTokenConfig: "<SecretReference>",
 *       environment: "LIVE" || "SANDBOX", // required
 *       amazonPayRegion: "NA" || "EU", // required
 *     },
 *   },
 * };
 * const command = new UpdatePaymentCredentialProviderCommand(input);
 * const response = await client.send(command);
 * // { // UpdatePaymentCredentialProviderResponse
 * //   name: "STRING_VALUE", // required
 * //   credentialProviderVendor: "CoinbaseCDP" || "StripePrivy" || "Stripe" || "PayPal" || "AmazonPay", // required
 * //   credentialProviderArn: "STRING_VALUE", // required
 * //   providerConfigurationOutput: { // PaymentProviderConfigurationOutput Union: only one key present
 * //     coinbaseCdpConfiguration: { // CoinbaseCdpConfigurationOutput
 * //       apiKeyId: "STRING_VALUE", // required
 * //       apiKeySecretArn: { // Secret
 * //         secretArn: "STRING_VALUE", // required
 * //       },
 * //       apiKeySecretJsonKey: "STRING_VALUE",
 * //       apiKeySecretSource: "MANAGED" || "EXTERNAL",
 * //       walletSecretArn: {
 * //         secretArn: "STRING_VALUE", // required
 * //       },
 * //       walletSecretJsonKey: "STRING_VALUE",
 * //       walletSecretSource: "MANAGED" || "EXTERNAL",
 * //     },
 * //     stripePrivyConfiguration: { // StripePrivyConfigurationOutput
 * //       appId: "STRING_VALUE", // required
 * //       appSecretArn: {
 * //         secretArn: "STRING_VALUE", // required
 * //       },
 * //       appSecretJsonKey: "STRING_VALUE",
 * //       appSecretSource: "MANAGED" || "EXTERNAL",
 * //       authorizationPrivateKeyArn: {
 * //         secretArn: "STRING_VALUE", // required
 * //       },
 * //       authorizationPrivateKeyJsonKey: "STRING_VALUE",
 * //       authorizationPrivateKeySource: "MANAGED" || "EXTERNAL",
 * //       authorizationId: "STRING_VALUE", // required
 * //     },
 * //     stripeConfiguration: { // StripeConfigurationOutput
 * //       restrictedKeyArn: {
 * //         secretArn: "STRING_VALUE", // required
 * //       },
 * //       restrictedKeyJsonKey: "STRING_VALUE",
 * //       restrictedKeySource: "MANAGED" || "EXTERNAL",
 * //       connectedAccountId: "STRING_VALUE",
 * //       publishableKey: "STRING_VALUE",
 * //     },
 * //     payPalConfiguration: { // PayPalConfigurationOutput
 * //       clientId: "STRING_VALUE", // required
 * //       clientSecretArn: "<Secret>", // required
 * //       clientSecretJsonKey: "STRING_VALUE",
 * //       clientSecretSource: "MANAGED" || "EXTERNAL",
 * //       environment: "LIVE" || "SANDBOX", // required
 * //     },
 * //     amazonPayConfiguration: { // AmazonPayConfigurationOutput
 * //       merchantId: "STRING_VALUE", // required
 * //       storeId: "STRING_VALUE", // required
 * //       authorizationTokenArn: "<Secret>", // required
 * //       authorizationTokenJsonKey: "STRING_VALUE",
 * //       authorizationTokenSource: "MANAGED" || "EXTERNAL",
 * //       environment: "LIVE" || "SANDBOX", // required
 * //       amazonPayRegion: "NA" || "EU",
 * //     },
 * //   },
 * //   createdTime: new Date("TIMESTAMP"), // required
 * //   lastUpdatedTime: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param UpdatePaymentCredentialProviderCommandInput - {@link UpdatePaymentCredentialProviderCommandInput}
 * @returns {@link UpdatePaymentCredentialProviderCommandOutput}
 * @see {@link UpdatePaymentCredentialProviderCommandInput} for command's `input` shape.
 * @see {@link UpdatePaymentCredentialProviderCommandOutput} for command's `response` shape.
 * @see {@link BedrockAgentCoreControlClientResolvedConfig | config} for BedrockAgentCoreControlClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>This exception is thrown when a request is denied per access permissions</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>This exception is thrown when there is a conflict performing an operation</p>
 *
 * @throws {@link DecryptionFailure} (client fault)
 *  <p>Exception thrown when decryption of a secret fails.</p>
 *
 * @throws {@link EncryptionFailure} (client fault)
 *  <p>Exception thrown when encryption of a secret fails.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>This exception is thrown if there was an unexpected error during processing of request</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>This exception is thrown when a resource referenced by the operation does not exist</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>This exception is thrown when a request is made beyond the service quota</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>This exception is thrown when the number of requests exceeds the limit</p>
 *
 * @throws {@link UnauthorizedException} (client fault)
 *  <p>This exception is thrown when the JWT bearer token is invalid or not found for OAuth bearer token based access</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The input fails to satisfy the constraints specified by the service.</p>
 *
 * @throws {@link BedrockAgentCoreControlServiceException}
 * <p>Base exception class for all service exceptions from BedrockAgentCoreControl service.</p>
 *
 *
 * @public
 */
export class UpdatePaymentCredentialProviderCommand extends command<UpdatePaymentCredentialProviderCommandInput, UpdatePaymentCredentialProviderCommandOutput>(
  _ep0,
  _mw0,
  "UpdatePaymentCredentialProvider",
  UpdatePaymentCredentialProvider$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdatePaymentCredentialProviderRequest;
      output: UpdatePaymentCredentialProviderResponse;
    };
    sdk: {
      input: UpdatePaymentCredentialProviderCommandInput;
      output: UpdatePaymentCredentialProviderCommandOutput;
    };
  };
}
