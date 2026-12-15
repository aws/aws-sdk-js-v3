// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateBuyerApprovalUrlRequest, CreateBuyerApprovalUrlResponse } from "../models/models_1";
import { CreateBuyerApprovalUrl$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateBuyerApprovalUrlCommand}.
 */
export interface CreateBuyerApprovalUrlCommandInput extends CreateBuyerApprovalUrlRequest {}
/**
 * @public
 *
 * The output of {@link CreateBuyerApprovalUrlCommand}.
 */
export interface CreateBuyerApprovalUrlCommandOutput extends CreateBuyerApprovalUrlResponse, __MetadataBearer {}

/**
 * <p>Creates a URL that the buyer opens to approve the current version of a payment intent. The URL is opaque, and it must first be opened before the time in <code>expiresAt</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BedrockAgentCoreClient, CreateBuyerApprovalUrlCommand } from "@aws-sdk/client-bedrock-agentcore"; // ES Modules import
 * // const { BedrockAgentCoreClient, CreateBuyerApprovalUrlCommand } = require("@aws-sdk/client-bedrock-agentcore"); // CommonJS import
 * // import type { BedrockAgentCoreClientConfig } from "@aws-sdk/client-bedrock-agentcore";
 * const config = {}; // type is BedrockAgentCoreClientConfig
 * const client = new BedrockAgentCoreClient(config);
 * const input = { // CreateBuyerApprovalUrlRequest
 *   userId: "STRING_VALUE",
 *   agentName: "STRING_VALUE",
 *   paymentManagerArn: "STRING_VALUE", // required
 *   paymentIntentId: "STRING_VALUE", // required
 *   parentOrigin: "STRING_VALUE", // required
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new CreateBuyerApprovalUrlCommand(input);
 * const response = await client.send(command);
 * // { // CreateBuyerApprovalUrlResponse
 * //   paymentIntentId: "STRING_VALUE", // required
 * //   paymentIntentVersion: Number("int"), // required
 * //   buyerApprovalUrl: "STRING_VALUE", // required
 * //   expiresAt: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param CreateBuyerApprovalUrlCommandInput - {@link CreateBuyerApprovalUrlCommandInput}
 * @returns {@link CreateBuyerApprovalUrlCommandOutput}
 * @see {@link CreateBuyerApprovalUrlCommandInput} for command's `input` shape.
 * @see {@link CreateBuyerApprovalUrlCommandOutput} for command's `response` shape.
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
export class CreateBuyerApprovalUrlCommand extends command<CreateBuyerApprovalUrlCommandInput, CreateBuyerApprovalUrlCommandOutput>(
  _ep0,
  _mw0,
  "CreateBuyerApprovalUrl",
  CreateBuyerApprovalUrl$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateBuyerApprovalUrlRequest;
      output: CreateBuyerApprovalUrlResponse;
    };
    sdk: {
      input: CreateBuyerApprovalUrlCommandInput;
      output: CreateBuyerApprovalUrlCommandOutput;
    };
  };
}
