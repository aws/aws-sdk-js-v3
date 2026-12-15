// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListProfilesInput, ListProfilesOutput } from "../models/models_0";
import { ListProfiles$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListProfilesCommand}.
 */
export interface ListProfilesCommandInput extends ListProfilesInput {}
/**
 * @public
 *
 * The output of {@link ListProfilesCommand}.
 */
export interface ListProfilesCommandOutput extends ListProfilesOutput, __MetadataBearer {}

/**
 * Lists profiles in the account, optionally filtered by name.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudExtensionsClient, ListProfilesCommand } from "@aws-sdk/client-cloudextensions"; // ES Modules import
 * // const { CloudExtensionsClient, ListProfilesCommand } = require("@aws-sdk/client-cloudextensions"); // CommonJS import
 * // import type { CloudExtensionsClientConfig } from "@aws-sdk/client-cloudextensions";
 * const config = {}; // type is CloudExtensionsClientConfig
 * const client = new CloudExtensionsClient(config);
 * const input = { // ListProfilesInput
 *   name: "STRING_VALUE",
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListProfilesCommand(input);
 * const response = await client.send(command);
 * // { // ListProfilesOutput
 * //   items: [ // ProfileSummaries // required
 * //     { // ProfileSummary
 * //       id: "STRING_VALUE", // required
 * //       name: "STRING_VALUE", // required
 * //       arn: "STRING_VALUE", // required
 * //       entryCount: Number("int"), // required
 * //       createdAt: new Date("TIMESTAMP"), // required
 * //       updatedAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListProfilesCommandInput - {@link ListProfilesCommandInput}
 * @returns {@link ListProfilesCommandOutput}
 * @see {@link ListProfilesCommandInput} for command's `input` shape.
 * @see {@link ListProfilesCommandOutput} for command's `response` shape.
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
export class ListProfilesCommand extends command<ListProfilesCommandInput, ListProfilesCommandOutput>(
  _ep0,
  _mw0,
  "ListProfiles",
  ListProfiles$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListProfilesInput;
      output: ListProfilesOutput;
    };
    sdk: {
      input: ListProfilesCommandInput;
      output: ListProfilesCommandOutput;
    };
  };
}
