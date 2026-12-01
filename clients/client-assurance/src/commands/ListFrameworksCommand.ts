// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListFrameworksInput, ListFrameworksOutput } from "../models/models_0";
import { ListFrameworks$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListFrameworksCommand}.
 */
export interface ListFrameworksCommandInput extends ListFrameworksInput {}
/**
 * @public
 *
 * The output of {@link ListFrameworksCommand}.
 */
export interface ListFrameworksCommandOutput extends ListFrameworksOutput, __MetadataBearer {}

/**
 * <p>Lists frameworks by type, with optional pagination. When <code>type</code> is omitted, the operation returns both MANAGED and CUSTOM frameworks.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, ListFrameworksCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, ListFrameworksCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // ListFrameworksInput
 *   type: "MANAGED" || "CUSTOM",
 *   environmentArn: "STRING_VALUE", // required
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListFrameworksCommand(input);
 * const response = await client.send(command);
 * // { // ListFrameworksOutput
 * //   frameworks: [ // FrameworkSummaryList // required
 * //     { // FrameworkSummary
 * //       type: "MANAGED" || "CUSTOM", // required
 * //       framework: "STRING_VALUE",
 * //       environment: "STRING_VALUE",
 * //       frameworkVersion: "STRING_VALUE",
 * //       title: "STRING_VALUE",
 * //       status: "ACTIVE" || "PENDING" || "PRE_PROD",
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListFrameworksCommandInput - {@link ListFrameworksCommandInput}
 * @returns {@link ListFrameworksCommandOutput}
 * @see {@link ListFrameworksCommandInput} for command's `input` shape.
 * @see {@link ListFrameworksCommandOutput} for command's `response` shape.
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
 * @example List the managed frameworks in an environment
 * ```javascript
 * // Lists the AWS-managed frameworks available in a governance environment before starting an assessment. Omit the type filter to page through custom frameworks as well.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   type: "MANAGED"
 * };
 * const command = new ListFrameworksCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   frameworks: [
 *     {
 *       framework: "AWS:PCI-DSS",
 *       frameworkVersion: "4",
 *       status: "ACTIVE",
 *       type: "MANAGED"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListFrameworksCommand extends command<ListFrameworksCommandInput, ListFrameworksCommandOutput>(
  _ep0,
  _mw0,
  "ListFrameworks",
  ListFrameworks$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListFrameworksInput;
      output: ListFrameworksOutput;
    };
    sdk: {
      input: ListFrameworksCommandInput;
      output: ListFrameworksCommandOutput;
    };
  };
}
