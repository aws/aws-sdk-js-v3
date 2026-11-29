// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteNodeInput, DeleteNodeOutput } from "../models/models_0";
import { DeleteNode$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteNodeCommand}.
 */
export interface DeleteNodeCommandInput extends DeleteNodeInput {}
/**
 * @public
 *
 * The output of {@link DeleteNodeCommand}.
 */
export interface DeleteNodeCommandOutput extends DeleteNodeOutput, __MetadataBearer {}

/**
 * Deletes the specified node from an appliance.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupExternalClient, DeleteNodeCommand } from "@aws-sdk/client-backup-external"; // ES Modules import
 * // const { BackupExternalClient, DeleteNodeCommand } = require("@aws-sdk/client-backup-external"); // CommonJS import
 * // import type { BackupExternalClientConfig } from "@aws-sdk/client-backup-external";
 * const config = {}; // type is BackupExternalClientConfig
 * const client = new BackupExternalClient(config);
 * const input = { // DeleteNodeInput
 *   ApplianceArn: "STRING_VALUE", // required
 *   NodeArn: "STRING_VALUE", // required
 * };
 * const command = new DeleteNodeCommand(input);
 * const response = await client.send(command);
 * // { // DeleteNodeOutput
 * //   ApplianceArn: "STRING_VALUE", // required
 * //   NodeArn: "STRING_VALUE", // required
 * //   NodeManagementStatus: "PENDING_VERIFICATION" || "PENDING_NODE_ADDITION" || "AVAILABLE" || "FAILED" || "UPDATING" || "DELETING" || "DELETED", // required
 * // };
 *
 * ```
 *
 * @param DeleteNodeCommandInput - {@link DeleteNodeCommandInput}
 * @returns {@link DeleteNodeCommandOutput}
 * @see {@link DeleteNodeCommandInput} for command's `input` shape.
 * @see {@link DeleteNodeCommandOutput} for command's `response` shape.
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
export class DeleteNodeCommand extends command<DeleteNodeCommandInput, DeleteNodeCommandOutput>(
  _ep0,
  _mw0,
  "DeleteNode",
  DeleteNode$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteNodeInput;
      output: DeleteNodeOutput;
    };
    sdk: {
      input: DeleteNodeCommandInput;
      output: DeleteNodeCommandOutput;
    };
  };
}
