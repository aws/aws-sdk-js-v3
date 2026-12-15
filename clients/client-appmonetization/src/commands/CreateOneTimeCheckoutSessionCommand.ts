// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateOneTimeCheckoutSessionRequest, CreateOneTimeCheckoutSessionResponse } from "../models/models_0";
import { CreateOneTimeCheckoutSession$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateOneTimeCheckoutSessionCommand}.
 */
export interface CreateOneTimeCheckoutSessionCommandInput extends CreateOneTimeCheckoutSessionRequest {}
/**
 * @public
 *
 * The output of {@link CreateOneTimeCheckoutSessionCommand}.
 */
export interface CreateOneTimeCheckoutSessionCommandOutput extends CreateOneTimeCheckoutSessionResponse, __MetadataBearer {}

/**
 * Creates a checkout session for a one-time purchase of usage packs or add-ons against the
 * user's current subscription, or against the app when the user has no subscription. A
 * one-time purchase always requires payment, so the response returns a checkout URL and a
 * checkout session identifier. To subscribe a user to
 * a plan or change the user's plan, use CreateSubscriptionCheckoutSession.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, CreateOneTimeCheckoutSessionCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, CreateOneTimeCheckoutSessionCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // CreateOneTimeCheckoutSessionRequest
 *   appId: "STRING_VALUE", // required
 *   userId: "STRING_VALUE", // required
 *   items: [ // CheckoutItemList // required
 *     { // CheckoutItem
 *       oneTimePriceId: "STRING_VALUE", // required
 *       quantity: Number("int"),
 *     },
 *   ],
 *   returnUrl: "STRING_VALUE", // required
 *   clientToken: "STRING_VALUE",
 *   scope: "sandbox" || "live", // required
 * };
 * const command = new CreateOneTimeCheckoutSessionCommand(input);
 * const response = await client.send(command);
 * // { // CreateOneTimeCheckoutSessionResponse
 * //   checkoutUrl: "STRING_VALUE", // required
 * //   expiresAt: new Date("TIMESTAMP"), // required
 * //   checkoutSessionId: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param CreateOneTimeCheckoutSessionCommandInput - {@link CreateOneTimeCheckoutSessionCommandInput}
 * @returns {@link CreateOneTimeCheckoutSessionCommandOutput}
 * @see {@link CreateOneTimeCheckoutSessionCommandInput} for command's `input` shape.
 * @see {@link CreateOneTimeCheckoutSessionCommandOutput} for command's `response` shape.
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
 * @throws {@link ServiceUnavailableException} (server fault)
 *  The service is temporarily unavailable. Retry the request after the time in
 * retryAfterSeconds.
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
export class CreateOneTimeCheckoutSessionCommand extends command<CreateOneTimeCheckoutSessionCommandInput, CreateOneTimeCheckoutSessionCommandOutput>(
  _ep0,
  _mw0,
  "CreateOneTimeCheckoutSession",
  CreateOneTimeCheckoutSession$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateOneTimeCheckoutSessionRequest;
      output: CreateOneTimeCheckoutSessionResponse;
    };
    sdk: {
      input: CreateOneTimeCheckoutSessionCommandInput;
      output: CreateOneTimeCheckoutSessionCommandOutput;
    };
  };
}
