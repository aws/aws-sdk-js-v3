// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListControlsInput, ListControlsOutput } from "../models/models_0";
import { ListControls$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListControlsCommand}.
 */
export interface ListControlsCommandInput extends ListControlsInput {}
/**
 * @public
 *
 * The output of {@link ListControlsCommand}.
 */
export interface ListControlsCommandOutput extends ListControlsOutput, __MetadataBearer {}

/**
 * <p>Lists the leaf controls within a single control group in a framework version. Supports pagination through maxResults and nextToken.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, ListControlsCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, ListControlsCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // ListControlsInput
 *   environmentArn: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   controlGroupId: "STRING_VALUE", // required
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListControlsCommand(input);
 * const response = await client.send(command);
 * // { // ListControlsOutput
 * //   controls: [ // ControlSummaryList // required
 * //     { // ControlSummary
 * //       type: "MANAGED" || "CUSTOM", // required
 * //       controlId: "STRING_VALUE",
 * //       title: "STRING_VALUE",
 * //       description: "STRING_VALUE",
 * //       workflowType: "automated-scan" || "document" || "hybrid",
 * //       status: "ACTIVE" || "PENDING" || "PRE_PROD",
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListControlsCommandInput - {@link ListControlsCommandInput}
 * @returns {@link ListControlsCommandOutput}
 * @see {@link ListControlsCommandInput} for command's `input` shape.
 * @see {@link ListControlsCommandOutput} for command's `response` shape.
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
 * @example List controls in a group
 * ```javascript
 * // Lists the leaf controls in the authentication group of the PCI DSS framework so the payments team can select which controls apply to payments-prod.
 * const input = {
 *   controlGroupId: "8.",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "AWS:PCI-DSS",
 *   frameworkVersion: "4"
 * };
 * const command = new ListControlsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   controls: [
 *     {
 *       controlId: "8.2.1",
 *       description: "All users are assigned a unique ID before access to system components or cardholder data is allowed. Applicability Notes This requirement is not intended to apply to user accounts within point-of-sale terminals that have access to only one card number at a time to facilitate a single transaction (such as IDs used by cashiers on point-of-sale terminals).
 *
 * Purpose:
 * The ability to trace actions performed on a computer system to an individual establishes accountability and traceability and is fundamental to establishing effective access controls. By ensuring each user is uniquely identified, instead of using one ID for several employees, an organization can maintain individual responsibility for actions and an effective record in the audit log per employee. In addition, this will assist with issue resolution and containment when misuse or malicious intent occurs.",
 *       status: "ACTIVE",
 *       title: "User identification and related accounts for users and administrators are strictly managed throughout an accounts lifecycle.",
 *       type: "MANAGED",
 *       workflowType: "automated-scan"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListControlsCommand extends command<ListControlsCommandInput, ListControlsCommandOutput>(
  _ep0,
  _mw0,
  "ListControls",
  ListControls$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListControlsInput;
      output: ListControlsOutput;
    };
    sdk: {
      input: ListControlsCommandInput;
      output: ListControlsCommandOutput;
    };
  };
}
