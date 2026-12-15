// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteSourceUploadRequest } from "../models/models_0";
import { DeleteSourceUpload$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteSourceUploadCommand}.
 */
export interface DeleteSourceUploadCommandInput extends DeleteSourceUploadRequest {}
/**
 * @public
 *
 * The output of {@link DeleteSourceUploadCommand}.
 */
export interface DeleteSourceUploadCommandOutput extends __MetadataBearer {}

/**
 * <p>Deletes a source upload.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, DeleteSourceUploadCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, DeleteSourceUploadCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // DeleteSourceUploadRequest
 *   SourceUploadId: "STRING_VALUE", // required
 * };
 * const command = new DeleteSourceUploadCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteSourceUploadCommandInput - {@link DeleteSourceUploadCommandInput}
 * @returns {@link DeleteSourceUploadCommandOutput}
 * @see {@link DeleteSourceUploadCommandInput} for command's `input` shape.
 * @see {@link DeleteSourceUploadCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal error occurred. Retry the request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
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
export class DeleteSourceUploadCommand extends command<DeleteSourceUploadCommandInput, DeleteSourceUploadCommandOutput>(
  _ep0,
  _mw0,
  "DeleteSourceUpload",
  DeleteSourceUpload$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteSourceUploadRequest;
      output: {};
    };
    sdk: {
      input: DeleteSourceUploadCommandInput;
      output: DeleteSourceUploadCommandOutput;
    };
  };
}
