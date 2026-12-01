// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PublishFrameworkInput, PublishFrameworkOutput } from "../models/models_0";
import { PublishFramework$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PublishFrameworkCommand}.
 */
export interface PublishFrameworkCommandInput extends PublishFrameworkInput {}
/**
 * @public
 *
 * The output of {@link PublishFrameworkCommand}.
 */
export interface PublishFrameworkCommandOutput extends PublishFrameworkOutput, __MetadataBearer {}

/**
 * <p>Publishes a custom framework, transitioning its status from PENDING to ACTIVE. You can enable only ACTIVE frameworks on an environment.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, PublishFrameworkCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, PublishFrameworkCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // PublishFrameworkInput
 *   environmentArn: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 * };
 * const command = new PublishFrameworkCommand(input);
 * const response = await client.send(command);
 * // { // PublishFrameworkOutput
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
 * @param PublishFrameworkCommandInput - {@link PublishFrameworkCommandInput}
 * @returns {@link PublishFrameworkCommandOutput}
 * @see {@link PublishFrameworkCommandInput} for command's `input` shape.
 * @see {@link PublishFrameworkCommandOutput} for command's `response` shape.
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
 * @example Publish a custom framework
 * ```javascript
 * // Publishes a custom PCI-DSS framework so it can be enabled on the governance environment.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "payments-pci-dss",
 *   frameworkVersion: "1.0"
 * };
 * const command = new PublishFrameworkCommand(input);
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
export class PublishFrameworkCommand extends command<PublishFrameworkCommandInput, PublishFrameworkCommandOutput>(
  _ep0,
  _mw0,
  "PublishFramework",
  PublishFramework$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PublishFrameworkInput;
      output: PublishFrameworkOutput;
    };
    sdk: {
      input: PublishFrameworkCommandInput;
      output: PublishFrameworkCommandOutput;
    };
  };
}
