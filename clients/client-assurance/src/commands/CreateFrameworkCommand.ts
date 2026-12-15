// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateFrameworkInput, CreateFrameworkOutput } from "../models/models_0";
import { CreateFramework$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateFrameworkCommand}.
 */
export interface CreateFrameworkCommandInput extends CreateFrameworkInput {}
/**
 * @public
 *
 * The output of {@link CreateFrameworkCommand}.
 */
export interface CreateFrameworkCommandOutput extends CreateFrameworkOutput, __MetadataBearer {}

/**
 * <p>Creates a custom framework. The framework name must not start with <code>AWS:</code>. New frameworks are created in <code>PENDING</code> status. Use <code>PublishFramework</code> to make them <code>ACTIVE</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, CreateFrameworkCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, CreateFrameworkCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // CreateFrameworkInput
 *   environmentArn: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   title: "STRING_VALUE",
 *   description: "STRING_VALUE",
 * };
 * const command = new CreateFrameworkCommand(input);
 * const response = await client.send(command);
 * // { // CreateFrameworkOutput
 * //   framework: { // Framework
 * //     type: "MANAGED" || "CUSTOM", // required
 * //     frameworkName: "STRING_VALUE",
 * //     environment: "STRING_VALUE",
 * //     frameworkVersion: "STRING_VALUE",
 * //     title: "STRING_VALUE",
 * //     description: "STRING_VALUE",
 * //     status: "ACTIVE" || "PENDING" || "PRE_PROD",
 * //     createdAt: new Date("TIMESTAMP"),
 * //     updatedAt: new Date("TIMESTAMP"),
 * //   },
 * // };
 *
 * ```
 *
 * @param CreateFrameworkCommandInput - {@link CreateFrameworkCommandInput}
 * @returns {@link CreateFrameworkCommandOutput}
 * @see {@link CreateFrameworkCommandInput} for command's `input` shape.
 * @see {@link CreateFrameworkCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated but lacks permission to invoke the operation.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>A conflict occurred (for example, resource already exists).</p>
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
 * @example Create a custom framework
 * ```javascript
 * // Creates a custom PCI-DSS framework in a governance environment for the payments team assessment.
 * const input = {
 *   description: "Custom control framework for the payments team PCI-DSS v4 assessment.",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "payments-pci-dss",
 *   frameworkVersion: "1.0",
 *   title: "Payments PCI-DSS v4 Framework"
 * };
 * const command = new CreateFrameworkCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   framework: {
 *     createdAt: "2026-03-14T09:30:00Z",
 *     description: "Custom control framework for the payments team PCI-DSS v4 assessment.",
 *     environment: "a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *     frameworkName: "payments-pci-dss",
 *     frameworkVersion: "1.0",
 *     status: "PENDING",
 *     title: "Payments PCI-DSS v4 Framework",
 *     type: "CUSTOM"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateFrameworkCommand extends command<CreateFrameworkCommandInput, CreateFrameworkCommandOutput>(
  _ep0,
  _mw0,
  "CreateFramework",
  CreateFramework$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateFrameworkInput;
      output: CreateFrameworkOutput;
    };
    sdk: {
      input: CreateFrameworkCommandInput;
      output: CreateFrameworkCommandOutput;
    };
  };
}
