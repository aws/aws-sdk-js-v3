// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListTargetDomainsInput, ListTargetDomainsOutput } from "../models/models_0";
import { ListTargetDomains$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListTargetDomainsCommand}.
 */
export interface ListTargetDomainsCommandInput extends ListTargetDomainsInput {}
/**
 * @public
 *
 * The output of {@link ListTargetDomainsCommand}.
 */
export interface ListTargetDomainsCommandOutput extends ListTargetDomainsOutput, __MetadataBearer {}

/**
 * <p>Lists target domains.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContinuumClient, ListTargetDomainsCommand } from "@aws-sdk/client-continuum"; // ES Modules import
 * // const { ContinuumClient, ListTargetDomainsCommand } = require("@aws-sdk/client-continuum"); // CommonJS import
 * // import type { ContinuumClientConfig } from "@aws-sdk/client-continuum";
 * const config = {}; // type is ContinuumClientConfig
 * const client = new ContinuumClient(config);
 * const input = { // ListTargetDomainsInput
 *   nextToken: "STRING_VALUE",
 *   maxResults: Number("int"),
 * };
 * const command = new ListTargetDomainsCommand(input);
 * const response = await client.send(command);
 * // { // ListTargetDomainsOutput
 * //   targetDomainSummaries: [ // TargetDomainSummaryList
 * //     { // TargetDomainSummary
 * //       targetDomainId: "STRING_VALUE", // required
 * //       domainName: "STRING_VALUE", // required
 * //       verificationStatus: "PENDING" || "VERIFIED" || "FAILED" || "UNREACHABLE",
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListTargetDomainsCommandInput - {@link ListTargetDomainsCommandInput}
 * @returns {@link ListTargetDomainsCommandOutput}
 * @see {@link ListTargetDomainsCommandInput} for command's `input` shape.
 * @see {@link ListTargetDomainsCommandOutput} for command's `response` shape.
 * @see {@link ContinuumClientResolvedConfig | config} for ContinuumClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have permission to perform this action. Verify that your IAM policy includes the required permissions.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An unexpected error occurred on the server. Try the request again.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied due to request throttling.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request isn't valid. Check the request parameters and try again.</p>
 *
 * @throws {@link ContinuumServiceException}
 * <p>Base exception class for all service exceptions from Continuum service.</p>
 *
 *
 * @public
 */
export class ListTargetDomainsCommand extends command<ListTargetDomainsCommandInput, ListTargetDomainsCommandOutput>(
  _ep0,
  _mw0,
  "ListTargetDomains",
  ListTargetDomains$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListTargetDomainsInput;
      output: ListTargetDomainsOutput;
    };
    sdk: {
      input: ListTargetDomainsCommandInput;
      output: ListTargetDomainsCommandOutput;
    };
  };
}
