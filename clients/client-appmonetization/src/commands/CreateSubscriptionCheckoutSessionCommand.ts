// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  CreateSubscriptionCheckoutSessionRequest,
  CreateSubscriptionCheckoutSessionResponse,
} from "../models/models_0";
import { CreateSubscriptionCheckoutSession$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateSubscriptionCheckoutSessionCommand}.
 */
export interface CreateSubscriptionCheckoutSessionCommandInput extends CreateSubscriptionCheckoutSessionRequest {}
/**
 * @public
 *
 * The output of {@link CreateSubscriptionCheckoutSessionCommand}.
 */
export interface CreateSubscriptionCheckoutSessionCommandOutput extends CreateSubscriptionCheckoutSessionResponse, __MetadataBearer {}

/**
 * Subscribes a user to a plan or changes the user's current plan. The response returns
 * exactly one outcome: payment is required (a checkout URL is returned), payment is not
 * required (an effective date is returned), or, when no plan identifier is provided, plan
 * selection is required (the hosted pricing page URL is returned). To make a one-time
 * purchase of usage packs or add-ons, use CreateOneTimeCheckoutSession.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, CreateSubscriptionCheckoutSessionCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, CreateSubscriptionCheckoutSessionCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // CreateSubscriptionCheckoutSessionRequest
 *   appId: "STRING_VALUE", // required
 *   userId: "STRING_VALUE", // required
 *   planId: "STRING_VALUE",
 *   returnUrl: "STRING_VALUE", // required
 *   refreshUrl: "STRING_VALUE", // required
 *   sessionDurationSeconds: Number("int"),
 *   clientToken: "STRING_VALUE",
 *   scope: "sandbox" || "live", // required
 * };
 * const command = new CreateSubscriptionCheckoutSessionCommand(input);
 * const response = await client.send(command);
 * // { // CreateSubscriptionCheckoutSessionResponse
 * //   outcome: { // CheckoutOutcome Union: only one key present
 * //     paymentRequired: { // CheckoutRedirect
 * //       checkoutUrl: "STRING_VALUE", // required
 * //       expiresAt: new Date("TIMESTAMP"), // required
 * //     },
 * //     paymentNotRequired: { // SubscriptionChange
 * //       effectiveAt: new Date("TIMESTAMP"), // required
 * //     },
 * //     planSelectionRequired: { // PlanSelectionRedirect
 * //       pricingUrl: "STRING_VALUE", // required
 * //       sessionToken: "STRING_VALUE",
 * //       expiresAt: new Date("TIMESTAMP"),
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param CreateSubscriptionCheckoutSessionCommandInput - {@link CreateSubscriptionCheckoutSessionCommandInput}
 * @returns {@link CreateSubscriptionCheckoutSessionCommandOutput}
 * @see {@link CreateSubscriptionCheckoutSessionCommandInput} for command's `input` shape.
 * @see {@link CreateSubscriptionCheckoutSessionCommandOutput} for command's `response` shape.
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
export class CreateSubscriptionCheckoutSessionCommand extends command<CreateSubscriptionCheckoutSessionCommandInput, CreateSubscriptionCheckoutSessionCommandOutput>(
  _ep0,
  _mw0,
  "CreateSubscriptionCheckoutSession",
  CreateSubscriptionCheckoutSession$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateSubscriptionCheckoutSessionRequest;
      output: CreateSubscriptionCheckoutSessionResponse;
    };
    sdk: {
      input: CreateSubscriptionCheckoutSessionCommandInput;
      output: CreateSubscriptionCheckoutSessionCommandOutput;
    };
  };
}
