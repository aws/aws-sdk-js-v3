// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateControlInput, CreateControlOutput } from "../models/models_0";
import { CreateControl$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateControlCommand}.
 */
export interface CreateControlCommandInput extends CreateControlInput {}
/**
 * @public
 *
 * The output of {@link CreateControlCommand}.
 */
export interface CreateControlCommandOutput extends CreateControlOutput, __MetadataBearer {}

/**
 * <p>Creates a leaf control, which is a control with no child controls, in a custom framework.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, CreateControlCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, CreateControlCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // CreateControlInput
 *   environmentArn: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   controlId: "STRING_VALUE", // required
 *   parentControlId: "STRING_VALUE", // required
 *   title: "STRING_VALUE", // required
 *   description: "STRING_VALUE",
 *   requirements: [ // RequirementList
 *     { // Requirement
 *       id: "STRING_VALUE", // required
 *       description: "STRING_VALUE", // required
 *     },
 *   ],
 *   displayOrder: Number("int"),
 *   controlIntents: [ // ControlIntentList
 *     "STRING_VALUE",
 *   ],
 *   workflowType: "automated-scan" || "document" || "hybrid",
 * };
 * const command = new CreateControlCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param CreateControlCommandInput - {@link CreateControlCommandInput}
 * @returns {@link CreateControlCommandOutput}
 * @see {@link CreateControlCommandInput} for command's `input` shape.
 * @see {@link CreateControlCommandOutput} for command's `response` shape.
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
 * @example Create a control
 * ```javascript
 * // Creates a leaf control in the payments team's custom framework while it is still a draft, with a requirement the payments-prod assessment will score.
 * const input = {
 *   controlId: "PAY-1.1",
 *   controlIntents: [
 *     "storageEncryptionConfiguration"
 *   ],
 *   description: "Requires that stored cardholder data is encrypted with a customer-managed key.",
 *   displayOrder: 1,
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "payments-pci-dss",
 *   frameworkVersion: "1.0",
 *   parentControlId: "PAY-1",
 *   requirements: [
 *     {
 *       description: "Confirm that storage holding cardholder data has encryption enabled.",
 *       id: "PAY-1.1-R1"
 *     }
 *   ],
 *   title: "Encrypt cardholder data at rest",
 *   workflowType: "automated-scan"
 * };
 * const command = new CreateControlCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class CreateControlCommand extends command<CreateControlCommandInput, CreateControlCommandOutput>(
  _ep0,
  _mw0,
  "CreateControl",
  CreateControl$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateControlInput;
      output: {};
    };
    sdk: {
      input: CreateControlCommandInput;
      output: CreateControlCommandOutput;
    };
  };
}
