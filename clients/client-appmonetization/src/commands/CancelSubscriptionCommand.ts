// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CancelSubscriptionRequest, CancelSubscriptionResponse } from "../models/models_0";
import { CancelSubscription$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CancelSubscriptionCommand}.
 */
export interface CancelSubscriptionCommandInput extends CancelSubscriptionRequest {}
/**
 * @public
 *
 * The output of {@link CancelSubscriptionCommand}.
 */
export interface CancelSubscriptionCommandOutput extends CancelSubscriptionResponse, __MetadataBearer {}

/**
 * Cancels a user's subscription at the end of the current billing period.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, CancelSubscriptionCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, CancelSubscriptionCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // CancelSubscriptionRequest
 *   appId: "STRING_VALUE", // required
 *   userId: "STRING_VALUE", // required
 *   effectiveAt: new Date("TIMESTAMP"), // required
 *   scope: "sandbox" || "live", // required
 * };
 * const command = new CancelSubscriptionCommand(input);
 * const response = await client.send(command);
 * // { // CancelSubscriptionResponse
 * //   subscription: { // Subscription
 * //     appId: "STRING_VALUE", // required
 * //     userId: "STRING_VALUE", // required
 * //     planId: "STRING_VALUE",
 * //     effectiveAt: new Date("TIMESTAMP"), // required
 * //     billingAnchorDate: new Date("TIMESTAMP"), // required
 * //     billingCycle: "MONTHLY" || "ANNUAL" || "ONE_TIME",
 * //   },
 * //   cancellationEffectiveAt: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param CancelSubscriptionCommandInput - {@link CancelSubscriptionCommandInput}
 * @returns {@link CancelSubscriptionCommandOutput}
 * @see {@link CancelSubscriptionCommandInput} for command's `input` shape.
 * @see {@link CancelSubscriptionCommandOutput} for command's `response` shape.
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
export class CancelSubscriptionCommand extends command<CancelSubscriptionCommandInput, CancelSubscriptionCommandOutput>(
  _ep0,
  _mw0,
  "CancelSubscription",
  CancelSubscription$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CancelSubscriptionRequest;
      output: CancelSubscriptionResponse;
    };
    sdk: {
      input: CancelSubscriptionCommandInput;
      output: CancelSubscriptionCommandOutput;
    };
  };
}
