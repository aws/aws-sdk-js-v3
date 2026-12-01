// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListDecisionEvidenceRequest, ListDecisionEvidenceResponse } from "../models/models_0";
import { ListDecisionEvidence$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListDecisionEvidenceCommand}.
 */
export interface ListDecisionEvidenceCommandInput extends ListDecisionEvidenceRequest {}
/**
 * @public
 *
 * The output of {@link ListDecisionEvidenceCommand}.
 */
export interface ListDecisionEvidenceCommandOutput extends ListDecisionEvidenceResponse, __MetadataBearer {}

/**
 * <p>Returns the immutable evidence recorded for one decision: which baseline, rules, and policy exceptions applied to the package. Never re-evaluates.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContinuumClient, ListDecisionEvidenceCommand } from "@aws-sdk/client-continuum"; // ES Modules import
 * // const { ContinuumClient, ListDecisionEvidenceCommand } = require("@aws-sdk/client-continuum"); // CommonJS import
 * // import type { ContinuumClientConfig } from "@aws-sdk/client-continuum";
 * const config = {}; // type is ContinuumClientConfig
 * const client = new ContinuumClient(config);
 * const input = { // ListDecisionEvidenceRequest
 *   decisionId: "STRING_VALUE", // required
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListDecisionEvidenceCommand(input);
 * const response = await client.send(command);
 * // { // ListDecisionEvidenceResponse
 * //   evidence: [ // DecisionEvidencePage // required
 * //     { // DecisionEvidence Union: only one key present
 * //       mandatoryBaseline: { // MandatoryBaselineEvidence
 * //         baselineArn: "STRING_VALUE", // required
 * //         vulnerabilityIds: [ // VulnerabilityIdList
 * //           "STRING_VALUE",
 * //         ],
 * //       },
 * //       policyRuleMatch: { // PolicyRuleMatchEvidence
 * //         policyArn: "STRING_VALUE", // required
 * //         ruleId: "STRING_VALUE", // required
 * //         enforcementMode: "NONE" || "AUDIT" || "ENFORCE", // required
 * //       },
 * //       policyException: { // PolicyExceptionEvidence
 * //         exceptionArn: "STRING_VALUE", // required
 * //         policyArn: "STRING_VALUE", // required
 * //         ruleIds: [ // RuleIdList // required
 * //           "STRING_VALUE",
 * //         ],
 * //       },
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListDecisionEvidenceCommandInput - {@link ListDecisionEvidenceCommandInput}
 * @returns {@link ListDecisionEvidenceCommandOutput}
 * @see {@link ListDecisionEvidenceCommandInput} for command's `input` shape.
 * @see {@link ListDecisionEvidenceCommandOutput} for command's `response` shape.
 * @see {@link ContinuumClientResolvedConfig | config} for ContinuumClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have permission to perform this action. Verify that your IAM policy includes the required permissions.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An unexpected error occurred on the server. Try the request again.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The resource you requested doesn't exist. Check the identifier and try again.</p>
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
export class ListDecisionEvidenceCommand extends command<ListDecisionEvidenceCommandInput, ListDecisionEvidenceCommandOutput>(
  _ep0,
  _mw0,
  "ListDecisionEvidence",
  ListDecisionEvidence$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListDecisionEvidenceRequest;
      output: ListDecisionEvidenceResponse;
    };
    sdk: {
      input: ListDecisionEvidenceCommandInput;
      output: ListDecisionEvidenceCommandOutput;
    };
  };
}
