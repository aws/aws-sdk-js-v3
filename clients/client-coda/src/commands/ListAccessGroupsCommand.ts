// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListAccessGroupsInput, ListAccessGroupsOutput } from "../models/models_0";
import { ListAccessGroups$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListAccessGroupsCommand}.
 */
export interface ListAccessGroupsCommandInput extends ListAccessGroupsInput {}
/**
 * @public
 *
 * The output of {@link ListAccessGroupsCommand}.
 */
export interface ListAccessGroupsCommandOutput extends ListAccessGroupsOutput, __MetadataBearer {}

/**
 * <p>Lists your access groups.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, ListAccessGroupsCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, ListAccessGroupsCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = { // ListAccessGroupsInput
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 *   Name: [ // StringFilterList
 *     { // StringFilter
 *       Comparison: "EQUALS" || "CONTAINS", // required
 *       Value: "STRING_VALUE",
 *     },
 *   ],
 *   CapabilityGrantArn: [
 *     {
 *       Comparison: "EQUALS" || "CONTAINS", // required
 *       Value: "STRING_VALUE",
 *     },
 *   ],
 *   LinkedAccountArn: [
 *     {
 *       Comparison: "EQUALS" || "CONTAINS", // required
 *       Value: "STRING_VALUE",
 *     },
 *   ],
 * };
 * const command = new ListAccessGroupsCommand(input);
 * const response = await client.send(command);
 * // { // ListAccessGroupsOutput
 * //   NextToken: "STRING_VALUE",
 * //   AccessGroups: [ // AccessGroupSummaryList // required
 * //     { // AccessGroupSummary
 * //       AccessGroupArn: "STRING_VALUE", // required
 * //       Name: "STRING_VALUE", // required
 * //       CreatedAt: new Date("TIMESTAMP"), // required
 * //       UpdatedAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param ListAccessGroupsCommandInput - {@link ListAccessGroupsCommandInput}
 * @returns {@link ListAccessGroupsCommandOutput}
 * @see {@link ListAccessGroupsCommandInput} for command's `input` shape.
 * @see {@link ListAccessGroupsCommandOutput} for command's `response` shape.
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
export class ListAccessGroupsCommand extends command<ListAccessGroupsCommandInput, ListAccessGroupsCommandOutput>(
  _ep0,
  _mw0,
  "ListAccessGroups",
  ListAccessGroups$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListAccessGroupsInput;
      output: ListAccessGroupsOutput;
    };
    sdk: {
      input: ListAccessGroupsCommandInput;
      output: ListAccessGroupsCommandOutput;
    };
  };
}
