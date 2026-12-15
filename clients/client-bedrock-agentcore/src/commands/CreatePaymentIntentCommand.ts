// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreatePaymentIntentRequest, CreatePaymentIntentResponse } from "../models/models_1";
import { CreatePaymentIntent$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreatePaymentIntentCommand}.
 */
export interface CreatePaymentIntentCommandInput extends CreatePaymentIntentRequest {}
/**
 * @public
 *
 * The output of {@link CreatePaymentIntentCommand}.
 */
export interface CreatePaymentIntentCommandOutput extends CreatePaymentIntentResponse, __MetadataBearer {}

/**
 * <p>Amazon Bedrock AgentCore Payments (AgentCore Payments) lets you create and manage payment intents, which represent a buyer's intention to pay a merchant. <code>CreatePaymentIntent</code> creates a payment intent that records the checkout details, such as the line items, the total amount, and the return URL, and the payment connector that processes the payment.</p> <p>Before the payment can proceed, the buyer approves the payment intent through the URL that <code>CreateBuyerApprovalUrl</code> returns.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BedrockAgentCoreClient, CreatePaymentIntentCommand } from "@aws-sdk/client-bedrock-agentcore"; // ES Modules import
 * // const { BedrockAgentCoreClient, CreatePaymentIntentCommand } = require("@aws-sdk/client-bedrock-agentcore"); // CommonJS import
 * // import type { BedrockAgentCoreClientConfig } from "@aws-sdk/client-bedrock-agentcore";
 * const config = {}; // type is BedrockAgentCoreClientConfig
 * const client = new BedrockAgentCoreClient(config);
 * const input = { // CreatePaymentIntentRequest
 *   userId: "STRING_VALUE",
 *   agentName: "STRING_VALUE",
 *   paymentManagerArn: "STRING_VALUE", // required
 *   paymentConnectorId: "STRING_VALUE", // required
 *   checkoutDetails: { // PaymentIntentCheckoutDetails
 *     lineItems: [ // PaymentLineItems
 *       { // PaymentLineItem
 *         sku: "STRING_VALUE", // required
 *         quantity: Number("int"), // required
 *         amount: { // PaymentIntentAmount
 *           value: "STRING_VALUE", // required
 *           currency: "USD" || "EUR", // required
 *         },
 *       },
 *     ],
 *     totalAmount: {
 *       value: "STRING_VALUE", // required
 *       currency: "USD" || "EUR", // required
 *     },
 *     amountBreakdown: { // PaymentIntentAmountBreakdown
 *       shipping: "<PaymentIntentAmount>",
 *       tax: "<PaymentIntentAmount>",
 *       discount: "<PaymentIntentAmount>",
 *     },
 *     amountMode: "EXACT" || "UPTO",
 *     returnUrl: "STRING_VALUE",
 *     referenceId: "STRING_VALUE",
 *     merchant: { // Merchant
 *       name: "STRING_VALUE", // required
 *       website: "STRING_VALUE",
 *     },
 *   },
 *   captureStrategy: "INSTANT" || "FUTURE" || "SETUP", // required
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new CreatePaymentIntentCommand(input);
 * const response = await client.send(command);
 * // { // CreatePaymentIntentResponse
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
 * // };
 *
 * ```
 *
 * @param CreatePaymentIntentCommandInput - {@link CreatePaymentIntentCommandInput}
 * @returns {@link CreatePaymentIntentCommandOutput}
 * @see {@link CreatePaymentIntentCommandInput} for command's `input` shape.
 * @see {@link CreatePaymentIntentCommandOutput} for command's `response` shape.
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
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The exception that occurs when the request would cause a service quota to be exceeded. Review your service quotas and either reduce your request rate or request a quota increase.</p>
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
export class CreatePaymentIntentCommand extends command<CreatePaymentIntentCommandInput, CreatePaymentIntentCommandOutput>(
  _ep0,
  _mw0,
  "CreatePaymentIntent",
  CreatePaymentIntent$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreatePaymentIntentRequest;
      output: CreatePaymentIntentResponse;
    };
    sdk: {
      input: CreatePaymentIntentCommandInput;
      output: CreatePaymentIntentCommandOutput;
    };
  };
}
