// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteNetworkConnectorRequest, DeleteNetworkConnectorResponse } from "../models/models_0";
import { DeleteNetworkConnector$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteNetworkConnectorCommand}.
 */
export interface DeleteNetworkConnectorCommandInput extends DeleteNetworkConnectorRequest {}
/**
 * @public
 *
 * The output of {@link DeleteNetworkConnectorCommand}.
 */
export interface DeleteNetworkConnectorCommandOutput extends DeleteNetworkConnectorResponse, __MetadataBearer {}

/**
 * Deletes a network connector.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, DeleteNetworkConnectorCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, DeleteNetworkConnectorCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // DeleteNetworkConnectorRequest
 *   NetworkConnectorName: "STRING_VALUE", // required
 * };
 * const command = new DeleteNetworkConnectorCommand(input);
 * const response = await client.send(command);
 * // { // DeleteNetworkConnectorResponse
 * //   Status: "CREATING" || "ACTIVE" || "CREATE_FAILED" || "UPDATING" || "UPDATE_FAILED" || "DELETING" || "DELETE_FAILED", // required
 * // };
 *
 * ```
 *
 * @param DeleteNetworkConnectorCommandInput - {@link DeleteNetworkConnectorCommandInput}
 * @returns {@link DeleteNetworkConnectorCommandOutput}
 * @see {@link DeleteNetworkConnectorCommandInput} for command's `input` shape.
 * @see {@link DeleteNetworkConnectorCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient permissions to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request conflicts with the current state of the resource.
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
export class DeleteNetworkConnectorCommand extends command<DeleteNetworkConnectorCommandInput, DeleteNetworkConnectorCommandOutput>(
  _ep0,
  _mw0,
  "DeleteNetworkConnector",
  DeleteNetworkConnector$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteNetworkConnectorRequest;
      output: DeleteNetworkConnectorResponse;
    };
    sdk: {
      input: DeleteNetworkConnectorCommandInput;
      output: DeleteNetworkConnectorCommandOutput;
    };
  };
}
