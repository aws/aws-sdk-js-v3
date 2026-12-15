// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListExtensionVersionsInput, ListExtensionVersionsOutput } from "../models/models_0";
import { ListExtensionVersions$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListExtensionVersionsCommand}.
 */
export interface ListExtensionVersionsCommandInput extends ListExtensionVersionsInput {}
/**
 * @public
 *
 * The output of {@link ListExtensionVersionsCommand}.
 */
export interface ListExtensionVersionsCommandOutput extends ListExtensionVersionsOutput, __MetadataBearer {}

/**
 * Lists the released versions of an extension, newest first, optionally filtered by a version selector.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudExtensionsClient, ListExtensionVersionsCommand } from "@aws-sdk/client-cloudextensions"; // ES Modules import
 * // const { CloudExtensionsClient, ListExtensionVersionsCommand } = require("@aws-sdk/client-cloudextensions"); // CommonJS import
 * // import type { CloudExtensionsClientConfig } from "@aws-sdk/client-cloudextensions";
 * const config = {}; // type is CloudExtensionsClientConfig
 * const client = new CloudExtensionsClient(config);
 * const input = { // ListExtensionVersionsInput
 *   identifier: "STRING_VALUE", // required
 *   versionSelector: "STRING_VALUE",
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListExtensionVersionsCommand(input);
 * const response = await client.send(command);
 * // { // ListExtensionVersionsOutput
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
 * @param ListExtensionVersionsCommandInput - {@link ListExtensionVersionsCommandInput}
 * @returns {@link ListExtensionVersionsCommandOutput}
 * @see {@link ListExtensionVersionsCommandInput} for command's `input` shape.
 * @see {@link ListExtensionVersionsCommandOutput} for command's `response` shape.
 * @see {@link CloudExtensionsClientResolvedConfig | config} for CloudExtensionsClient's `config` shape.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The specified resource does not exist or the caller does not have permission to access it.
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
export class ListExtensionVersionsCommand extends command<ListExtensionVersionsCommandInput, ListExtensionVersionsCommandOutput>(
  _ep0,
  _mw0,
  "ListExtensionVersions",
  ListExtensionVersions$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListExtensionVersionsInput;
      output: ListExtensionVersionsOutput;
    };
    sdk: {
      input: ListExtensionVersionsCommandInput;
      output: ListExtensionVersionsCommandOutput;
    };
  };
}
