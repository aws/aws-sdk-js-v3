// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListEnabledFrameworksInput, ListEnabledFrameworksOutput } from "../models/models_0";
import { ListEnabledFrameworks$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListEnabledFrameworksCommand}.
 */
export interface ListEnabledFrameworksCommandInput extends ListEnabledFrameworksInput {}
/**
 * @public
 *
 * The output of {@link ListEnabledFrameworksCommand}.
 */
export interface ListEnabledFrameworksCommandOutput extends ListEnabledFrameworksOutput, __MetadataBearer {}

/**
 * <p>Lists the frameworks enabled in a governance environment, optionally narrowed by <code>filters</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, ListEnabledFrameworksCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, ListEnabledFrameworksCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // ListEnabledFrameworksInput
 *   environmentArn: "STRING_VALUE", // required
 *   project: "STRING_VALUE",
 *   filters: [ // EnabledFrameworkFilterList
 *     { // EnabledFrameworkFilter
 *       name: "framework" || "framework-version" || "project" || "type", // required
 *       values: [ // FilterValueList // required
 *         "STRING_VALUE",
 *       ],
 *     },
 *   ],
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListEnabledFrameworksCommand(input);
 * const response = await client.send(command);
 * // { // ListEnabledFrameworksOutput
 * //   enabledFrameworks: [ // EnabledFrameworkSummaryList // required
 * //     { // EnabledFrameworkSummary
 * //       framework: "STRING_VALUE",
 * //       frameworkVersion: "STRING_VALUE",
 * //       assessmentMode: "SCHEDULED" || "CONTINUOUS",
 * //       project: "STRING_VALUE",
 * //       type: "MANAGED" || "CUSTOM",
 * //       createdAt: new Date("TIMESTAMP"),
 * //       updatedAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListEnabledFrameworksCommandInput - {@link ListEnabledFrameworksCommandInput}
 * @returns {@link ListEnabledFrameworksCommandOutput}
 * @see {@link ListEnabledFrameworksCommandInput} for command's `input` shape.
 * @see {@link ListEnabledFrameworksCommandOutput} for command's `response` shape.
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
 * @example List enabled frameworks for a project
 * ```javascript
 * // Lists the frameworks enabled for the payments-prod project to confirm PCI-DSS is active before starting an assessment.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   project: "payments-prod"
 * };
 * const command = new ListEnabledFrameworksCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   enabledFrameworks: [
 *     {
 *       framework: "AWS:PCI-DSS",
 *       frameworkVersion: "4",
 *       project: "payments-prod",
 *       type: "MANAGED"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListEnabledFrameworksCommand extends command<ListEnabledFrameworksCommandInput, ListEnabledFrameworksCommandOutput>(
  _ep0,
  _mw0,
  "ListEnabledFrameworks",
  ListEnabledFrameworks$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListEnabledFrameworksInput;
      output: ListEnabledFrameworksOutput;
    };
    sdk: {
      input: ListEnabledFrameworksCommandInput;
      output: ListEnabledFrameworksCommandOutput;
    };
  };
}
