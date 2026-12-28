// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateAssignmentRequest, UpdateAssignmentResponse } from "../models/models_0";
import { UpdateAssignment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateAssignmentCommand}.
 */
export interface UpdateAssignmentCommandInput extends UpdateAssignmentRequest {}
/**
 * @public
 *
 * The output of {@link UpdateAssignmentCommand}.
 */
export interface UpdateAssignmentCommandOutput extends UpdateAssignmentResponse, __MetadataBearer {}

/**
 * Changes the Kiro subscription tier of a user or group that already has a Kiro subscription.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { KiroAdminClient, UpdateAssignmentCommand } from "@aws-sdk/client-kiro-admin"; // ES Modules import
 * // const { KiroAdminClient, UpdateAssignmentCommand } = require("@aws-sdk/client-kiro-admin"); // CommonJS import
 * // import type { KiroAdminClientConfig } from "@aws-sdk/client-kiro-admin";
 * const config = {}; // type is KiroAdminClientConfig
 * const client = new KiroAdminClient(config);
 * const input = { // UpdateAssignmentRequest
 *   principalId: "STRING_VALUE", // required
 *   principalType: "USER" || "GROUP", // required
 *   subscriptionType: "CREDIT_POOL" || "KIRO_PRO" || "KIRO_PRO_PLUS" || "KIRO_POWER" || "KIRO_PRO_MAX",
 * };
 * const command = new UpdateAssignmentCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param UpdateAssignmentCommandInput - {@link UpdateAssignmentCommandInput}
 * @returns {@link UpdateAssignmentCommandOutput}
 * @see {@link UpdateAssignmentCommandInput} for command's `input` shape.
 * @see {@link UpdateAssignmentCommandOutput} for command's `response` shape.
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
 * @example Change the tier of a user
 * ```javascript
 * // Moves a subscribed user to the Kiro Pro+ tier.
 * const input = {
 *   principalId: "a1b2c3d4-5678-90ab-cdef-111122223333",
 *   principalType: "USER",
 *   subscriptionType: "KIRO_PRO_PLUS"
 * };
 * const command = new UpdateAssignmentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class UpdateAssignmentCommand extends command<UpdateAssignmentCommandInput, UpdateAssignmentCommandOutput>(
  _ep0,
  _mw0,
  "UpdateAssignment",
  UpdateAssignment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateAssignmentRequest;
      output: {};
    };
    sdk: {
      input: UpdateAssignmentCommandInput;
      output: UpdateAssignmentCommandOutput;
    };
  };
}
