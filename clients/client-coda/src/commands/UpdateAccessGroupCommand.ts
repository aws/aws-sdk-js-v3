// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateAccessGroupInput, UpdateAccessGroupOutput } from "../models/models_0";
import { UpdateAccessGroup$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateAccessGroupCommand}.
 */
export interface UpdateAccessGroupCommandInput extends UpdateAccessGroupInput {}
/**
 * @public
 *
 * The output of {@link UpdateAccessGroupCommand}.
 */
export interface UpdateAccessGroupCommandOutput extends UpdateAccessGroupOutput, __MetadataBearer {}

/**
 * <p>Updates the name or description of the specified access group.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, UpdateAccessGroupCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, UpdateAccessGroupCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = { // UpdateAccessGroupInput
 *   ClientToken: "STRING_VALUE",
 *   AccessGroupArn: "STRING_VALUE", // required
 *   Name: "STRING_VALUE",
 *   Description: "STRING_VALUE",
 * };
 * const command = new UpdateAccessGroupCommand(input);
 * const response = await client.send(command);
 * // { // UpdateAccessGroupOutput
 * //   AccessGroup: { // AccessGroupDetail
 * //     AccessGroupArn: "STRING_VALUE", // required
 * //     Name: "STRING_VALUE", // required
 * //     CreatedAt: new Date("TIMESTAMP"), // required
 * //     UpdatedAt: new Date("TIMESTAMP"), // required
 * //     Description: "STRING_VALUE",
 * //     Tags: { // TagMap
 * //       "<keys>": "STRING_VALUE",
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param UpdateAccessGroupCommandInput - {@link UpdateAccessGroupCommandInput}
 * @returns {@link UpdateAccessGroupCommandOutput}
 * @see {@link UpdateAccessGroupCommandInput} for command's `input` shape.
 * @see {@link UpdateAccessGroupCommandOutput} for command's `response` shape.
 * @see {@link CODAClientResolvedConfig | config} for CODAClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have permission to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request was rejected because it conflicts with the current state of the resource.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed because of an unexpected server-side error.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The request was rejected because it referenced a resource that does not exist.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was rejected because of throttling.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request was rejected because the input is not valid.</p>
 *
 * @throws {@link CODAServiceException}
 * <p>Base exception class for all service exceptions from CODA service.</p>
 *
 *
 * @public
 */
export class UpdateAccessGroupCommand extends command<UpdateAccessGroupCommandInput, UpdateAccessGroupCommandOutput>(
  _ep0,
  _mw0,
  "UpdateAccessGroup",
  UpdateAccessGroup$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateAccessGroupInput;
      output: UpdateAccessGroupOutput;
    };
    sdk: {
      input: UpdateAccessGroupCommandInput;
      output: UpdateAccessGroupCommandOutput;
    };
  };
}
