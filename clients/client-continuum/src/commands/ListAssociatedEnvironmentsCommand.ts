// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListAssociatedEnvironmentsInput, ListAssociatedEnvironmentsOutput } from "../models/models_0";
import { ListAssociatedEnvironments$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListAssociatedEnvironmentsCommand}.
 */
export interface ListAssociatedEnvironmentsCommandInput extends ListAssociatedEnvironmentsInput {}
/**
 * @public
 *
 * The output of {@link ListAssociatedEnvironmentsCommand}.
 */
export interface ListAssociatedEnvironmentsCommandOutput extends ListAssociatedEnvironmentsOutput, __MetadataBearer {}

/**
 * <p>Lists the Environments currently associated with one Collector in lexicographically ascending environmentArn order. The ARN identifies each Environment across accounts within the Collector's Region.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContinuumClient, ListAssociatedEnvironmentsCommand } from "@aws-sdk/client-continuum"; // ES Modules import
 * // const { ContinuumClient, ListAssociatedEnvironmentsCommand } = require("@aws-sdk/client-continuum"); // CommonJS import
 * // import type { ContinuumClientConfig } from "@aws-sdk/client-continuum";
 * const config = {}; // type is ContinuumClientConfig
 * const client = new ContinuumClient(config);
 * const input = { // ListAssociatedEnvironmentsInput
 *   collectorId: "STRING_VALUE", // required
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListAssociatedEnvironmentsCommand(input);
 * const response = await client.send(command);
 * // { // ListAssociatedEnvironmentsOutput
 * //   associatedEnvironments: [ // AssociatedEnvironments // required
 * //     { // AssociatedEnvironment
 * //       environmentId: "STRING_VALUE", // required
 * //       environmentArn: "STRING_VALUE", // required
 * //       name: "STRING_VALUE", // required
 * //       status: "ACTIVE", // required
 * //       createdAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListAssociatedEnvironmentsCommandInput - {@link ListAssociatedEnvironmentsCommandInput}
 * @returns {@link ListAssociatedEnvironmentsCommandOutput}
 * @see {@link ListAssociatedEnvironmentsCommandInput} for command's `input` shape.
 * @see {@link ListAssociatedEnvironmentsCommandOutput} for command's `response` shape.
 * @see {@link ContinuumClientResolvedConfig | config} for ContinuumClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have permission to perform this action. Verify that your IAM policy includes the required permissions.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An unexpected error occurred on the server. Try the request again.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The resource you requested doesn't exist. Check the identifier and try again.</p>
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
export class ListAssociatedEnvironmentsCommand extends command<ListAssociatedEnvironmentsCommandInput, ListAssociatedEnvironmentsCommandOutput>(
  _ep0,
  _mw0,
  "ListAssociatedEnvironments",
  ListAssociatedEnvironments$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListAssociatedEnvironmentsInput;
      output: ListAssociatedEnvironmentsOutput;
    };
    sdk: {
      input: ListAssociatedEnvironmentsCommandInput;
      output: ListAssociatedEnvironmentsCommandOutput;
    };
  };
}
