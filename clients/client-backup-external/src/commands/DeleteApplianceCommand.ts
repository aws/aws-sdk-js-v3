// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteApplianceInput, DeleteApplianceOutput } from "../models/models_0";
import { DeleteAppliance$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteApplianceCommand}.
 */
export interface DeleteApplianceCommandInput extends DeleteApplianceInput {}
/**
 * @public
 *
 * The output of {@link DeleteApplianceCommand}.
 */
export interface DeleteApplianceCommandOutput extends DeleteApplianceOutput, __MetadataBearer {}

/**
 * Deletes the specified appliance.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupExternalClient, DeleteApplianceCommand } from "@aws-sdk/client-backup-external"; // ES Modules import
 * // const { BackupExternalClient, DeleteApplianceCommand } = require("@aws-sdk/client-backup-external"); // CommonJS import
 * // import type { BackupExternalClientConfig } from "@aws-sdk/client-backup-external";
 * const config = {}; // type is BackupExternalClientConfig
 * const client = new BackupExternalClient(config);
 * const input = { // DeleteApplianceInput
 *   ApplianceArn: "STRING_VALUE", // required
 *   Force: true || false,
 * };
 * const command = new DeleteApplianceCommand(input);
 * const response = await client.send(command);
 * // { // DeleteApplianceOutput
 * //   ApplianceArn: "STRING_VALUE", // required
 * //   ApplianceManagementStatus: "PENDING" || "AVAILABLE" || "DELETING" || "DELETED" || "UPDATING" || "DELETE_FAILED" || "DISCONNECTED" || "SUSPENDED", // required
 * // };
 *
 * ```
 *
 * @param DeleteApplianceCommandInput - {@link DeleteApplianceCommandInput}
 * @returns {@link DeleteApplianceCommandOutput}
 * @see {@link DeleteApplianceCommandInput} for command's `input` shape.
 * @see {@link DeleteApplianceCommandOutput} for command's `response` shape.
 * @see {@link BackupExternalClientResolvedConfig | config} for BackupExternalClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The request was denied because you do not have permission to perform the requested operation.
 *
 * @throws {@link ConflictException} (client fault)
 *  The request conflicts with the current state of the specified resource.
 *
 * @throws {@link InternalServerException} (server fault)
 *  The request failed because of an internal server error.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The specified resource was not found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was denied because the request rate is too high.
 *
 * @throws {@link ValidationException} (client fault)
 *  The request contains invalid parameters.
 *
 * @throws {@link BackupExternalServiceException}
 * <p>Base exception class for all service exceptions from BackupExternal service.</p>
 *
 *
 * @public
 */
export class DeleteApplianceCommand extends command<DeleteApplianceCommandInput, DeleteApplianceCommandOutput>(
  _ep0,
  _mw0,
  "DeleteAppliance",
  DeleteAppliance$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteApplianceInput;
      output: DeleteApplianceOutput;
    };
    sdk: {
      input: DeleteApplianceCommandInput;
      output: DeleteApplianceCommandOutput;
    };
  };
}
