// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetControlInput, GetControlOutput } from "../models/models_0";
import { GetControl$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetControlCommand}.
 */
export interface GetControlCommandInput extends GetControlInput {}
/**
 * @public
 *
 * The output of {@link GetControlCommand}.
 */
export interface GetControlCommandOutput extends GetControlOutput, __MetadataBearer {}

/**
 * <p>Retrieves a single leaf control within a framework version, including its title, description, and requirements.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, GetControlCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, GetControlCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // GetControlInput
 *   environmentArn: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   controlId: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 * };
 * const command = new GetControlCommand(input);
 * const response = await client.send(command);
 * // { // GetControlOutput
 * //   control: { // Control
 * //     type: "MANAGED" || "CUSTOM", // required
 * //     framework: "STRING_VALUE",
 * //     controlId: "STRING_VALUE",
 * //     frameworkVersion: "STRING_VALUE",
 * //     groupId: "STRING_VALUE",
 * //     title: "STRING_VALUE",
 * //     description: "STRING_VALUE",
 * //     requirements: [ // RequirementList
 * //       { // Requirement
 * //         id: "STRING_VALUE", // required
 * //         description: "STRING_VALUE", // required
 * //       },
 * //     ],
 * //     controlIntents: [ // ControlIntentList
 * //       "STRING_VALUE",
 * //     ],
 * //     workflowType: "automated-scan" || "document" || "hybrid",
 * //     status: "ACTIVE" || "PENDING" || "PRE_PROD",
 * //     createdAt: new Date("TIMESTAMP"),
 * //     updatedAt: new Date("TIMESTAMP"),
 * //   },
 * // };
 *
 * ```
 *
 * @param GetControlCommandInput - {@link GetControlCommandInput}
 * @returns {@link GetControlCommandOutput}
 * @see {@link GetControlCommandInput} for command's `input` shape.
 * @see {@link GetControlCommandOutput} for command's `response` shape.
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
 * @example Get a PCI DSS control
 * ```javascript
 * // Retrieves one control from the PCI DSS framework so the payments team can review its requirements before assessing payments-prod.
 * const input = {
 *   controlId: "8.2.1",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "AWS:PCI-DSS",
 *   frameworkVersion: "4"
 * };
 * const command = new GetControlCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   control: {
 *     controlId: "8.2.1",
 *     controlIntents: [
 *       "identityAuthenticationConfiguration"
 *     ],
 *     description: "All users are assigned a unique ID before access to system components or cardholder data is allowed. Applicability Notes This requirement is not intended to apply to user accounts within point-of-sale terminals that have access to only one card number at a time to facilitate a single transaction (such as IDs used by cashiers on point-of-sale terminals).
 *
 * Purpose:
 * The ability to trace actions performed on a computer system to an individual establishes accountability and traceability and is fundamental to establishing effective access controls. By ensuring each user is uniquely identified, instead of using one ID for several employees, an organization can maintain individual responsibility for actions and an effective record in the audit log per employee. In addition, this will assist with issue resolution and containment when misuse or malicious intent occurs.",
 *     framework: "AWS:PCI-DSS",
 *     frameworkVersion: "4",
 *     groupId: "8.",
 *     requirements: [
 *       {
 *         description: "Each user with access to system components or cardholder data is assigned a unique ID that is not shared with any other user. (This does not apply to user accounts within point-of-sale terminals that have access to only one card number at a time to facilitate a single transaction.)",
 *         id: "8.2.1-R1"
 *       },
 *       {
 *         description: "A unique user ID is assigned to each user before that user is permitted access to system components or cardholder data.",
 *         id: "8.2.1-R2"
 *       }
 *     ],
 *     status: "ACTIVE",
 *     title: "User identification and related accounts for users and administrators are strictly managed throughout an accounts lifecycle.",
 *     type: "MANAGED",
 *     workflowType: "automated-scan"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetControlCommand extends command<GetControlCommandInput, GetControlCommandOutput>(
  _ep0,
  _mw0,
  "GetControl",
  GetControl$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetControlInput;
      output: GetControlOutput;
    };
    sdk: {
      input: GetControlCommandInput;
      output: GetControlCommandOutput;
    };
  };
}
