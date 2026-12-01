// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteGitConnectionRequest } from "../models/models_0";
import { DeleteGitConnection$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteGitConnectionCommand}.
 */
export interface DeleteGitConnectionCommandInput extends DeleteGitConnectionRequest {}
/**
 * @public
 *
 * The output of {@link DeleteGitConnectionCommand}.
 */
export interface DeleteGitConnectionCommandOutput extends __MetadataBearer {}

/**
 * <p>Deletes a Git connection, so that the service can no longer access repositories through it. This operation doesn't remove the app installation or authorization from your Git provider account. To remove them, use your Git provider's settings. If the connection doesn't exist, the operation succeeds and does nothing.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, DeleteGitConnectionCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, DeleteGitConnectionCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // DeleteGitConnectionRequest
 *   Provider: "GITHUB" || "GITLAB", // required
 *   Owner: "STRING_VALUE", // required
 * };
 * const command = new DeleteGitConnectionCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteGitConnectionCommandInput - {@link DeleteGitConnectionCommandInput}
 * @returns {@link DeleteGitConnectionCommandOutput}
 * @see {@link DeleteGitConnectionCommandInput} for command's `input` shape.
 * @see {@link DeleteGitConnectionCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal error occurred. Retry the request.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because the request rate exceeds the allowed limit.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request contains invalid parameters or is otherwise malformed.</p>
 *
 * @throws {@link AmplifyGen3ServiceException}
 * <p>Base exception class for all service exceptions from AmplifyGen3 service.</p>
 *
 *
 * @public
 */
export class DeleteGitConnectionCommand extends command<DeleteGitConnectionCommandInput, DeleteGitConnectionCommandOutput>(
  _ep0,
  _mw0,
  "DeleteGitConnection",
  DeleteGitConnection$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteGitConnectionRequest;
      output: {};
    };
    sdk: {
      input: DeleteGitConnectionCommandInput;
      output: DeleteGitConnectionCommandOutput;
    };
  };
}
