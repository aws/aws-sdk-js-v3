// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetLinkedAccountInput, GetLinkedAccountOutput } from "../models/models_0";
import { GetLinkedAccount$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetLinkedAccountCommand}.
 */
export interface GetLinkedAccountCommandInput extends GetLinkedAccountInput {}
/**
 * @public
 *
 * The output of {@link GetLinkedAccountCommand}.
 */
export interface GetLinkedAccountCommandOutput extends GetLinkedAccountOutput, __MetadataBearer {}

/**
 * <p>Returns the specified linked account.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, GetLinkedAccountCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, GetLinkedAccountCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = { // GetLinkedAccountInput
 *   LinkedAccountArn: "STRING_VALUE", // required
 * };
 * const command = new GetLinkedAccountCommand(input);
 * const response = await client.send(command);
 * // { // GetLinkedAccountOutput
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
 * @param GetLinkedAccountCommandInput - {@link GetLinkedAccountCommandInput}
 * @returns {@link GetLinkedAccountCommandOutput}
 * @see {@link GetLinkedAccountCommandInput} for command's `input` shape.
 * @see {@link GetLinkedAccountCommandOutput} for command's `response` shape.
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
export class GetLinkedAccountCommand extends command<GetLinkedAccountCommandInput, GetLinkedAccountCommandOutput>(
  _ep0,
  _mw0,
  "GetLinkedAccount",
  GetLinkedAccount$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetLinkedAccountInput;
      output: GetLinkedAccountOutput;
    };
    sdk: {
      input: GetLinkedAccountCommandInput;
      output: GetLinkedAccountCommandOutput;
    };
  };
}
