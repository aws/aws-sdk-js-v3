// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateControlGroupInput, CreateControlGroupOutput } from "../models/models_0";
import { CreateControlGroup$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateControlGroupCommand}.
 */
export interface CreateControlGroupCommandInput extends CreateControlGroupInput {}
/**
 * @public
 *
 * The output of {@link CreateControlGroupCommand}.
 */
export interface CreateControlGroupCommandOutput extends CreateControlGroupOutput, __MetadataBearer {}

/**
 * Creates a control group within a custom framework.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, CreateControlGroupCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, CreateControlGroupCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // CreateControlGroupInput
 *   environmentArn: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   controlId: "STRING_VALUE", // required
 *   title: "STRING_VALUE", // required
 *   description: "STRING_VALUE",
 *   displayOrder: Number("int"),
 * };
 * const command = new CreateControlGroupCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param CreateControlGroupCommandInput - {@link CreateControlGroupCommandInput}
 * @returns {@link CreateControlGroupCommandOutput}
 * @see {@link CreateControlGroupCommandInput} for command's `input` shape.
 * @see {@link CreateControlGroupCommandOutput} for command's `response` shape.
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
 * @example Create a control group
 * ```javascript
 * // Creates a control group in the payments team's custom framework while it is still a draft, to organize the controls it will track for payments-prod alongside PCI DSS.
 * const input = {
 *   controlId: "PAY-1",
 *   description: "Custom controls the payments team tracks for cardholder data handling.",
 *   displayOrder: 1,
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "payments-pci-dss",
 *   frameworkVersion: "1.0",
 *   title: "Payments data protection"
 * };
 * const command = new CreateControlGroupCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class CreateControlGroupCommand extends command<CreateControlGroupCommandInput, CreateControlGroupCommandOutput>(
  _ep0,
  _mw0,
  "CreateControlGroup",
  CreateControlGroup$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateControlGroupInput;
      output: {};
    };
    sdk: {
      input: CreateControlGroupCommandInput;
      output: CreateControlGroupCommandOutput;
    };
  };
}
