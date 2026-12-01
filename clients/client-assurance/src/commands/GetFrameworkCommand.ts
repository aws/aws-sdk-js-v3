// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetFrameworkInput, GetFrameworkOutput } from "../models/models_0";
import { GetFramework$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetFrameworkCommand}.
 */
export interface GetFrameworkCommandInput extends GetFrameworkInput {}
/**
 * @public
 *
 * The output of {@link GetFrameworkCommand}.
 */
export interface GetFrameworkCommandOutput extends GetFrameworkOutput, __MetadataBearer {}

/**
 * <p>Retrieves a framework resource by type and key fields.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, GetFrameworkCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, GetFrameworkCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // GetFrameworkInput
 *   framework: "STRING_VALUE", // required
 *   environmentArn: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 * };
 * const command = new GetFrameworkCommand(input);
 * const response = await client.send(command);
 * // { // GetFrameworkOutput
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
 * @param GetFrameworkCommandInput - {@link GetFrameworkCommandInput}
 * @returns {@link GetFrameworkCommandOutput}
 * @see {@link GetFrameworkCommandInput} for command's `input` shape.
 * @see {@link GetFrameworkCommandOutput} for command's `response` shape.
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
 * @example Get a framework
 * ```javascript
 * // Retrieves a custom PCI-DSS framework by name and version so an auditor can review its details.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "payments-pci-dss",
 *   frameworkVersion: "1.0"
 * };
 * const command = new GetFrameworkCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   framework: {
 *     createdAt: "2026-03-14T09:30:00Z",
 *     description: "Custom control framework for the payments team PCI-DSS v4 assessment.",
 *     environment: "a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *     frameworkName: "payments-pci-dss",
 *     frameworkVersion: "1.0",
 *     status: "ACTIVE",
 *     title: "Payments PCI-DSS v4 Framework",
 *     type: "CUSTOM",
 *     updatedAt: "2026-03-14T10:15:00Z"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetFrameworkCommand extends command<GetFrameworkCommandInput, GetFrameworkCommandOutput>(
  _ep0,
  _mw0,
  "GetFramework",
  GetFramework$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetFrameworkInput;
      output: GetFrameworkOutput;
    };
    sdk: {
      input: GetFrameworkCommandInput;
      output: GetFrameworkCommandOutput;
    };
  };
}
