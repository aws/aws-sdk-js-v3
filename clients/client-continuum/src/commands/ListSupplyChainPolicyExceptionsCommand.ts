// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  ListSupplyChainPolicyExceptionsRequest,
  ListSupplyChainPolicyExceptionsResponse,
} from "../models/models_0";
import { ListSupplyChainPolicyExceptions$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListSupplyChainPolicyExceptionsCommand}.
 */
export interface ListSupplyChainPolicyExceptionsCommandInput extends ListSupplyChainPolicyExceptionsRequest {}
/**
 * @public
 *
 * The output of {@link ListSupplyChainPolicyExceptionsCommand}.
 */
export interface ListSupplyChainPolicyExceptionsCommandOutput extends ListSupplyChainPolicyExceptionsResponse, __MetadataBearer {}

/**
 * <p>Lists policy exceptions owned by the calling account in the current Region.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContinuumClient, ListSupplyChainPolicyExceptionsCommand } from "@aws-sdk/client-continuum"; // ES Modules import
 * // const { ContinuumClient, ListSupplyChainPolicyExceptionsCommand } = require("@aws-sdk/client-continuum"); // CommonJS import
 * // import type { ContinuumClientConfig } from "@aws-sdk/client-continuum";
 * const config = {}; // type is ContinuumClientConfig
 * const client = new ContinuumClient(config);
 * const input = { // ListSupplyChainPolicyExceptionsRequest
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListSupplyChainPolicyExceptionsCommand(input);
 * const response = await client.send(command);
 * // { // ListSupplyChainPolicyExceptionsResponse
 * //   exceptions: [ // PolicyExceptionSummaryList // required
 * //     { // PolicyExceptionSummary
 * //       id: "STRING_VALUE", // required
 * //       arn: "STRING_VALUE", // required
 * //       name: "STRING_VALUE", // required
 * //       policyArn: "STRING_VALUE", // required
 * //       ruleIds: [ // RuleIdList // required
 * //         "STRING_VALUE",
 * //       ],
 * //       status: "ACTIVE" || "EXPIRED", // required
 * //       expiresAt: new Date("TIMESTAMP"), // required
 * //       createdAt: new Date("TIMESTAMP"), // required
 * //       updatedAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListSupplyChainPolicyExceptionsCommandInput - {@link ListSupplyChainPolicyExceptionsCommandInput}
 * @returns {@link ListSupplyChainPolicyExceptionsCommandOutput}
 * @see {@link ListSupplyChainPolicyExceptionsCommandInput} for command's `input` shape.
 * @see {@link ListSupplyChainPolicyExceptionsCommandOutput} for command's `response` shape.
 * @see {@link ContinuumClientResolvedConfig | config} for ContinuumClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have permission to perform this action. Verify that your IAM policy includes the required permissions.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An unexpected error occurred on the server. Try the request again.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied due to request throttling.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request isn't valid. Check the request parameters and try again.</p>
 *
 * @throws {@link ContinuumServiceException}
 * <p>Base exception class for all service exceptions from Continuum service.</p>
 *
 *
 * @public
 */
export class ListSupplyChainPolicyExceptionsCommand extends command<ListSupplyChainPolicyExceptionsCommandInput, ListSupplyChainPolicyExceptionsCommandOutput>(
  _ep0,
  _mw0,
  "ListSupplyChainPolicyExceptions",
  ListSupplyChainPolicyExceptions$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListSupplyChainPolicyExceptionsRequest;
      output: ListSupplyChainPolicyExceptionsResponse;
    };
    sdk: {
      input: ListSupplyChainPolicyExceptionsCommandInput;
      output: ListSupplyChainPolicyExceptionsCommandOutput;
    };
  };
}
