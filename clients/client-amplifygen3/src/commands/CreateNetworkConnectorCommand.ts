// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateNetworkConnectorRequest, CreateNetworkConnectorResponse } from "../models/models_0";
import { CreateNetworkConnector$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateNetworkConnectorCommand}.
 */
export interface CreateNetworkConnectorCommandInput extends CreateNetworkConnectorRequest {}
/**
 * @public
 *
 * The output of {@link CreateNetworkConnectorCommand}.
 */
export interface CreateNetworkConnectorCommandOutput extends CreateNetworkConnectorResponse, __MetadataBearer {}

/**
 * <p>Creates a network connector that provides a Gen 3 app with access to a virtual private cloud (VPC).</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, CreateNetworkConnectorCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, CreateNetworkConnectorCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // CreateNetworkConnectorRequest
 *   NetworkConnectorName: "STRING_VALUE", // required
 *   SubnetIds: [ // SubnetIdList // required
 *     "STRING_VALUE",
 *   ],
 *   SecurityGroupIds: [ // SecurityGroupIdList // required
 *     "STRING_VALUE",
 *   ],
 *   NetworkConnectorRoleArn: "STRING_VALUE", // required
 *   Tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new CreateNetworkConnectorCommand(input);
 * const response = await client.send(command);
 * // { // CreateNetworkConnectorResponse
 * //   Status: "CREATING" || "ACTIVE" || "CREATE_FAILED" || "UPDATING" || "UPDATE_FAILED" || "DELETING" || "DELETE_FAILED", // required
 * // };
 *
 * ```
 *
 * @param CreateNetworkConnectorCommandInput - {@link CreateNetworkConnectorCommandInput}
 * @returns {@link CreateNetworkConnectorCommandOutput}
 * @see {@link CreateNetworkConnectorCommandInput} for command's `input` shape.
 * @see {@link CreateNetworkConnectorCommandOutput} for command's `response` shape.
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
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request would exceed a service quota for your account.</p>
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
export class CreateNetworkConnectorCommand extends command<CreateNetworkConnectorCommandInput, CreateNetworkConnectorCommandOutput>(
  _ep0,
  _mw0,
  "CreateNetworkConnector",
  CreateNetworkConnector$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateNetworkConnectorRequest;
      output: CreateNetworkConnectorResponse;
    };
    sdk: {
      input: CreateNetworkConnectorCommandInput;
      output: CreateNetworkConnectorCommandOutput;
    };
  };
}
