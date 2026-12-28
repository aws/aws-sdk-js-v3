// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteAssignmentRequest, DeleteAssignmentResponse } from "../models/models_0";
import { DeleteAssignment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteAssignmentCommand}.
 */
export interface DeleteAssignmentCommandInput extends DeleteAssignmentRequest {}
/**
 * @public
 *
 * The output of {@link DeleteAssignmentCommand}.
 */
export interface DeleteAssignmentCommandOutput extends DeleteAssignmentResponse, __MetadataBearer {}

/**
 * Unsubscribes a user or group from Kiro, or removes them from the credit pool when `subscriptionType` is `CREDIT_POOL`. Use
 * `deletionMode` to choose whether access ends now or at the end of the billing period.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { KiroAdminClient, DeleteAssignmentCommand } from "@aws-sdk/client-kiro-admin"; // ES Modules import
 * // const { KiroAdminClient, DeleteAssignmentCommand } = require("@aws-sdk/client-kiro-admin"); // CommonJS import
 * // import type { KiroAdminClientConfig } from "@aws-sdk/client-kiro-admin";
 * const config = {}; // type is KiroAdminClientConfig
 * const client = new KiroAdminClient(config);
 * const input = { // DeleteAssignmentRequest
 *   principalId: "STRING_VALUE",
 *   principalType: "USER" || "GROUP",
 *   deletionMode: "IMMEDIATE" || "END_OF_PERIOD",
 *   subscriptionType: "CREDIT_POOL" || "KIRO_PRO" || "KIRO_PRO_PLUS" || "KIRO_POWER" || "KIRO_PRO_MAX",
 *   deletionScope: "PRINCIPAL" || "RECONCILE_STALE",
 * };
 * const command = new DeleteAssignmentCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteAssignmentCommandInput - {@link DeleteAssignmentCommandInput}
 * @returns {@link DeleteAssignmentCommandOutput}
 * @see {@link DeleteAssignmentCommandInput} for command's `input` shape.
 * @see {@link DeleteAssignmentCommandOutput} for command's `response` shape.
 * @see {@link KiroAdminClientResolvedConfig | config} for KiroAdminClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  You don't have sufficient access to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *  The request conflicts with the current state of the resource.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The specified resource doesn't exist.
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
 * @example Unsubscribe a user
 * ```javascript
 * // Removes the subscription of a user at the end of the current billing period.
 * const input = {
 *   deletionMode: "END_OF_PERIOD",
 *   principalId: "a1b2c3d4-5678-90ab-cdef-111122223333",
 *   principalType: "USER"
 * };
 * const command = new DeleteAssignmentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteAssignmentCommand extends command<DeleteAssignmentCommandInput, DeleteAssignmentCommandOutput>(
  _ep0,
  _mw0,
  "DeleteAssignment",
  DeleteAssignment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteAssignmentRequest;
      output: {};
    };
    sdk: {
      input: DeleteAssignmentCommandInput;
      output: DeleteAssignmentCommandOutput;
    };
  };
}
