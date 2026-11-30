// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { AssociateDiskInput, AssociateDiskOutput } from "../models/models_0";
import { AssociateDisk$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AssociateDiskCommand}.
 */
export interface AssociateDiskCommandInput extends AssociateDiskInput {}
/**
 * @public
 *
 * The output of {@link AssociateDiskCommand}.
 */
export interface AssociateDiskCommandOutput extends AssociateDiskOutput, __MetadataBearer {}

/**
 * Associates a disk with the specified appliance node for data or metadata storage.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupExternalClient, AssociateDiskCommand } from "@aws-sdk/client-backup-external"; // ES Modules import
 * // const { BackupExternalClient, AssociateDiskCommand } = require("@aws-sdk/client-backup-external"); // CommonJS import
 * // import type { BackupExternalClientConfig } from "@aws-sdk/client-backup-external";
 * const config = {}; // type is BackupExternalClientConfig
 * const client = new BackupExternalClient(config);
 * const input = { // AssociateDiskInput
 *   ApplianceArn: "STRING_VALUE", // required
 *   NodeArn: "STRING_VALUE", // required
 *   DiskIdentifier: "STRING_VALUE", // required
 *   DiskType: "DATA" || "METADATA", // required
 * };
 * const command = new AssociateDiskCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param AssociateDiskCommandInput - {@link AssociateDiskCommandInput}
 * @returns {@link AssociateDiskCommandOutput}
 * @see {@link AssociateDiskCommandInput} for command's `input` shape.
 * @see {@link AssociateDiskCommandOutput} for command's `response` shape.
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
export class AssociateDiskCommand extends command<AssociateDiskCommandInput, AssociateDiskCommandOutput>(
  _ep0,
  _mw0,
  "AssociateDisk",
  AssociateDisk$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AssociateDiskInput;
      output: {};
    };
    sdk: {
      input: AssociateDiskCommandInput;
      output: AssociateDiskCommandOutput;
    };
  };
}
