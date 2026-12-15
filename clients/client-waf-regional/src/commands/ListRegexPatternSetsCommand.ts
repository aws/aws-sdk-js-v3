// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListRegexPatternSetsRequest, ListRegexPatternSetsResponse } from "../models/models_0";
import { ListRegexPatternSets$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListRegexPatternSetsCommand}.
 */
export interface ListRegexPatternSetsCommandInput extends ListRegexPatternSetsRequest {}
/**
 * @public
 *
 * The output of {@link ListRegexPatternSetsCommand}.
 */
export interface ListRegexPatternSetsCommandOutput extends ListRegexPatternSetsResponse, __MetadataBearer {}

/**
 * > **Note:**
 * >
 * > This is **AWS WAF Classic** documentation. For more information, see [AWS WAF
 * > Classic](https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html) in the developer guide.
 * >
 * > **For the latest version of AWS WAF**, use the AWS WAFV2 API and see the [AWS WAF Developer
 * > Guide](https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html). With the latest version, AWS WAF has a single set of
 * > endpoints for regional and global use.
 *
 *
 *
 * Returns an array of RegexPatternSetSummary objects.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WAFRegionalClient, ListRegexPatternSetsCommand } from "@aws-sdk/client-waf-regional"; // ES Modules import
 * // const { WAFRegionalClient, ListRegexPatternSetsCommand } = require("@aws-sdk/client-waf-regional"); // CommonJS import
 * // import type { WAFRegionalClientConfig } from "@aws-sdk/client-waf-regional";
 * const config = {}; // type is WAFRegionalClientConfig
 * const client = new WAFRegionalClient(config);
 * const input = { // ListRegexPatternSetsRequest
 *   NextMarker: "STRING_VALUE",
 *   Limit: Number("int"),
 * };
 * const command = new ListRegexPatternSetsCommand(input);
 * const response = await client.send(command);
 * // { // ListRegexPatternSetsResponse
 * //   NextMarker: "STRING_VALUE",
 * //   RegexPatternSets: [ // RegexPatternSetSummaries
 * //     { // RegexPatternSetSummary
 * //       RegexPatternSetId: "STRING_VALUE", // required
 * //       Name: "STRING_VALUE", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param ListRegexPatternSetsCommandInput - {@link ListRegexPatternSetsCommandInput}
 * @returns {@link ListRegexPatternSetsCommandOutput}
 * @see {@link ListRegexPatternSetsCommandInput} for command's `input` shape.
 * @see {@link ListRegexPatternSetsCommandOutput} for command's `response` shape.
 * @see {@link WAFRegionalClientResolvedConfig | config} for WAFRegionalClient's `config` shape.
 *
 * @throws {@link WAFInternalErrorException} (server fault)
 *
 * The operation failed because of a system problem, even though the request was valid. Retry your request.
 *
 * @throws {@link WAFInvalidAccountException} (client fault)
 *
 * The operation failed because you tried to create, update, or delete an object by using an invalid account identifier.
 *
 * @throws {@link WAFRegionalServiceException}
 *
 * Base exception class for all service exceptions from WAFRegional service.
 *
 * @public
 */
export class ListRegexPatternSetsCommand extends command<ListRegexPatternSetsCommandInput, ListRegexPatternSetsCommandOutput>(
  _ep0,
  _mw0,
  "ListRegexPatternSets",
  ListRegexPatternSets$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListRegexPatternSetsRequest;
      output: ListRegexPatternSetsResponse;
    };
    sdk: {
      input: ListRegexPatternSetsCommandInput;
      output: ListRegexPatternSetsCommandOutput;
    };
  };
}
