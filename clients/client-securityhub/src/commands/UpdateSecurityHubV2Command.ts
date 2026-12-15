// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateSecurityHubV2Request, UpdateSecurityHubV2Response } from "../models/models_3";
import { UpdateSecurityHubV2$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateSecurityHubV2Command}.
 */
export interface UpdateSecurityHubV2CommandInput extends UpdateSecurityHubV2Request {}
/**
 * @public
 *
 * The output of {@link UpdateSecurityHubV2Command}.
 */
export interface UpdateSecurityHubV2CommandOutput extends UpdateSecurityHubV2Response, __MetadataBearer {}

/**
 * <p>Changes the Security Hub plan for your account in the current Amazon Web Services Region. To change the plan, you must first enable Security Hub by calling <code>EnableSecurityHubV2</code>.</p>
 *          <p>The operation is idempotent: if the account already uses the plan that you specify, no change is made. If another request changes the plan at the same time, the request fails with a <code>ConflictException</code>, and you can retry it. After a successful request, <code>DescribeSecurityHubV2</code> can take a short time to return the new plan.</p>
 *          <p>If an organization policy sets a plan for your account in the current Amazon Web Services Region, you must specify that same plan. To use a different plan, update the organization policy.</p>
 *          <p>Some opt-in features, such as <code>NETWORK_SCANNING</code>, are available only with the <code>SECURITYHUB_ESSENTIALS</code> plan. When you change the plan to <code>SECURITYHUB</code>, Security Hub disables these features first, which requires permission to call the <code>DisableSecurityHubFeatureV2</code> operation; if a feature can't be disabled, for example because an organization policy manages it, the request fails with a <code>ConflictException</code> and the plan doesn't change.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SecurityHubClient, UpdateSecurityHubV2Command } from "@aws-sdk/client-securityhub"; // ES Modules import
 * // const { SecurityHubClient, UpdateSecurityHubV2Command } = require("@aws-sdk/client-securityhub"); // CommonJS import
 * // import type { SecurityHubClientConfig } from "@aws-sdk/client-securityhub";
 * const config = {}; // type is SecurityHubClientConfig
 * const client = new SecurityHubClient(config);
 * const input = { // UpdateSecurityHubV2Request
 *   SecurityHubPlan: "SECURITYHUB" || "SECURITYHUB_ESSENTIALS", // required
 * };
 * const command = new UpdateSecurityHubV2Command(input);
 * const response = await client.send(command);
 * // { // UpdateSecurityHubV2Response
 * //   HubV2Arn: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param UpdateSecurityHubV2CommandInput - {@link UpdateSecurityHubV2CommandInput}
 * @returns {@link UpdateSecurityHubV2CommandOutput}
 * @see {@link UpdateSecurityHubV2CommandInput} for command's `input` shape.
 * @see {@link UpdateSecurityHubV2CommandOutput} for command's `response` shape.
 * @see {@link SecurityHubClientResolvedConfig | config} for SecurityHubClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have permission to perform the action specified in the request.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request causes conflict with the current state of the service resource.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>
 *          The request has failed due to an internal failure of the service.
 *       </p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The request was rejected because we can't find the specified resource.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>
 *          The limit on the number of requests per second was exceeded.
 *       </p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request has failed validation because it's missing required fields or has invalid inputs.</p>
 *
 * @throws {@link SecurityHubServiceException}
 * <p>Base exception class for all service exceptions from SecurityHub service.</p>
 *
 *
 * @public
 */
export class UpdateSecurityHubV2Command extends command<UpdateSecurityHubV2CommandInput, UpdateSecurityHubV2CommandOutput>(
  _ep0,
  _mw0,
  "UpdateSecurityHubV2",
  UpdateSecurityHubV2$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateSecurityHubV2Request;
      output: UpdateSecurityHubV2Response;
    };
    sdk: {
      input: UpdateSecurityHubV2CommandInput;
      output: UpdateSecurityHubV2CommandOutput;
    };
  };
}
