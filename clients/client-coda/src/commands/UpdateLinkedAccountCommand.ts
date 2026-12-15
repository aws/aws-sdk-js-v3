// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateLinkedAccountInput, UpdateLinkedAccountOutput } from "../models/models_0";
import { UpdateLinkedAccount$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateLinkedAccountCommand}.
 */
export interface UpdateLinkedAccountCommandInput extends UpdateLinkedAccountInput {}
/**
 * @public
 *
 * The output of {@link UpdateLinkedAccountCommand}.
 */
export interface UpdateLinkedAccountCommandOutput extends UpdateLinkedAccountOutput, __MetadataBearer {}

/**
 * <p>Updates the display name of the specified linked account.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, UpdateLinkedAccountCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, UpdateLinkedAccountCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = { // UpdateLinkedAccountInput
 *   ClientToken: "STRING_VALUE",
 *   LinkedAccountArn: "STRING_VALUE", // required
 *   DisplayName: "STRING_VALUE",
 * };
 * const command = new UpdateLinkedAccountCommand(input);
 * const response = await client.send(command);
 * // { // UpdateLinkedAccountOutput
 * //   LinkedAccount: { // LinkedAccountDetail
 * //     LinkedAccountArn: "STRING_VALUE", // required
 * //     DisplayName: "STRING_VALUE",
 * //     CreatedAt: new Date("TIMESTAMP"), // required
 * //     UpdatedAt: new Date("TIMESTAMP"), // required
 * //     Tags: { // TagMap
 * //       "<keys>": "STRING_VALUE",
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param UpdateLinkedAccountCommandInput - {@link UpdateLinkedAccountCommandInput}
 * @returns {@link UpdateLinkedAccountCommandOutput}
 * @see {@link UpdateLinkedAccountCommandInput} for command's `input` shape.
 * @see {@link UpdateLinkedAccountCommandOutput} for command's `response` shape.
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
export class UpdateLinkedAccountCommand extends command<UpdateLinkedAccountCommandInput, UpdateLinkedAccountCommandOutput>(
  _ep0,
  _mw0,
  "UpdateLinkedAccount",
  UpdateLinkedAccount$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateLinkedAccountInput;
      output: UpdateLinkedAccountOutput;
    };
    sdk: {
      input: UpdateLinkedAccountCommandInput;
      output: UpdateLinkedAccountCommandOutput;
    };
  };
}
