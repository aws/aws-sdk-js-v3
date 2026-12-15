// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteProfileEntryInput } from "../models/models_0";
import { DeleteProfileEntry$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteProfileEntryCommand}.
 */
export interface DeleteProfileEntryCommandInput extends DeleteProfileEntryInput {}
/**
 * @public
 *
 * The output of {@link DeleteProfileEntryCommand}.
 */
export interface DeleteProfileEntryCommandOutput extends __MetadataBearer {}

/**
 * Removes a profile entry, unbinding the extension from the profile.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudExtensionsClient, DeleteProfileEntryCommand } from "@aws-sdk/client-cloudextensions"; // ES Modules import
 * // const { CloudExtensionsClient, DeleteProfileEntryCommand } = require("@aws-sdk/client-cloudextensions"); // CommonJS import
 * // import type { CloudExtensionsClientConfig } from "@aws-sdk/client-cloudextensions";
 * const config = {}; // type is CloudExtensionsClientConfig
 * const client = new CloudExtensionsClient(config);
 * const input = { // DeleteProfileEntryInput
 *   identifier: "STRING_VALUE", // required
 *   profileIdentifier: "STRING_VALUE", // required
 * };
 * const command = new DeleteProfileEntryCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteProfileEntryCommandInput - {@link DeleteProfileEntryCommandInput}
 * @returns {@link DeleteProfileEntryCommandOutput}
 * @see {@link DeleteProfileEntryCommandInput} for command's `input` shape.
 * @see {@link DeleteProfileEntryCommandOutput} for command's `response` shape.
 * @see {@link CloudExtensionsClientResolvedConfig | config} for CloudExtensionsClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *  The request conflicts with the current state of the resource.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The specified resource does not exist or the caller does not have permission to access it.
 *
 * @throws {@link ValidationException} (client fault)
 *  The request was malformed or contained invalid parameter values.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller does not have permission to perform the operation.
 *
 * @throws {@link InternalServerException} (server fault)
 *  The service couldn't process the request because of an internal error. Retry with capped exponential backoff and jitter.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request rate exceeded a limit. Retry with capped exponential backoff and jitter.
 *
 * @throws {@link CloudExtensionsServiceException}
 * <p>Base exception class for all service exceptions from CloudExtensions service.</p>
 *
 *
 * @public
 */
export class DeleteProfileEntryCommand extends command<DeleteProfileEntryCommandInput, DeleteProfileEntryCommandOutput>(
  _ep0,
  _mw0,
  "DeleteProfileEntry",
  DeleteProfileEntry$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteProfileEntryInput;
      output: {};
    };
    sdk: {
      input: DeleteProfileEntryCommandInput;
      output: DeleteProfileEntryCommandOutput;
    };
  };
}
