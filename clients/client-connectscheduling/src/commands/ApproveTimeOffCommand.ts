// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ApproveTimeOffRequest, ApproveTimeOffResponse } from "../models/models_0";
import { ApproveTimeOff$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ApproveTimeOffCommand}.
 */
export interface ApproveTimeOffCommandInput extends ApproveTimeOffRequest {}
/**
 * @public
 *
 * The output of {@link ApproveTimeOffCommand}.
 */
export interface ApproveTimeOffCommandOutput extends ApproveTimeOffResponse, __MetadataBearer {}

/**
 * Approves a time off request. Evaluates agent time off balances and group time off allowances before approving. `RuleFailureAction`
 * controls what happens when these evaluations fail. The request is rejected with `CONFLICTING_TIME_OFF_REQUEST` if it overlaps another
 * time off request for the user that is `APPROVED` or being approved.
 *
 * The time off request is processed asynchronously, so a successful call doesn't indicate the final status. Read the resulting status
 * with `GetTimeOff` or from the time off state-change events.
 *
 * Approving an `APPROVED` request succeeds without a change. Approving a `REJECTED` request evaluates the rules again, so it can end
 * `APPROVED` or `REJECTED`, and repeating the call can give a different result. Check the status with `GetTimeOff` before you retry.
 *
 * Returns `ConflictException` if the request is `PENDING` or `CANCELLED`. `PENDING` means Connect Customer is still processing the
 * request asynchronously. Wait until `GetTimeOff` returns a status other than `PENDING`, and then retry.
 *
 * > **Important:** When the approval succeeds, Connect Customer cancels any overtime or voluntary time off activity that overlaps the
 * > approved window.
 *
 * > **Note:** Connect Customer doesn't check whether the principal that calls this operation supervises the user. The staffing group's
 * > approval settings also don't apply. IAM permissions are the only control. If you allow a principal to call this operation, that
 * > principal can send `RuleFailureAction` `OVERRIDE` and approve a request past failed rules. Grant permission for this operation only
 * > to principals that you trust to override time off rules.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ConnectSchedulingClient, ApproveTimeOffCommand } from "@aws-sdk/client-connectscheduling"; // ES Modules import
 * // const { ConnectSchedulingClient, ApproveTimeOffCommand } = require("@aws-sdk/client-connectscheduling"); // CommonJS import
 * // import type { ConnectSchedulingClientConfig } from "@aws-sdk/client-connectscheduling";
 * const config = {}; // type is ConnectSchedulingClientConfig
 * const client = new ConnectSchedulingClient(config);
 * const input = { // ApproveTimeOffRequest
 *   InstanceId: "STRING_VALUE", // required
 *   UserId: "STRING_VALUE", // required
 *   TimeOffId: "STRING_VALUE", // required
 *   Description: "STRING_VALUE",
 *   RuleFailureAction: "REJECT" || "OVERRIDE",
 * };
 * const command = new ApproveTimeOffCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param ApproveTimeOffCommandInput - {@link ApproveTimeOffCommandInput}
 * @returns {@link ApproveTimeOffCommandOutput}
 * @see {@link ApproveTimeOffCommandInput} for command's `input` shape.
 * @see {@link ApproveTimeOffCommandOutput} for command's `response` shape.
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
 * @example To approve a time off request past a failed rule
 * ```javascript
 * // The following example approves a time off request with RuleFailureAction OVERRIDE, so a failed rule is recorded as a WARNING instead of rejecting the request.
 * const input = {
 *   Description: "Approved with coverage from the evening shift",
 *   InstanceId: "12345678-1234-1234-1234-123456789012",
 *   RuleFailureAction: "OVERRIDE",
 *   TimeOffId: "abcdef12-3456-7890-abcd-ef1234567890",
 *   UserId: "87654321-4321-4321-4321-210987654321"
 * };
 * const command = new ApproveTimeOffCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class ApproveTimeOffCommand extends command<ApproveTimeOffCommandInput, ApproveTimeOffCommandOutput>(
  _ep0,
  _mw0,
  "ApproveTimeOff",
  ApproveTimeOff$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ApproveTimeOffRequest;
      output: {};
    };
    sdk: {
      input: ApproveTimeOffCommandInput;
      output: ApproveTimeOffCommandOutput;
    };
  };
}
