// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteResourceTargetInput, DeleteResourceTargetOutput } from "../models/models_0";
import { DeleteResourceTarget$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteResourceTargetCommand}.
 */
export interface DeleteResourceTargetCommandInput extends DeleteResourceTargetInput {}
/**
 * @public
 *
 * The output of {@link DeleteResourceTargetCommand}.
 */
export interface DeleteResourceTargetCommandOutput extends DeleteResourceTargetOutput, __MetadataBearer {}

/**
 * Deletes the specified resource target.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupExternalClient, DeleteResourceTargetCommand } from "@aws-sdk/client-backup-external"; // ES Modules import
 * // const { BackupExternalClient, DeleteResourceTargetCommand } = require("@aws-sdk/client-backup-external"); // CommonJS import
 * // import type { BackupExternalClientConfig } from "@aws-sdk/client-backup-external";
 * const config = {}; // type is BackupExternalClientConfig
 * const client = new BackupExternalClient(config);
 * const input = { // DeleteResourceTargetInput
 *   Arn: "STRING_VALUE", // required
 * };
 * const command = new DeleteResourceTargetCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteResourceTargetCommandInput - {@link DeleteResourceTargetCommandInput}
 * @returns {@link DeleteResourceTargetCommandOutput}
 * @see {@link DeleteResourceTargetCommandInput} for command's `input` shape.
 * @see {@link DeleteResourceTargetCommandOutput} for command's `response` shape.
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
export class DeleteResourceTargetCommand extends command<DeleteResourceTargetCommandInput, DeleteResourceTargetCommandOutput>(
  _ep0,
  _mw0,
  "DeleteResourceTarget",
  DeleteResourceTarget$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteResourceTargetInput;
      output: {};
    };
    sdk: {
      input: DeleteResourceTargetCommandInput;
      output: DeleteResourceTargetCommandOutput;
    };
  };
}
