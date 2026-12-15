// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ResumeDurableExecutionRequest, ResumeDurableExecutionResponse } from "../models/models_0";
import { ResumeDurableExecution$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ResumeDurableExecutionCommand}.
 */
export interface ResumeDurableExecutionCommandInput extends ResumeDurableExecutionRequest {}
/**
 * @public
 *
 * The output of {@link ResumeDurableExecutionCommand}.
 */
export interface ResumeDurableExecutionCommandOutput extends ResumeDurableExecutionResponse, __MetadataBearer {}

/**
 * Resumes a paused [durable execution](https://docs.aws.amazon.com/lambda/latest/dg/durable-functions.html). If the pause interrupted an
 * invocation, or an operation completed while the execution was paused, Lambda invokes your function. Otherwise, the execution continues
 * to wait for its pending operations.
 *
 * If the execution status is `PAUSING`, this operation cancels the pause, and the in-progress invocation continues. This operation
 * returns a successful response while the execution status is still `PAUSED` or `PAUSING`, and the status changes to `RUNNING` when
 * Lambda processes the request. For more information about resuming executions, see [Pausing and resuming durable
 * executions](https://docs.aws.amazon.com/lambda/latest/dg/durable-pause-resume.html).
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { LambdaClient, ResumeDurableExecutionCommand } from "@aws-sdk/client-lambda"; // ES Modules import
 * // const { LambdaClient, ResumeDurableExecutionCommand } = require("@aws-sdk/client-lambda"); // CommonJS import
 * // import type { LambdaClientConfig } from "@aws-sdk/client-lambda";
 * const config = {}; // type is LambdaClientConfig
 * const client = new LambdaClient(config);
 * const input = { // ResumeDurableExecutionRequest
 *   DurableExecutionArn: "STRING_VALUE", // required
 *   ClientToken: "STRING_VALUE",
 *   Reason: "STRING_VALUE",
 * };
 * const command = new ResumeDurableExecutionCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param ResumeDurableExecutionCommandInput - {@link ResumeDurableExecutionCommandInput}
 * @returns {@link ResumeDurableExecutionCommandOutput}
 * @see {@link ResumeDurableExecutionCommandInput} for command's `input` shape.
 * @see {@link ResumeDurableExecutionCommandOutput} for command's `response` shape.
 * @see {@link LambdaClientResolvedConfig | config} for LambdaClient's `config` shape.
 *
 * @throws {@link InvalidParameterValueException} (client fault)
 *
 * One of the parameters in the request is not valid.
 *
 * @throws {@link KMSAccessDeniedException} (server fault)
 *
 * Lambda couldn't decrypt the environment variables because KMS access was denied. Check the Lambda function's KMS permissions.
 *
 * @throws {@link KMSDisabledException} (server fault)
 *
 * Lambda couldn't decrypt the environment variables because the KMS key used is disabled. Check the Lambda function's KMS key settings.
 *
 * @throws {@link KMSInvalidStateException} (server fault)
 *
 * Lambda couldn't decrypt the environment variables because the state of the KMS key used is not valid for Decrypt. Check the function's
 * KMS key settings.
 *
 * @throws {@link KMSNotFoundException} (server fault)
 *
 * Lambda couldn't decrypt the environment variables because the KMS key was not found. Check the function's KMS key settings.
 *
 * @throws {@link ResourceConflictException} (client fault)
 *
 * The resource already exists, or another operation is in progress.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The resource specified in the request does not exist.
 *
 * @throws {@link ServiceException} (server fault)
 *
 * The Lambda service encountered an internal error.
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *
 * The request throughput limit was exceeded. For more information, see [Lambda
 * quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html#api-requests).
 *
 * @throws {@link LambdaServiceException}
 *
 * Base exception class for all service exceptions from Lambda service.
 *
 * @public
 */
export class ResumeDurableExecutionCommand extends command<ResumeDurableExecutionCommandInput, ResumeDurableExecutionCommandOutput>(
  _ep0,
  _mw0,
  "ResumeDurableExecution",
  ResumeDurableExecution$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ResumeDurableExecutionRequest;
      output: {};
    };
    sdk: {
      input: ResumeDurableExecutionCommandInput;
      output: ResumeDurableExecutionCommandOutput;
    };
  };
}
