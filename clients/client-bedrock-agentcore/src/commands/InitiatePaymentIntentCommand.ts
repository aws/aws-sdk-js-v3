// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { InitiatePaymentIntentRequest, InitiatePaymentIntentResponse } from "../models/models_1";
import { InitiatePaymentIntent$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link InitiatePaymentIntentCommand}.
 */
export interface InitiatePaymentIntentCommandInput extends InitiatePaymentIntentRequest {}
/**
 * @public
 *
 * The output of {@link InitiatePaymentIntentCommand}.
 */
export interface InitiatePaymentIntentCommandOutput extends InitiatePaymentIntentResponse, __MetadataBearer {}

/**
 * <p>Initiates a payment intent with its payment connector after the buyer approves it. This operation creates a payment session with the payment provider, and it succeeds only after buyer approval is confirmed for the current version of the payment intent. The payment connector is the one that you specified when you created the payment intent.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BedrockAgentCoreClient, InitiatePaymentIntentCommand } from "@aws-sdk/client-bedrock-agentcore"; // ES Modules import
 * // const { BedrockAgentCoreClient, InitiatePaymentIntentCommand } = require("@aws-sdk/client-bedrock-agentcore"); // CommonJS import
 * // import type { BedrockAgentCoreClientConfig } from "@aws-sdk/client-bedrock-agentcore";
 * const config = {}; // type is BedrockAgentCoreClientConfig
 * const client = new BedrockAgentCoreClient(config);
 * const input = { // InitiatePaymentIntentRequest
 *   userId: "STRING_VALUE",
 *   agentName: "STRING_VALUE",
 *   paymentManagerArn: "STRING_VALUE", // required
 *   paymentIntentId: "STRING_VALUE", // required
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new InitiatePaymentIntentCommand(input);
 * const response = await client.send(command);
 * // { // InitiatePaymentIntentResponse
 * //   paymentManagerArn: "STRING_VALUE", // required
 * //   paymentConnectorId: "STRING_VALUE", // required
 * //   paymentIntentId: "STRING_VALUE", // required
 * //   partnerIntentReference: "STRING_VALUE", // required
 * //   partnerIntentData: "DOCUMENT_VALUE", // required
 * // };
 *
 * ```
 *
 * @param InitiatePaymentIntentCommandInput - {@link InitiatePaymentIntentCommandInput}
 * @returns {@link InitiatePaymentIntentCommandOutput}
 * @see {@link InitiatePaymentIntentCommandInput} for command's `input` shape.
 * @see {@link InitiatePaymentIntentCommandOutput} for command's `response` shape.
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
export class InitiatePaymentIntentCommand extends command<InitiatePaymentIntentCommandInput, InitiatePaymentIntentCommandOutput>(
  _ep0,
  _mw0,
  "InitiatePaymentIntent",
  InitiatePaymentIntent$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: InitiatePaymentIntentRequest;
      output: InitiatePaymentIntentResponse;
    };
    sdk: {
      input: InitiatePaymentIntentCommandInput;
      output: InitiatePaymentIntentCommandOutput;
    };
  };
}
