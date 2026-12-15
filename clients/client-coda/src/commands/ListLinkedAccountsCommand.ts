// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListLinkedAccountsInput, ListLinkedAccountsOutput } from "../models/models_0";
import { ListLinkedAccounts$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListLinkedAccountsCommand}.
 */
export interface ListLinkedAccountsCommandInput extends ListLinkedAccountsInput {}
/**
 * @public
 *
 * The output of {@link ListLinkedAccountsCommand}.
 */
export interface ListLinkedAccountsCommandOutput extends ListLinkedAccountsOutput, __MetadataBearer {}

/**
 * <p>Lists your linked accounts, which are the accounts that you have capability grants for.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, ListLinkedAccountsCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, ListLinkedAccountsCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = { // ListLinkedAccountsInput
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 *   DisplayName: [ // StringFilterList
 *     { // StringFilter
 *       Comparison: "EQUALS" || "CONTAINS", // required
 *       Value: "STRING_VALUE",
 *     },
 *   ],
 * };
 * const command = new ListLinkedAccountsCommand(input);
 * const response = await client.send(command);
 * // { // ListLinkedAccountsOutput
 * //   NextToken: "STRING_VALUE",
 * //   LinkedAccounts: [ // LinkedAccountSummaryList // required
 * //     { // LinkedAccountSummary
 * //       LinkedAccountArn: "STRING_VALUE", // required
 * //       DisplayName: "STRING_VALUE",
 * //       CreatedAt: new Date("TIMESTAMP"), // required
 * //       UpdatedAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param ListLinkedAccountsCommandInput - {@link ListLinkedAccountsCommandInput}
 * @returns {@link ListLinkedAccountsCommandOutput}
 * @see {@link ListLinkedAccountsCommandInput} for command's `input` shape.
 * @see {@link ListLinkedAccountsCommandOutput} for command's `response` shape.
 * @see {@link CODAClientResolvedConfig | config} for CODAClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have permission to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed because of an unexpected server-side error.</p>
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
export class ListLinkedAccountsCommand extends command<ListLinkedAccountsCommandInput, ListLinkedAccountsCommandOutput>(
  _ep0,
  _mw0,
  "ListLinkedAccounts",
  ListLinkedAccounts$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListLinkedAccountsInput;
      output: ListLinkedAccountsOutput;
    };
    sdk: {
      input: ListLinkedAccountsCommandInput;
      output: ListLinkedAccountsCommandOutput;
    };
  };
}
