// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetControlGroupInput, GetControlGroupOutput } from "../models/models_0";
import { GetControlGroup$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetControlGroupCommand}.
 */
export interface GetControlGroupCommandInput extends GetControlGroupInput {}
/**
 * @public
 *
 * The output of {@link GetControlGroupCommand}.
 */
export interface GetControlGroupCommandOutput extends GetControlGroupOutput, __MetadataBearer {}

/**
 * <p>Retrieves a single control group's own attributes (title, description, status) within a framework version. Use ListControls with the group's controlId to retrieve the leaf controls within it.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, GetControlGroupCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, GetControlGroupCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // GetControlGroupInput
 *   environmentArn: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   controlId: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 * };
 * const command = new GetControlGroupCommand(input);
 * const response = await client.send(command);
 * // { // GetControlGroupOutput
 * //   controlGroup: { // ControlGroup
 * //     type: "MANAGED" || "CUSTOM", // required
 * //     framework: "STRING_VALUE",
 * //     controlId: "STRING_VALUE",
 * //     frameworkVersion: "STRING_VALUE",
 * //     title: "STRING_VALUE",
 * //     description: "STRING_VALUE",
 * //     status: "ACTIVE" || "PENDING" || "PRE_PROD",
 * //   },
 * // };
 *
 * ```
 *
 * @param GetControlGroupCommandInput - {@link GetControlGroupCommandInput}
 * @returns {@link GetControlGroupCommandOutput}
 * @see {@link GetControlGroupCommandInput} for command's `input` shape.
 * @see {@link GetControlGroupCommandOutput} for command's `response` shape.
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
 * @example Get a control group
 * ```javascript
 * // Retrieves the authentication control group in the PCI DSS framework so the payments team can see its title and description before listing its controls.
 * const input = {
 *   controlId: "8.",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "AWS:PCI-DSS",
 *   frameworkVersion: "4"
 * };
 * const command = new GetControlGroupCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   controlGroup: {
 *     controlId: "8.",
 *     description: "Implement Strong Access Control Measures",
 *     framework: "AWS:PCI-DSS",
 *     frameworkVersion: "4",
 *     title: "Identify Users and Authenticate Access to System Components",
 *     type: "MANAGED"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetControlGroupCommand extends command<GetControlGroupCommandInput, GetControlGroupCommandOutput>(
  _ep0,
  _mw0,
  "GetControlGroup",
  GetControlGroup$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetControlGroupInput;
      output: GetControlGroupOutput;
    };
    sdk: {
      input: GetControlGroupCommandInput;
      output: GetControlGroupCommandOutput;
    };
  };
}
