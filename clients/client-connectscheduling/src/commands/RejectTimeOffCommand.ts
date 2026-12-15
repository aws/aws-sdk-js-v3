// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { RejectTimeOffRequest, RejectTimeOffResponse } from "../models/models_0";
import { RejectTimeOff$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link RejectTimeOffCommand}.
 */
export interface RejectTimeOffCommandInput extends RejectTimeOffRequest {}
/**
 * @public
 *
 * The output of {@link RejectTimeOffCommand}.
 */
export interface RejectTimeOffCommandOutput extends RejectTimeOffResponse, __MetadataBearer {}

/**
 * Rejects a time off request.
 *
 * Rejecting a `REJECTED` request succeeds without a change. Returns `ConflictException` if the request is `PENDING` or `CANCELLED`.
 * `PENDING` means Connect Customer is still processing the request asynchronously. Wait until `GetTimeOff` returns a status other than
 * `PENDING`, and then retry.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ConnectSchedulingClient, RejectTimeOffCommand } from "@aws-sdk/client-connectscheduling"; // ES Modules import
 * // const { ConnectSchedulingClient, RejectTimeOffCommand } = require("@aws-sdk/client-connectscheduling"); // CommonJS import
 * // import type { ConnectSchedulingClientConfig } from "@aws-sdk/client-connectscheduling";
 * const config = {}; // type is ConnectSchedulingClientConfig
 * const client = new ConnectSchedulingClient(config);
 * const input = { // RejectTimeOffRequest
 *   InstanceId: "STRING_VALUE", // required
 *   UserId: "STRING_VALUE", // required
 *   TimeOffId: "STRING_VALUE", // required
 *   Description: "STRING_VALUE",
 * };
 * const command = new RejectTimeOffCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param RejectTimeOffCommandInput - {@link RejectTimeOffCommandInput}
 * @returns {@link RejectTimeOffCommandOutput}
 * @see {@link RejectTimeOffCommandInput} for command's `input` shape.
 * @see {@link RejectTimeOffCommandOutput} for command's `response` shape.
 * @see {@link ConnectSchedulingClientResolvedConfig | config} for ConnectSchedulingClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient permissions to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request could not be processed because of a conflict with the current state of the resource.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * The request processing failed because of an error or failure with the service.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The specified resource was not found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied due to request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The input fails to satisfy the constraints specified by an AWS service.
 *
 * @throws {@link ConnectSchedulingServiceException}
 *
 * Base exception class for all service exceptions from ConnectScheduling service.
 *
 * @example To reject a time off request
 * ```javascript
 * // The following example rejects a time off request and records the reason on the rejection.
 * const input = {
 *   Description: "Not enough coverage for this shift",
 *   InstanceId: "12345678-1234-1234-1234-123456789012",
 *   TimeOffId: "abcdef12-3456-7890-abcd-ef1234567890",
 *   UserId: "87654321-4321-4321-4321-210987654321"
 * };
 * const command = new RejectTimeOffCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class RejectTimeOffCommand extends command<RejectTimeOffCommandInput, RejectTimeOffCommandOutput>(
  _ep0,
  _mw0,
  "RejectTimeOff",
  RejectTimeOff$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: RejectTimeOffRequest;
      output: {};
    };
    sdk: {
      input: RejectTimeOffCommandInput;
      output: RejectTimeOffCommandOutput;
    };
  };
}
