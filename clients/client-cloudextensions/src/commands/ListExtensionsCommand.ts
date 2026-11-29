// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListExtensionsInput, ListExtensionsOutput } from "../models/models_0";
import { ListExtensions$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListExtensionsCommand}.
 */
export interface ListExtensionsCommandInput extends ListExtensionsInput {}
/**
 * @public
 *
 * The output of {@link ListExtensionsCommand}.
 */
export interface ListExtensionsCommandOutput extends ListExtensionsOutput, __MetadataBearer {}

/**
 * Lists released extensions. Returns the latest version of each extension.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudExtensionsClient, ListExtensionsCommand } from "@aws-sdk/client-cloudextensions"; // ES Modules import
 * // const { CloudExtensionsClient, ListExtensionsCommand } = require("@aws-sdk/client-cloudextensions"); // CommonJS import
 * // import type { CloudExtensionsClientConfig } from "@aws-sdk/client-cloudextensions";
 * const config = {}; // type is CloudExtensionsClientConfig
 * const client = new CloudExtensionsClient(config);
 * const input = { // ListExtensionsInput
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListExtensionsCommand(input);
 * const response = await client.send(command);
 * // { // ListExtensionsOutput
 * //   items: [ // ExtensionSummaries // required
 * //     { // ExtensionSummary
 * //       id: "STRING_VALUE", // required
 * //       displayName: "STRING_VALUE", // required
 * //       arn: "STRING_VALUE", // required
 * //       version: "STRING_VALUE", // required
 * //       overview: "STRING_VALUE",
 * //       documentationLink: "STRING_VALUE",
 * //       releaseNotes: "STRING_VALUE",
 * //       releasedAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListExtensionsCommandInput - {@link ListExtensionsCommandInput}
 * @returns {@link ListExtensionsCommandOutput}
 * @see {@link ListExtensionsCommandInput} for command's `input` shape.
 * @see {@link ListExtensionsCommandOutput} for command's `response` shape.
 * @see {@link CloudExtensionsClientResolvedConfig | config} for CloudExtensionsClient's `config` shape.
 *
 * @throws {@link ValidationException} (client fault)
 *  The request was malformed or contained invalid parameter values.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller does not have permission to perform the operation.
 *
 * @throws {@link InternalServerException} (server fault)
 *  The service couldn't process the request because of an internal error. Retry with capped exponential backoff and jitter.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request rate exceeded a limit. Retry with capped exponential backoff and jitter.
 *
 * @throws {@link CloudExtensionsServiceException}
 * <p>Base exception class for all service exceptions from CloudExtensions service.</p>
 *
 *
 * @public
 */
export class ListExtensionsCommand extends command<ListExtensionsCommandInput, ListExtensionsCommandOutput>(
  _ep0,
  _mw0,
  "ListExtensions",
  ListExtensions$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListExtensionsInput;
      output: ListExtensionsOutput;
    };
    sdk: {
      input: ListExtensionsCommandInput;
      output: ListExtensionsCommandOutput;
    };
  };
}
