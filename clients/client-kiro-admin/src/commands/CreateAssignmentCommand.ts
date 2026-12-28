// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateAssignmentRequest, CreateAssignmentResponse } from "../models/models_0";
import { CreateAssignment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateAssignmentCommand}.
 */
export interface CreateAssignmentCommandInput extends CreateAssignmentRequest {}
/**
 * @public
 *
 * The output of {@link CreateAssignmentCommand}.
 */
export interface CreateAssignmentCommandOutput extends CreateAssignmentResponse, __MetadataBearer {}

/**
 * Subscribes a user or group to a Kiro subscription tier, or adds a user or group to your account's credit pool. To subscribe a user or
 * group, set `subscriptionType` to a Kiro tier. To add a user or group to the credit pool, set `subscriptionType` to `CREDIT_POOL`. To
 * create the credit pool, set `assignmentType` to `CREATE_POOL` and `subscriptionType` to `CREDIT_POOL`, and omit `principalId` and
 * `principalType`.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { KiroAdminClient, CreateAssignmentCommand } from "@aws-sdk/client-kiro-admin"; // ES Modules import
 * // const { KiroAdminClient, CreateAssignmentCommand } = require("@aws-sdk/client-kiro-admin"); // CommonJS import
 * // import type { KiroAdminClientConfig } from "@aws-sdk/client-kiro-admin";
 * const config = {}; // type is KiroAdminClientConfig
 * const client = new KiroAdminClient(config);
 * const input = { // CreateAssignmentRequest
 *   principalId: "STRING_VALUE",
 *   principalType: "USER" || "GROUP",
 *   subscriptionType: "CREDIT_POOL" || "KIRO_PRO" || "KIRO_PRO_PLUS" || "KIRO_POWER" || "KIRO_PRO_MAX",
 *   assignmentType: "ASSIGN_PRINCIPAL" || "CREATE_POOL",
 * };
 * const command = new CreateAssignmentCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param CreateAssignmentCommandInput - {@link CreateAssignmentCommandInput}
 * @returns {@link CreateAssignmentCommandOutput}
 * @see {@link CreateAssignmentCommandInput} for command's `input` shape.
 * @see {@link CreateAssignmentCommandOutput} for command's `response` shape.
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
 * @example Subscribe a user to Kiro Pro
 * ```javascript
 * // Subscribes a user to the Kiro Pro tier.
 * const input = {
 *   principalId: "a1b2c3d4-5678-90ab-cdef-111122223333",
 *   principalType: "USER",
 *   subscriptionType: "KIRO_PRO"
 * };
 * const command = new CreateAssignmentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class CreateAssignmentCommand extends command<CreateAssignmentCommandInput, CreateAssignmentCommandOutput>(
  _ep0,
  _mw0,
  "CreateAssignment",
  CreateAssignment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateAssignmentRequest;
      output: {};
    };
    sdk: {
      input: CreateAssignmentCommandInput;
      output: CreateAssignmentCommandOutput;
    };
  };
}
