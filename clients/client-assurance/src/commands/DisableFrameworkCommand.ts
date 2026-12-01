// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DisableFrameworkInput, DisableFrameworkOutput } from "../models/models_0";
import { DisableFramework$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DisableFrameworkCommand}.
 */
export interface DisableFrameworkCommandInput extends DisableFrameworkInput {}
/**
 * @public
 *
 * The output of {@link DisableFrameworkCommand}.
 */
export interface DisableFrameworkCommandOutput extends DisableFrameworkOutput, __MetadataBearer {}

/**
 * <p>Disables a previously enabled framework for a specific project.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, DisableFrameworkCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, DisableFrameworkCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // DisableFrameworkInput
 *   environmentArn: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 * };
 * const command = new DisableFrameworkCommand(input);
 * const response = await client.send(command);
 * // { // DisableFrameworkOutput
 * //   environment: "STRING_VALUE", // required
 * //   framework: "STRING_VALUE", // required
 * //   project: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param DisableFrameworkCommandInput - {@link DisableFrameworkCommandInput}
 * @returns {@link DisableFrameworkCommandOutput}
 * @see {@link DisableFrameworkCommandInput} for command's `input` shape.
 * @see {@link DisableFrameworkCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated but lacks permission to invoke the operation.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal server error occurred.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request failed validation.</p>
 *
 * @throws {@link AssuranceServiceException}
 * <p>Base exception class for all service exceptions from Assurance service.</p>
 *
 *
 * @example Disable a framework for a project
 * ```javascript
 * // Disables the PCI-DSS framework for the payments-prod project once the assessment is complete, so its controls are no longer evaluated.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "AWS:PCI-DSS",
 *   frameworkVersion: "4",
 *   project: "payments-prod"
 * };
 * const command = new DisableFrameworkCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   environment: "a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "AWS:PCI-DSS",
 *   project: "payments-prod"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DisableFrameworkCommand extends command<DisableFrameworkCommandInput, DisableFrameworkCommandOutput>(
  _ep0,
  _mw0,
  "DisableFramework",
  DisableFramework$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DisableFrameworkInput;
      output: DisableFrameworkOutput;
    };
    sdk: {
      input: DisableFrameworkCommandInput;
      output: DisableFrameworkCommandOutput;
    };
  };
}
