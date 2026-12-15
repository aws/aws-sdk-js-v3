// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListControlGroupsInput, ListControlGroupsOutput } from "../models/models_0";
import { ListControlGroups$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListControlGroupsCommand}.
 */
export interface ListControlGroupsCommandInput extends ListControlGroupsInput {}
/**
 * @public
 *
 * The output of {@link ListControlGroupsCommand}.
 */
export interface ListControlGroupsCommandOutput extends ListControlGroupsOutput, __MetadataBearer {}

/**
 * <p>Lists the control groups in a framework version. Each entry is a summary without the group's child controls. To get the controls in a group, call <code>ListControls</code> with the group's <code>controlId</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, ListControlGroupsCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, ListControlGroupsCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // ListControlGroupsInput
 *   environmentArn: "STRING_VALUE", // required
 *   framework: "STRING_VALUE", // required
 *   frameworkVersion: "STRING_VALUE", // required
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListControlGroupsCommand(input);
 * const response = await client.send(command);
 * // { // ListControlGroupsOutput
 * //   controlGroups: [ // ControlGroupSummaryList // required
 * //     { // ControlGroupSummary
 * //       type: "MANAGED" || "CUSTOM", // required
 * //       controlId: "STRING_VALUE", // required
 * //       framework: "STRING_VALUE",
 * //       frameworkVersion: "STRING_VALUE",
 * //       title: "STRING_VALUE", // required
 * //       description: "STRING_VALUE",
 * //       status: "ACTIVE" || "PENDING" || "PRE_PROD",
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListControlGroupsCommandInput - {@link ListControlGroupsCommandInput}
 * @returns {@link ListControlGroupsCommandOutput}
 * @see {@link ListControlGroupsCommandInput} for command's `input` shape.
 * @see {@link ListControlGroupsCommandOutput} for command's `response` shape.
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
 * @example List control groups in a framework
 * ```javascript
 * // Lists the top-level control groups in the PCI DSS framework so the payments team can navigate the framework while scoping its payments-prod assessment.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   framework: "AWS:PCI-DSS",
 *   frameworkVersion: "4"
 * };
 * const command = new ListControlGroupsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   controlGroups: [
 *     {
 *       controlId: "8.",
 *       description: "Implement Strong Access Control Measures",
 *       framework: "AWS:PCI-DSS",
 *       frameworkVersion: "4",
 *       title: "Identify Users and Authenticate Access to System Components",
 *       type: "MANAGED"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListControlGroupsCommand extends command<ListControlGroupsCommandInput, ListControlGroupsCommandOutput>(
  _ep0,
  _mw0,
  "ListControlGroups",
  ListControlGroups$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListControlGroupsInput;
      output: ListControlGroupsOutput;
    };
    sdk: {
      input: ListControlGroupsCommandInput;
      output: ListControlGroupsCommandOutput;
    };
  };
}
