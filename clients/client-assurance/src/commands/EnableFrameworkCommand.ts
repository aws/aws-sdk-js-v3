// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { EnableFrameworkInput, EnableFrameworkOutput } from "../models/models_0";
import { EnableFramework$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link EnableFrameworkCommand}.
 */
export interface EnableFrameworkCommandInput extends EnableFrameworkInput {}
/**
 * @public
 *
 * The output of {@link EnableFrameworkCommand}.
 */
export interface EnableFrameworkCommandOutput extends EnableFrameworkOutput, __MetadataBearer {}

/**
 * Enables a compliance framework for a project in a governance environment. AWS Assurance then assesses the project's resources against
 * the framework's controls.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, EnableFrameworkCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, EnableFrameworkCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // EnableFrameworkInput
 *   environmentArn: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   project: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE",
 *   assessmentMode: "SCHEDULED" || "CONTINUOUS",
 * };
 * const command = new EnableFrameworkCommand(input);
 * const response = await client.send(command);
 * // { // EnableFrameworkOutput
 * //   environment: "STRING_VALUE", // required
 * //   framework: "STRING_VALUE", // required
 * //   frameworkVersion: "STRING_VALUE",
 * //   project: "STRING_VALUE", // required
 * //   type: "MANAGED" || "CUSTOM", // required
 * //   assessmentMode: "SCHEDULED" || "CONTINUOUS",
 * // };
 *
 * ```
 *
 * @param EnableFrameworkCommandInput - {@link EnableFrameworkCommandInput}
 * @returns {@link EnableFrameworkCommandOutput}
 * @see {@link EnableFrameworkCommandInput} for command's `input` shape.
 * @see {@link EnableFrameworkCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated
 * but lacks permission to invoke the operation.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * A conflict occurred (for example, resource already exists).
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal server error occurred.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The requested resource was not found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was throttled.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request failed validation.
 *
 * @throws {@link AssuranceServiceException}
 *
 * Base exception class for all service exceptions from Assurance service.
 *
 * @example Enable a framework for a project
 * ```javascript
 * // Enables the PCI-DSS framework for the payments-prod project so its controls are assessed in the governance environment.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "AWS:PCI-DSS",
 *   frameworkVersion: "4",
 *   project: "payments-prod"
 * };
 * const command = new EnableFrameworkCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   environment: "a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "AWS:PCI-DSS",
 *   frameworkVersion: "4",
 *   project: "payments-prod",
 *   type: "MANAGED"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class EnableFrameworkCommand extends command<EnableFrameworkCommandInput, EnableFrameworkCommandOutput>(
  _ep0,
  _mw0,
  "EnableFramework",
  EnableFramework$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: EnableFrameworkInput;
      output: EnableFrameworkOutput;
    };
    sdk: {
      input: EnableFrameworkCommandInput;
      output: EnableFrameworkCommandOutput;
    };
  };
}
