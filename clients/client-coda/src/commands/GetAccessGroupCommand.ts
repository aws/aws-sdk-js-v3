// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetAccessGroupInput, GetAccessGroupOutput } from "../models/models_0";
import { GetAccessGroup$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetAccessGroupCommand}.
 */
export interface GetAccessGroupCommandInput extends GetAccessGroupInput {}
/**
 * @public
 *
 * The output of {@link GetAccessGroupCommand}.
 */
export interface GetAccessGroupCommandOutput extends GetAccessGroupOutput, __MetadataBearer {}

/**
 * <p>Returns the specified access group.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, GetAccessGroupCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, GetAccessGroupCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = { // GetAccessGroupInput
 *   AccessGroupArn: "STRING_VALUE", // required
 * };
 * const command = new GetAccessGroupCommand(input);
 * const response = await client.send(command);
 * // { // GetAccessGroupOutput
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
 * @param GetAccessGroupCommandInput - {@link GetAccessGroupCommandInput}
 * @returns {@link GetAccessGroupCommandOutput}
 * @see {@link GetAccessGroupCommandInput} for command's `input` shape.
 * @see {@link GetAccessGroupCommandOutput} for command's `response` shape.
 * @see {@link CODAClientResolvedConfig | config} for CODAClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have permission to perform this action.</p>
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
export class GetAccessGroupCommand extends command<GetAccessGroupCommandInput, GetAccessGroupCommandOutput>(
  _ep0,
  _mw0,
  "GetAccessGroup",
  GetAccessGroup$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetAccessGroupInput;
      output: GetAccessGroupOutput;
    };
    sdk: {
      input: GetAccessGroupCommandInput;
      output: GetAccessGroupCommandOutput;
    };
  };
}
