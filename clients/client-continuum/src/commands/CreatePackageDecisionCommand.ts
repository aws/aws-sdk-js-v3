// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreatePackageDecisionRequest, CreatePackageDecisionResponse } from "../models/models_0";
import { CreatePackageDecision$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreatePackageDecisionCommand}.
 */
export interface CreatePackageDecisionCommandInput extends CreatePackageDecisionRequest {}
/**
 * @public
 *
 * The output of {@link CreatePackageDecisionCommand}.
 */
export interface CreatePackageDecisionCommandOutput extends CreatePackageDecisionResponse, __MetadataBearer {}

/**
 * <p>Evaluates one package against the service-managed malicious-package baseline and the calling account's policies, and records an immutable decision. Call it before installing a package to learn whether to allow or deny it.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContinuumClient, CreatePackageDecisionCommand } from "@aws-sdk/client-continuum"; // ES Modules import
 * // const { ContinuumClient, CreatePackageDecisionCommand } = require("@aws-sdk/client-continuum"); // CommonJS import
 * // import type { ContinuumClientConfig } from "@aws-sdk/client-continuum";
 * const config = {}; // type is ContinuumClientConfig
 * const client = new ContinuumClient(config);
 * const input = { // CreatePackageDecisionRequest
 *   purl: "STRING_VALUE", // required
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new CreatePackageDecisionCommand(input);
 * const response = await client.send(command);
 * // { // CreatePackageDecisionResponse
 * //   decisionId: "STRING_VALUE", // required
 * //   canonicalPurl: "STRING_VALUE", // required
 * //   evaluatedAction: "ALLOW" || "DENY", // required
 * //   enforcementAction: "ALLOW" || "DENY", // required
 * //   enforcementMode: "NONE" || "AUDIT" || "ENFORCE", // required
 * //   reason: "NO_DENY_MATCH" || "MALICIOUS_PACKAGE" || "POLICY_RULE_MATCHED", // required
 * // };
 *
 * ```
 *
 * @param CreatePackageDecisionCommandInput - {@link CreatePackageDecisionCommandInput}
 * @returns {@link CreatePackageDecisionCommandOutput}
 * @see {@link CreatePackageDecisionCommandInput} for command's `input` shape.
 * @see {@link CreatePackageDecisionCommandOutput} for command's `response` shape.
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
export class CreatePackageDecisionCommand extends command<CreatePackageDecisionCommandInput, CreatePackageDecisionCommandOutput>(
  _ep0,
  _mw0,
  "CreatePackageDecision",
  CreatePackageDecision$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreatePackageDecisionRequest;
      output: CreatePackageDecisionResponse;
    };
    sdk: {
      input: CreatePackageDecisionCommandInput;
      output: CreatePackageDecisionCommandOutput;
    };
  };
}
