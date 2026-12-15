// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateRemoteSourceActionRequest, UpdateRemoteSourceActionResponse } from "../models/models_0";
import { UpdateRemoteSourceAction$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateRemoteSourceActionCommand}.
 */
export interface UpdateRemoteSourceActionCommandInput extends UpdateRemoteSourceActionRequest {}
/**
 * @public
 *
 * The output of {@link UpdateRemoteSourceActionCommand}.
 */
export interface UpdateRemoteSourceActionCommandOutput extends UpdateRemoteSourceActionResponse, __MetadataBearer {}

/**
 * Updates a source action.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { MgnClient, UpdateRemoteSourceActionCommand } from "@aws-sdk/client-mgn"; // ES Modules import
 * // const { MgnClient, UpdateRemoteSourceActionCommand } = require("@aws-sdk/client-mgn"); // CommonJS import
 * // import type { MgnClientConfig } from "@aws-sdk/client-mgn";
 * const config = {}; // type is MgnClientConfig
 * const client = new MgnClient(config);
 * const input = { // UpdateRemoteSourceActionRequest
 *   remoteSourceActionID: "STRING_VALUE", // required
 *   name: "STRING_VALUE",
 *   description: "STRING_VALUE",
 *   ssmParameterName: "STRING_VALUE",
 *   timeoutSeconds: Number("int"),
 *   operatingSystem: "STRING_VALUE",
 *   accountID: "STRING_VALUE",
 * };
 * const command = new UpdateRemoteSourceActionCommand(input);
 * const response = await client.send(command);
 * // { // UpdateRemoteSourceActionResponse
 * //   remoteSourceActionID: "STRING_VALUE",
 * //   arn: "STRING_VALUE",
 * //   name: "STRING_VALUE",
 * //   description: "STRING_VALUE",
 * //   ssmParameterName: "STRING_VALUE",
 * //   timeoutSeconds: Number("int"),
 * //   operatingSystem: "STRING_VALUE",
 * //   tags: { // TagsMap
 * //     "<keys>": "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param UpdateRemoteSourceActionCommandInput - {@link UpdateRemoteSourceActionCommandInput}
 * @returns {@link UpdateRemoteSourceActionCommandOutput}
 * @see {@link UpdateRemoteSourceActionCommandInput} for command's `input` shape.
 * @see {@link UpdateRemoteSourceActionCommandOutput} for command's `response` shape.
 * @see {@link MgnClientResolvedConfig | config} for MgnClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request could not be completed due to a conflict with the current state of the target resource.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * Resource not found exception.
 *
 * @throws {@link UninitializedAccountException} (client fault)
 *
 * Uninitialized account exception.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * Validate exception.
 *
 * @throws {@link MgnServiceException}
 *
 * Base exception class for all service exceptions from Mgn service.
 *
 * @public
 */
export class UpdateRemoteSourceActionCommand extends command<UpdateRemoteSourceActionCommandInput, UpdateRemoteSourceActionCommandOutput>(
  _ep0,
  _mw0,
  "UpdateRemoteSourceAction",
  UpdateRemoteSourceAction$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateRemoteSourceActionRequest;
      output: UpdateRemoteSourceActionResponse;
    };
    sdk: {
      input: UpdateRemoteSourceActionCommandInput;
      output: UpdateRemoteSourceActionCommandOutput;
    };
  };
}
