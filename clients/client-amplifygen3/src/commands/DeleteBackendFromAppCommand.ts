// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteBackendFromAppRequest, DeleteBackendFromAppResponse } from "../models/models_0";
import { DeleteBackendFromApp$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteBackendFromAppCommand}.
 */
export interface DeleteBackendFromAppCommandInput extends DeleteBackendFromAppRequest {}
/**
 * @public
 *
 * The output of {@link DeleteBackendFromAppCommand}.
 */
export interface DeleteBackendFromAppCommandOutput extends DeleteBackendFromAppResponse, __MetadataBearer {}

/**
 * <p>Removes the backend from an app. The app remains as a frontend-only app. The request returns after the backend is detached from the app, and the backend and its branches are deleted asynchronously. This permanently deletes the backend's data. If the app has no backend, the request succeeds.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, DeleteBackendFromAppCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, DeleteBackendFromAppCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // DeleteBackendFromAppRequest
 *   AppName: "STRING_VALUE", // required
 * };
 * const command = new DeleteBackendFromAppCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteBackendFromAppCommandInput - {@link DeleteBackendFromAppCommandInput}
 * @returns {@link DeleteBackendFromAppCommandOutput}
 * @see {@link DeleteBackendFromAppCommandInput} for command's `input` shape.
 * @see {@link DeleteBackendFromAppCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource.</p>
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
export class DeleteBackendFromAppCommand extends command<DeleteBackendFromAppCommandInput, DeleteBackendFromAppCommandOutput>(
  _ep0,
  _mw0,
  "DeleteBackendFromApp",
  DeleteBackendFromApp$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteBackendFromAppRequest;
      output: {};
    };
    sdk: {
      input: DeleteBackendFromAppCommandInput;
      output: DeleteBackendFromAppCommandOutput;
    };
  };
}
