// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { AuthorizePaymentIntentRequest, AuthorizePaymentIntentResponse } from "../models/models_1";
import { AuthorizePaymentIntent$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AuthorizePaymentIntentCommand}.
 */
export interface AuthorizePaymentIntentCommandInput extends AuthorizePaymentIntentRequest {}
/**
 * @public
 *
 * The output of {@link AuthorizePaymentIntentCommand}.
 */
export interface AuthorizePaymentIntentCommandOutput extends AuthorizePaymentIntentResponse, __MetadataBearer {}

/**
 * Authorize a payment intent with its stored payment connector.
 *
 * Completes provider authorization and transitions the intent to AUTHORIZED
 * (captureStrategy=FUTURE — funds held) or CAPTURED (captureStrategy=INSTANT — funds captured).
 * For Stripe this is a server-side verify of the browser-confirmed authorization; for
 * PayPal/Amazon Pay it is a mandatory server call that produces the authorization/charge-permission.
 *
 * The partnerCallbackResult varies by partner:
 * - Stripe: not required (confirmed client-side)
 * - PayPal: not required
 * - Amazon Pay: amazonCheckoutSessionId (required)
 *
 * Authentication: IAM or OAuth
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BedrockAgentCoreClient, AuthorizePaymentIntentCommand } from "@aws-sdk/client-bedrock-agentcore"; // ES Modules import
 * // const { BedrockAgentCoreClient, AuthorizePaymentIntentCommand } = require("@aws-sdk/client-bedrock-agentcore"); // CommonJS import
 * // import type { BedrockAgentCoreClientConfig } from "@aws-sdk/client-bedrock-agentcore";
 * const config = {}; // type is BedrockAgentCoreClientConfig
 * const client = new BedrockAgentCoreClient(config);
 * const input = { // AuthorizePaymentIntentRequest
 *   userId: "STRING_VALUE",
 *   agentName: "STRING_VALUE",
 *   paymentManagerArn: "STRING_VALUE", // required
 *   paymentIntentId: "STRING_VALUE", // required
 *   partnerCallbackResult: "STRING_VALUE",
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new AuthorizePaymentIntentCommand(input);
 * const response = await client.send(command);
 * // { // AuthorizePaymentIntentResponse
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
 * @param AuthorizePaymentIntentCommandInput - {@link AuthorizePaymentIntentCommandInput}
 * @returns {@link AuthorizePaymentIntentCommandOutput}
 * @see {@link AuthorizePaymentIntentCommandInput} for command's `input` shape.
 * @see {@link AuthorizePaymentIntentCommandOutput} for command's `response` shape.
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
export class AuthorizePaymentIntentCommand extends command<AuthorizePaymentIntentCommandInput, AuthorizePaymentIntentCommandOutput>(
  _ep0,
  _mw0,
  "AuthorizePaymentIntent",
  AuthorizePaymentIntent$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AuthorizePaymentIntentRequest;
      output: AuthorizePaymentIntentResponse;
    };
    sdk: {
      input: AuthorizePaymentIntentCommandInput;
      output: AuthorizePaymentIntentCommandOutput;
    };
  };
}
