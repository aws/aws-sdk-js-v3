// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteIntegrationConnectionRequest, DeleteIntegrationConnectionResponse } from "../models/models_0";
import { DeleteIntegrationConnection$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteIntegrationConnectionCommand}.
 */
export interface DeleteIntegrationConnectionCommandInput extends DeleteIntegrationConnectionRequest {}
/**
 * @public
 *
 * The output of {@link DeleteIntegrationConnectionCommand}.
 */
export interface DeleteIntegrationConnectionCommandOutput extends DeleteIntegrationConnectionResponse, __MetadataBearer {}

/**
 * Deletes an integration connection.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, DeleteIntegrationConnectionCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, DeleteIntegrationConnectionCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // DeleteIntegrationConnectionRequest
 *   ConnectionId: "STRING_VALUE", // required
 * };
 * const command = new DeleteIntegrationConnectionCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteIntegrationConnectionCommandInput - {@link DeleteIntegrationConnectionCommandInput}
 * @returns {@link DeleteIntegrationConnectionCommandOutput}
 * @see {@link DeleteIntegrationConnectionCommandInput} for command's `input` shape.
 * @see {@link DeleteIntegrationConnectionCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient permissions to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal error occurred. Retry the request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The requested resource was not found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied because the request rate exceeds the allowed limit.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request contains invalid parameters or is otherwise malformed.
 *
 * @throws {@link AmplifyGen3ServiceException}
 *
 * Base exception class for all service exceptions from AmplifyGen3 service.
 *
 * @public
 */
export class DeleteIntegrationConnectionCommand extends command<DeleteIntegrationConnectionCommandInput, DeleteIntegrationConnectionCommandOutput>(
  _ep0,
  _mw0,
  "DeleteIntegrationConnection",
  DeleteIntegrationConnection$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteIntegrationConnectionRequest;
      output: {};
    };
    sdk: {
      input: DeleteIntegrationConnectionCommandInput;
      output: DeleteIntegrationConnectionCommandOutput;
    };
  };
}
