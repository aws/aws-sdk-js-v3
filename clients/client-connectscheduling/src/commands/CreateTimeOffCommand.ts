// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateTimeOffRequest, CreateTimeOffResponse } from "../models/models_0";
import { CreateTimeOff$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateTimeOffCommand}.
 */
export interface CreateTimeOffCommandInput extends CreateTimeOffRequest {}
/**
 * @public
 *
 * The output of {@link CreateTimeOffCommand}.
 */
export interface CreateTimeOffCommandOutput extends CreateTimeOffResponse, __MetadataBearer {}

/**
 * Creates a time off request for a user. You don't provide a status, because Connect Customer owns the request lifecycle. To get the
 * decided status, call `GetTimeOff` or use the time off state-change events.
 *
 * `ApprovalType` controls who approves the request. You can specify one of the following values:
 *
 * - `AWAIT_APPROVAL`: the request waits in `AWAITING_APPROVAL` until you call `ApproveTimeOff` or `RejectTimeOff`. Rule evaluation and
 *   the overlap check run at approval, not at creation. A waiting request doesn't reserve its window, so another request for the same
 *   window can be approved first.
 * - `AUTOMATIC`: Connect Customer evaluates the rules (time off balances and group allowances) and decides the request. The request can
 *   be `PENDING` while Connect Customer decides, and then ends `APPROVED` or `REJECTED`. If it overlaps another time off request for the
 *   user, the requested time off ends `REJECTED` with `CONFLICTING_TIME_OFF_REQUEST`. It also ends `REJECTED` if it overlaps overtime or
 *   voluntary time off. If the whole window is in the past, Connect Customer records failed rules as `WARNING` and doesn't reject the
 *   request, whatever the `RuleFailureAction`.
 *
 * The staffing group's *Supervisor approval needed* setting doesn't apply to this operation. `ApprovalType` alone decides whether the
 * request waits for approval. The operation fails with `ValidationException` on `UserId` in the following cases:
 *
 * - The user isn't in a staffing group, or the staffing group isn't associated with a forecast group.
 * - Time off isn't [enabled](https://docs.aws.amazon.com/connect/latest/adminguide/enable-to.html) for the user's staffing group, or the
 *   user's staff rules don't allow time off.
 *
 * To change the dates of a request, cancel it with `CancelTimeOff` and create a new request. The new request has a new `TimeOffId`.
 *
 * > **Note:** Connect Customer doesn't check whether the principal that calls this operation supervises the user. The staffing group's
 * > approval settings also don't apply. IAM permissions are the only control. If you allow a principal to call this operation, that
 * > principal can send `ApprovalType` `AUTOMATIC` with `RuleFailureAction` `OVERRIDE` and approve a request past failed rules. Grant
 * > permission for this operation only to principals that you trust to override time off rules.
 *
 * For information about time off in the Connect Customer admin website, see [Time off
 * management](https://docs.aws.amazon.com/connect/latest/adminguide/scheduling-time-off.html) in the *Connect Customer Administrator
 * Guide*.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ConnectSchedulingClient, CreateTimeOffCommand } from "@aws-sdk/client-connectscheduling"; // ES Modules import
 * // const { ConnectSchedulingClient, CreateTimeOffCommand } = require("@aws-sdk/client-connectscheduling"); // CommonJS import
 * // import type { ConnectSchedulingClientConfig } from "@aws-sdk/client-connectscheduling";
 * const config = {}; // type is ConnectSchedulingClientConfig
 * const client = new ConnectSchedulingClient(config);
 * const input = { // CreateTimeOffRequest
 *   InstanceId: "STRING_VALUE", // required
 *   UserId: "STRING_VALUE", // required
 *   ShiftActivityId: "STRING_VALUE", // required
 *   StartAt: new Date("TIMESTAMP"), // required
 *   EndAt: new Date("TIMESTAMP"), // required
 *   Description: "STRING_VALUE",
 *   ApprovalType: "AWAIT_APPROVAL" || "AUTOMATIC", // required
 *   RuleFailureAction: "REJECT" || "OVERRIDE",
 *   ClientToken: "STRING_VALUE",
 * };
 * const command = new CreateTimeOffCommand(input);
 * const response = await client.send(command);
 * // { // CreateTimeOffResponse
 * //   TimeOffId: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param CreateTimeOffCommandInput - {@link CreateTimeOffCommandInput}
 * @returns {@link CreateTimeOffCommandOutput}
 * @see {@link CreateTimeOffCommandInput} for command's `input` shape.
 * @see {@link CreateTimeOffCommandOutput} for command's `response` shape.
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
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *
 * The request would cause a service quota to be exceeded.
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
 * @example To create a time off request that waits for approval
 * ```javascript
 * // The following example creates a time off request for one day. The request is created in AWAITING_APPROVAL until an ApproveTimeOff or RejectTimeOff call decides it.
 * const input = {
 *   ApprovalType: "AWAIT_APPROVAL",
 *   Description: "Family event",
 *   EndAt: 1795453200,
 *   InstanceId: "12345678-1234-1234-1234-123456789012",
 *   ShiftActivityId: "11112222-3333-4444-5555-666677778888",
 *   StartAt: 1795424400,
 *   UserId: "87654321-4321-4321-4321-210987654321"
 * };
 * const command = new CreateTimeOffCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   TimeOffId: "abcdef12-3456-7890-abcd-ef1234567890"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateTimeOffCommand extends command<CreateTimeOffCommandInput, CreateTimeOffCommandOutput>(
  _ep0,
  _mw0,
  "CreateTimeOff",
  CreateTimeOff$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateTimeOffRequest;
      output: CreateTimeOffResponse;
    };
    sdk: {
      input: CreateTimeOffCommandInput;
      output: CreateTimeOffCommandOutput;
    };
  };
}
