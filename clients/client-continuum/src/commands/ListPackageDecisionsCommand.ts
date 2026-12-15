// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListPackageDecisionsRequest, ListPackageDecisionsResponse } from "../models/models_0";
import { ListPackageDecisions$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListPackageDecisionsCommand}.
 */
export interface ListPackageDecisionsCommandInput extends ListPackageDecisionsRequest {}
/**
 * @public
 *
 * The output of {@link ListPackageDecisionsCommand}.
 */
export interface ListPackageDecisionsCommandOutput extends ListPackageDecisionsResponse, __MetadataBearer {}

/**
 * <p>Lists the package decisions made for the calling account, newest first by completedAt. Decisions are retained for 45 days.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContinuumClient, ListPackageDecisionsCommand } from "@aws-sdk/client-continuum"; // ES Modules import
 * // const { ContinuumClient, ListPackageDecisionsCommand } = require("@aws-sdk/client-continuum"); // CommonJS import
 * // import type { ContinuumClientConfig } from "@aws-sdk/client-continuum";
 * const config = {}; // type is ContinuumClientConfig
 * const client = new ContinuumClient(config);
 * const input = { // ListPackageDecisionsRequest
 *   completedAfter: new Date("TIMESTAMP"),
 *   completedBefore: new Date("TIMESTAMP"),
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListPackageDecisionsCommand(input);
 * const response = await client.send(command);
 * // { // ListPackageDecisionsResponse
 * //   decisions: [ // PackageDecisionSummaryList // required
 * //     { // PackageDecisionSummary
 * //       decisionId: "STRING_VALUE", // required
 * //       evaluatedAt: new Date("TIMESTAMP"), // required
 * //       completedAt: new Date("TIMESTAMP"), // required
 * //       canonicalPurl: "STRING_VALUE", // required
 * //       evaluatedAction: "ALLOW" || "DENY", // required
 * //       enforcementAction: "ALLOW" || "DENY", // required
 * //       enforcementMode: "NONE" || "AUDIT" || "ENFORCE", // required
 * //       reason: "NO_DENY_MATCH" || "MALICIOUS_PACKAGE" || "POLICY_RULE_MATCHED", // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListPackageDecisionsCommandInput - {@link ListPackageDecisionsCommandInput}
 * @returns {@link ListPackageDecisionsCommandOutput}
 * @see {@link ListPackageDecisionsCommandInput} for command's `input` shape.
 * @see {@link ListPackageDecisionsCommandOutput} for command's `response` shape.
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
export class ListPackageDecisionsCommand extends command<ListPackageDecisionsCommandInput, ListPackageDecisionsCommandOutput>(
  _ep0,
  _mw0,
  "ListPackageDecisions",
  ListPackageDecisions$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListPackageDecisionsRequest;
      output: ListPackageDecisionsResponse;
    };
    sdk: {
      input: ListPackageDecisionsCommandInput;
      output: ListPackageDecisionsCommandOutput;
    };
  };
}
