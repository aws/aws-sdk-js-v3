// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CapturePaymentIntentRequest, CapturePaymentIntentResponse } from "../models/models_1";
import { CapturePaymentIntent$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CapturePaymentIntentCommand}.
 */
export interface CapturePaymentIntentCommandInput extends CapturePaymentIntentRequest {}
/**
 * @public
 *
 * The output of {@link CapturePaymentIntentCommand}.
 */
export interface CapturePaymentIntentCommandOutput extends CapturePaymentIntentResponse, __MetadataBearer {}

/**
 * <p>Captures funds for a payment intent. For the <code>FUTURE</code> capture strategy, this operation captures funds that were held at authorization. For the <code>SETUP</code> capture strategy, it charges the saved payment method off-session. You don't call this operation for the <code>INSTANT</code> capture strategy, which captures the funds at authorization.</p> <p>The payment intent moves to <code>CAPTURED</code> when the full amount is captured, or to <code>PARTIALLY_CAPTURED</code> when part of it is. Supported for Stripe, PayPal, and Amazon Pay payment connectors. Amazon Pay supports one capture per authorization.</p> <p>If the payment provider accepts the capture but hasn't settled it yet, for example a PayPal capture with the status <code>PENDING</code>, the capture is returned with the status <code>CAPTURE_PENDING</code>. A pending capture isn't counted in the payment intent's <code>capturedAmount</code>, and the payment intent status doesn't change. Don't retry with a new <code>clientToken</code>, because the capture already exists with the payment provider. Later <code>CapturePaymentIntent</code> calls refresh pending captures, and <code>GetPaymentIntent</code> lists them.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BedrockAgentCoreClient, CapturePaymentIntentCommand } from "@aws-sdk/client-bedrock-agentcore"; // ES Modules import
 * // const { BedrockAgentCoreClient, CapturePaymentIntentCommand } = require("@aws-sdk/client-bedrock-agentcore"); // CommonJS import
 * // import type { BedrockAgentCoreClientConfig } from "@aws-sdk/client-bedrock-agentcore";
 * const config = {}; // type is BedrockAgentCoreClientConfig
 * const client = new BedrockAgentCoreClient(config);
 * const input = { // CapturePaymentIntentRequest
 *   userId: "STRING_VALUE",
 *   agentName: "STRING_VALUE",
 *   paymentManagerArn: "STRING_VALUE", // required
 *   paymentIntentId: "STRING_VALUE", // required
 *   captureAmount: { // PaymentIntentAmount
 *     value: "STRING_VALUE", // required
 *     currency: "USD" || "EUR", // required
 *   },
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new CapturePaymentIntentCommand(input);
 * const response = await client.send(command);
 * // { // CapturePaymentIntentResponse
 * //   paymentIntent: { // PaymentIntent
 * //     paymentIntentId: "STRING_VALUE", // required
 * //     paymentManagerArn: "STRING_VALUE", // required
 * //     version: Number("int"), // required
 * //     buyerApprovalStatus: "BUYER_APPROVAL_REQUIRED" || "BUYER_APPROVAL_IN_PROGRESS" || "BUYER_APPROVAL_CONFIRMED" || "BUYER_APPROVAL_REJECTED" || "BUYER_APPROVAL_EXPIRED", // required
 * //     paymentConnectorId: "STRING_VALUE", // required
 * //     checkoutDetails: { // PaymentIntentCheckoutDetails
 * //       lineItems: [ // PaymentLineItems
 * //         { // PaymentLineItem
 * //           sku: "STRING_VALUE", // required
 * //           quantity: Number("int"), // required
 * //           amount: { // PaymentIntentAmount
 * //             value: "STRING_VALUE", // required
 * //             currency: "USD" || "EUR", // required
 * //           },
 * //         },
 * //       ],
 * //       totalAmount: {
 * //         value: "STRING_VALUE", // required
 * //         currency: "USD" || "EUR", // required
 * //       },
 * //       amountBreakdown: { // PaymentIntentAmountBreakdown
 * //         shipping: "<PaymentIntentAmount>",
 * //         tax: "<PaymentIntentAmount>",
 * //         discount: "<PaymentIntentAmount>",
 * //       },
 * //       amountMode: "EXACT" || "UPTO",
 * //       returnUrl: "STRING_VALUE",
 * //       referenceId: "STRING_VALUE",
 * //       merchant: { // Merchant
 * //         name: "STRING_VALUE", // required
 * //         website: "STRING_VALUE",
 * //       },
 * //     },
 * //     status: "CREATED" || "INITIATED" || "AUTHORIZED" || "PARTIALLY_CAPTURED" || "CAPTURED" || "FAILED" || "CANCELLED" || "SAVE_PENDING" || "SAVED" || "SAVE_FAILED" || "REAUTH_REQUIRED" || "PAYMENT_DECLINED", // required
 * //     captureStrategy: "INSTANT" || "FUTURE" || "SETUP",
 * //     authorizedAmount: "<PaymentIntentAmount>",
 * //     capturedAmount: "<PaymentIntentAmount>",
 * //     partnerIntentReference: "STRING_VALUE",
 * //     partnerAuthorizationReference: "STRING_VALUE",
 * //     captures: [ // CaptureList
 * //       { // Capture
 * //         captureId: "STRING_VALUE", // required
 * //         captureAmount: "<PaymentIntentAmount>", // required
 * //         status: "CAPTURE_PENDING" || "CAPTURED" || "FAILED", // required
 * //         partnerCaptureReference: "STRING_VALUE",
 * //         createdAt: new Date("TIMESTAMP"), // required
 * //         updatedAt: new Date("TIMESTAMP"), // required
 * //       },
 * //     ],
 * //     createdAt: new Date("TIMESTAMP"), // required
 * //     updatedAt: new Date("TIMESTAMP"), // required
 * //   },
 * //   capture: {
 * //     captureId: "STRING_VALUE", // required
 * //     captureAmount: "<PaymentIntentAmount>", // required
 * //     status: "CAPTURE_PENDING" || "CAPTURED" || "FAILED", // required
 * //     partnerCaptureReference: "STRING_VALUE",
 * //     createdAt: new Date("TIMESTAMP"), // required
 * //     updatedAt: new Date("TIMESTAMP"), // required
 * //   },
 * // };
 *
 * ```
 *
 * @param CapturePaymentIntentCommandInput - {@link CapturePaymentIntentCommandInput}
 * @returns {@link CapturePaymentIntentCommandOutput}
 * @see {@link CapturePaymentIntentCommandInput} for command's `input` shape.
 * @see {@link CapturePaymentIntentCommandOutput} for command's `response` shape.
 * @see {@link BedrockAgentCoreClientResolvedConfig | config} for BedrockAgentCoreClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The exception that occurs when you do not have sufficient permissions to perform an action. Verify that your IAM policy includes the necessary permissions for the operation you are trying to perform.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The exception that occurs when the request conflicts with the current state of the resource. This can happen when trying to modify a resource that is currently being modified by another request, or when trying to create a resource that already exists.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The exception that occurs when the service encounters an unexpected internal error. This is a temporary condition that will resolve itself with retries. We recommend implementing exponential backoff retry logic in your application.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The exception that occurs when the specified resource does not exist. This can happen when using an invalid identifier or when trying to access a resource that has been deleted.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The exception that occurs when the request was denied due to request throttling. This happens when you exceed the allowed request rate for an operation. Reduce the frequency of requests or implement exponential backoff retry logic in your application.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The exception that occurs when the input fails to satisfy the constraints specified by the service. Check the error message for details about which input parameter is invalid and correct your request.</p>
 *
 * @throws {@link BedrockAgentCoreServiceException}
 * <p>Base exception class for all service exceptions from BedrockAgentCore service.</p>
 *
 *
 * @public
 */
export class CapturePaymentIntentCommand extends command<CapturePaymentIntentCommandInput, CapturePaymentIntentCommandOutput>(
  _ep0,
  _mw0,
  "CapturePaymentIntent",
  CapturePaymentIntent$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CapturePaymentIntentRequest;
      output: CapturePaymentIntentResponse;
    };
    sdk: {
      input: CapturePaymentIntentCommandInput;
      output: CapturePaymentIntentCommandOutput;
    };
  };
}
