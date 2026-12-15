// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetPackageDecisionRequest, GetPackageDecisionResponse } from "../models/models_0";
import { GetPackageDecision$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetPackageDecisionCommand}.
 */
export interface GetPackageDecisionCommandInput extends GetPackageDecisionRequest {}
/**
 * @public
 *
 * The output of {@link GetPackageDecisionCommand}.
 */
export interface GetPackageDecisionCommandOutput extends GetPackageDecisionResponse, __MetadataBearer {}

/**
 * Returns one package decision owned by the calling account. Never re-evaluates. Use ListDecisionEvidence to read the evidence recorded
 * for the decision.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContinuumClient, GetPackageDecisionCommand } from "@aws-sdk/client-continuum"; // ES Modules import
 * // const { ContinuumClient, GetPackageDecisionCommand } = require("@aws-sdk/client-continuum"); // CommonJS import
 * // import type { ContinuumClientConfig } from "@aws-sdk/client-continuum";
 * const config = {}; // type is ContinuumClientConfig
 * const client = new ContinuumClient(config);
 * const input = { // GetPackageDecisionRequest
 *   decisionId: "STRING_VALUE", // required
 * };
 * const command = new GetPackageDecisionCommand(input);
 * const response = await client.send(command);
 * // { // GetPackageDecisionResponse
 * //   decisionId: "STRING_VALUE", // required
 * //   evaluatedAt: new Date("TIMESTAMP"), // required
 * //   completedAt: new Date("TIMESTAMP"), // required
 * //   canonicalPurl: "STRING_VALUE", // required
 * //   evaluatedAction: "ALLOW" || "DENY", // required
 * //   enforcementAction: "ALLOW" || "DENY", // required
 * //   enforcementMode: "NONE" || "AUDIT" || "ENFORCE", // required
 * //   reason: "NO_DENY_MATCH" || "MALICIOUS_PACKAGE" || "POLICY_RULE_MATCHED", // required
 * // };
 *
 * ```
 *
 * @param GetPackageDecisionCommandInput - {@link GetPackageDecisionCommandInput}
 * @returns {@link GetPackageDecisionCommandOutput}
 * @see {@link GetPackageDecisionCommandInput} for command's `input` shape.
 * @see {@link GetPackageDecisionCommandOutput} for command's `response` shape.
 * @see {@link ContinuumClientResolvedConfig | config} for ContinuumClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You don't have permission to perform this action. Verify that your IAM policy includes the required permissions.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An unexpected error occurred on the server. Try the request again.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The resource you requested doesn't exist. Check the identifier and try again.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied due to request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request isn't valid. Check the request parameters and try again.
 *
 * @throws {@link ContinuumServiceException}
 *
 * Base exception class for all service exceptions from Continuum service.
 *
 * @public
 */
export class GetPackageDecisionCommand extends command<GetPackageDecisionCommandInput, GetPackageDecisionCommandOutput>(
  _ep0,
  _mw0,
  "GetPackageDecision",
  GetPackageDecision$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetPackageDecisionRequest;
      output: GetPackageDecisionResponse;
    };
    sdk: {
      input: GetPackageDecisionCommandInput;
      output: GetPackageDecisionCommandOutput;
    };
  };
}
