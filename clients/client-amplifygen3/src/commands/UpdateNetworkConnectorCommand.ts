// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateNetworkConnectorRequest, UpdateNetworkConnectorResponse } from "../models/models_0";
import { UpdateNetworkConnector$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateNetworkConnectorCommand}.
 */
export interface UpdateNetworkConnectorCommandInput extends UpdateNetworkConnectorRequest {}
/**
 * @public
 *
 * The output of {@link UpdateNetworkConnectorCommand}.
 */
export interface UpdateNetworkConnectorCommandOutput extends UpdateNetworkConnectorResponse, __MetadataBearer {}

/**
 * Updates a network connector.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, UpdateNetworkConnectorCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, UpdateNetworkConnectorCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // UpdateNetworkConnectorRequest
 *   NetworkConnectorName: "STRING_VALUE", // required
 *   SubnetIds: [ // SubnetIdList
 *     "STRING_VALUE",
 *   ],
 *   SecurityGroupIds: [ // SecurityGroupIdList
 *     "STRING_VALUE",
 *   ],
 *   NetworkConnectorRoleArn: "STRING_VALUE",
 * };
 * const command = new UpdateNetworkConnectorCommand(input);
 * const response = await client.send(command);
 * // { // UpdateNetworkConnectorResponse
 * //   Status: "CREATING" || "ACTIVE" || "CREATE_FAILED" || "UPDATING" || "UPDATE_FAILED" || "DELETING" || "DELETE_FAILED", // required
 * // };
 *
 * ```
 *
 * @param UpdateNetworkConnectorCommandInput - {@link UpdateNetworkConnectorCommandInput}
 * @returns {@link UpdateNetworkConnectorCommandOutput}
 * @see {@link UpdateNetworkConnectorCommandInput} for command's `input` shape.
 * @see {@link UpdateNetworkConnectorCommandOutput} for command's `response` shape.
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
export class UpdateNetworkConnectorCommand extends command<UpdateNetworkConnectorCommandInput, UpdateNetworkConnectorCommandOutput>(
  _ep0,
  _mw0,
  "UpdateNetworkConnector",
  UpdateNetworkConnector$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateNetworkConnectorRequest;
      output: UpdateNetworkConnectorResponse;
    };
    sdk: {
      input: UpdateNetworkConnectorCommandInput;
      output: UpdateNetworkConnectorCommandOutput;
    };
  };
}
