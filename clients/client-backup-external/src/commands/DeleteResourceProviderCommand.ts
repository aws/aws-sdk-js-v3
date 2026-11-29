// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteResourceProviderInput, DeleteResourceProviderOutput } from "../models/models_0";
import { DeleteResourceProvider$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteResourceProviderCommand}.
 */
export interface DeleteResourceProviderCommandInput extends DeleteResourceProviderInput {}
/**
 * @public
 *
 * The output of {@link DeleteResourceProviderCommand}.
 */
export interface DeleteResourceProviderCommandOutput extends DeleteResourceProviderOutput, __MetadataBearer {}

/**
 * Deletes the specified resource provider.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupExternalClient, DeleteResourceProviderCommand } from "@aws-sdk/client-backup-external"; // ES Modules import
 * // const { BackupExternalClient, DeleteResourceProviderCommand } = require("@aws-sdk/client-backup-external"); // CommonJS import
 * // import type { BackupExternalClientConfig } from "@aws-sdk/client-backup-external";
 * const config = {}; // type is BackupExternalClientConfig
 * const client = new BackupExternalClient(config);
 * const input = { // DeleteResourceProviderInput
 *   Arn: "STRING_VALUE", // required
 * };
 * const command = new DeleteResourceProviderCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteResourceProviderCommandInput - {@link DeleteResourceProviderCommandInput}
 * @returns {@link DeleteResourceProviderCommandOutput}
 * @see {@link DeleteResourceProviderCommandInput} for command's `input` shape.
 * @see {@link DeleteResourceProviderCommandOutput} for command's `response` shape.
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
export class DeleteResourceProviderCommand extends command<DeleteResourceProviderCommandInput, DeleteResourceProviderCommandOutput>(
  _ep0,
  _mw0,
  "DeleteResourceProvider",
  DeleteResourceProvider$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteResourceProviderInput;
      output: {};
    };
    sdk: {
      input: DeleteResourceProviderCommandInput;
      output: DeleteResourceProviderCommandOutput;
    };
  };
}
