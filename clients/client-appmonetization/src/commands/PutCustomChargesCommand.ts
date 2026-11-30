// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutCustomChargesRequest, PutCustomChargesResponse } from "../models/models_0";
import { PutCustomCharges$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutCustomChargesCommand}.
 */
export interface PutCustomChargesCommandInput extends PutCustomChargesRequest {}
/**
 * @public
 *
 * The output of {@link PutCustomChargesCommand}.
 */
export interface PutCustomChargesCommandOutput extends PutCustomChargesResponse, __MetadataBearer {}

/**
 * Adds charges that you compute to the end user's next subscription invoice. The charges go to the
 * billing period of the user's current subscription that contains the current time. You don't
 * specify a period.
 *
 * Each charge has a `chargeId` that you choose. If you submit a `chargeId` again in the same
 * billing period, the existing charge is replaced instead of added again. A `chargeId` belongs to
 * the first billing period that accepts it, so use a value that is unique for this user across all
 * billing periods, such as a UUID or your own invoice line ID.
 *
 * The request succeeds or fails as a whole: either every charge is accepted or none is. A
 * successful response means that every charge was accepted.
 *
 * If you submit a `chargeId` after its billing period has ended, the request fails with a
 * `ConflictException`. The charge is already recorded. Don't submit it again under a new
 * `chargeId`, because that bills it twice.
 *
 * A billing period holds at most 100 `chargeId` values for each user. If a request would exceed
 * 100, it fails with a `ServiceQuotaExceededException`. Submitting a `chargeId` that is already in
 * the period doesn't count toward the limit.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, PutCustomChargesCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, PutCustomChargesCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // PutCustomChargesRequest
 *   appId: "STRING_VALUE", // required
 *   userId: "STRING_VALUE", // required
 *   charges: [ // CustomChargeList // required
 *     { // CustomCharge
 *       chargeId: "STRING_VALUE", // required
 *       description: "STRING_VALUE", // required
 *       amount: "STRING_VALUE", // required
 *       currency: "STRING_VALUE", // required
 *       metricId: "STRING_VALUE",
 *       taxCode: "STRING_VALUE",
 *     },
 *   ],
 *   scope: "sandbox" || "live", // required
 * };
 * const command = new PutCustomChargesCommand(input);
 * const response = await client.send(command);
 * // { // PutCustomChargesResponse
 * //   billingPeriodStartAt: new Date("TIMESTAMP"), // required
 * //   billingPeriodEndAt: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param PutCustomChargesCommandInput - {@link PutCustomChargesCommandInput}
 * @returns {@link PutCustomChargesCommandOutput}
 * @see {@link PutCustomChargesCommandInput} for command's `input` shape.
 * @see {@link PutCustomChargesCommandOutput} for command's `response` shape.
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
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  The request would cause a service quota to be exceeded.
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
export class PutCustomChargesCommand extends command<PutCustomChargesCommandInput, PutCustomChargesCommandOutput>(
  _ep0,
  _mw0,
  "PutCustomCharges",
  PutCustomCharges$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutCustomChargesRequest;
      output: PutCustomChargesResponse;
    };
    sdk: {
      input: PutCustomChargesCommandInput;
      output: PutCustomChargesCommandOutput;
    };
  };
}
