// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetPaymentModelEligibilityRequest, GetPaymentModelEligibilityResponse } from "../models/models_0";
import { GetPaymentModelEligibility$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetPaymentModelEligibilityCommand}.
 */
export interface GetPaymentModelEligibilityCommandInput extends GetPaymentModelEligibilityRequest {}
/**
 * @public
 *
 * The output of {@link GetPaymentModelEligibilityCommand}.
 */
export interface GetPaymentModelEligibilityCommandOutput extends GetPaymentModelEligibilityResponse, __MetadataBearer {}

/**
 * Returns whether your account uses, or would use, a prepaid or postpaid credit pool. Also returns whether another
 * account pays for your account (for example, a member account in consolidated billing), whether credit pooling is
 * available for your account's seller of record, and whether your account can add individual Kiro subscriptions.
 *
 * The result always applies to the account that makes the request.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { KiroAdminClient, GetPaymentModelEligibilityCommand } from "@aws-sdk/client-kiro-admin"; // ES Modules import
 * // const { KiroAdminClient, GetPaymentModelEligibilityCommand } = require("@aws-sdk/client-kiro-admin"); // CommonJS import
 * // import type { KiroAdminClientConfig } from "@aws-sdk/client-kiro-admin";
 * const config = {}; // type is KiroAdminClientConfig
 * const client = new KiroAdminClient(config);
 * const input = {};
 * const command = new GetPaymentModelEligibilityCommand(input);
 * const response = await client.send(command);
 * // { // GetPaymentModelEligibilityResponse
 * //   paymentModel: "POSTPAID" || "PREPAID", // required
 * //   isMemberAccount: true || false,
 * //   isSorSupported: true || false,
 * //   isIndividualSubscriptionAllowed: true || false,
 * // };
 *
 * ```
 *
 * @param GetPaymentModelEligibilityCommandInput - {@link GetPaymentModelEligibilityCommandInput}
 * @returns {@link GetPaymentModelEligibilityCommandOutput}
 * @see {@link GetPaymentModelEligibilityCommandInput} for command's `input` shape.
 * @see {@link GetPaymentModelEligibilityCommandOutput} for command's `response` shape.
 * @see {@link KiroAdminClientResolvedConfig | config} for KiroAdminClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  You don't have sufficient access to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was denied because of request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *  The input fails to satisfy the constraints specified by the service.
 *
 * @throws {@link KiroAdminServiceException}
 *
 * Base exception class for all service exceptions from KiroAdmin service.
 *
 * @example Check the payment model
 * ```javascript
 * // Checks which payment model your account can use for a credit pool.
 * const input = { /* empty *\/ };
 * const command = new GetPaymentModelEligibilityCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   isIndividualSubscriptionAllowed: true,
 *   isMemberAccount: false,
 *   paymentModel: "POSTPAID"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetPaymentModelEligibilityCommand extends command<GetPaymentModelEligibilityCommandInput, GetPaymentModelEligibilityCommandOutput>(
  _ep0,
  _mw0,
  "GetPaymentModelEligibility",
  GetPaymentModelEligibility$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: {};
      output: GetPaymentModelEligibilityResponse;
    };
    sdk: {
      input: GetPaymentModelEligibilityCommandInput;
      output: GetPaymentModelEligibilityCommandOutput;
    };
  };
}
