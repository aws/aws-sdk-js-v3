// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetNetworkConnectorRequest, GetNetworkConnectorResponse } from "../models/models_0";
import { GetNetworkConnector$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetNetworkConnectorCommand}.
 */
export interface GetNetworkConnectorCommandInput extends GetNetworkConnectorRequest {}
/**
 * @public
 *
 * The output of {@link GetNetworkConnectorCommand}.
 */
export interface GetNetworkConnectorCommandOutput extends GetNetworkConnectorResponse, __MetadataBearer {}

/**
 * <p>Retrieves a network connector.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, GetNetworkConnectorCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, GetNetworkConnectorCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // GetNetworkConnectorRequest
 *   NetworkConnectorName: "STRING_VALUE", // required
 * };
 * const command = new GetNetworkConnectorCommand(input);
 * const response = await client.send(command);
 * // { // GetNetworkConnectorResponse
 * //   NetworkConnectorName: "STRING_VALUE", // required
 * //   NetworkConnectorArn: "STRING_VALUE", // required
 * //   SubnetIds: [ // SubnetIdList // required
 * //     "STRING_VALUE",
 * //   ],
 * //   SecurityGroupIds: [ // SecurityGroupIdList // required
 * //     "STRING_VALUE",
 * //   ],
 * //   NetworkConnectorRoleArn: "STRING_VALUE", // required
 * //   Status: "CREATING" || "ACTIVE" || "CREATE_FAILED" || "UPDATING" || "UPDATE_FAILED" || "DELETING" || "DELETE_FAILED", // required
 * //   StatusReason: "STRING_VALUE",
 * //   CreatedAt: new Date("TIMESTAMP"), // required
 * //   UpdatedAt: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param GetNetworkConnectorCommandInput - {@link GetNetworkConnectorCommandInput}
 * @returns {@link GetNetworkConnectorCommandOutput}
 * @see {@link GetNetworkConnectorCommandInput} for command's `input` shape.
 * @see {@link GetNetworkConnectorCommandOutput} for command's `response` shape.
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
export class GetNetworkConnectorCommand extends command<GetNetworkConnectorCommandInput, GetNetworkConnectorCommandOutput>(
  _ep0,
  _mw0,
  "GetNetworkConnector",
  GetNetworkConnector$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetNetworkConnectorRequest;
      output: GetNetworkConnectorResponse;
    };
    sdk: {
      input: GetNetworkConnectorCommandInput;
      output: GetNetworkConnectorCommandOutput;
    };
  };
}
