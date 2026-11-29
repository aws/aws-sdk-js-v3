// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListProfileEntriesInput, ListProfileEntriesOutput } from "../models/models_0";
import { ListProfileEntries$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListProfileEntriesCommand}.
 */
export interface ListProfileEntriesCommandInput extends ListProfileEntriesInput {}
/**
 * @public
 *
 * The output of {@link ListProfileEntriesCommand}.
 */
export interface ListProfileEntriesCommandOutput extends ListProfileEntriesOutput, __MetadataBearer {}

/**
 * Lists profile entries for a given profile.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudExtensionsClient, ListProfileEntriesCommand } from "@aws-sdk/client-cloudextensions"; // ES Modules import
 * // const { CloudExtensionsClient, ListProfileEntriesCommand } = require("@aws-sdk/client-cloudextensions"); // CommonJS import
 * // import type { CloudExtensionsClientConfig } from "@aws-sdk/client-cloudextensions";
 * const config = {}; // type is CloudExtensionsClientConfig
 * const client = new CloudExtensionsClient(config);
 * const input = { // ListProfileEntriesInput
 *   profileIdentifier: "STRING_VALUE", // required
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListProfileEntriesCommand(input);
 * const response = await client.send(command);
 * // { // ListProfileEntriesOutput
 * //   items: [ // ProfileEntrySummaries // required
 * //     { // ProfileEntrySummary
 * //       id: "STRING_VALUE", // required
 * //       name: "STRING_VALUE", // required
 * //       arn: "STRING_VALUE", // required
 * //       profileId: "STRING_VALUE", // required
 * //       profileName: "STRING_VALUE", // required
 * //       extensionId: "STRING_VALUE", // required
 * //       extensionDisplayName: "STRING_VALUE", // required
 * //       versionPolicy: { // VersionPolicy
 * //         updateStrategy: "AUTOMATIC" || "MANUAL",
 * //         versionSelector: "STRING_VALUE",
 * //       },
 * //       resolvedVersion: "STRING_VALUE",
 * //       latestVersion: "STRING_VALUE",
 * //       createdAt: new Date("TIMESTAMP"), // required
 * //       updatedAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListProfileEntriesCommandInput - {@link ListProfileEntriesCommandInput}
 * @returns {@link ListProfileEntriesCommandOutput}
 * @see {@link ListProfileEntriesCommandInput} for command's `input` shape.
 * @see {@link ListProfileEntriesCommandOutput} for command's `response` shape.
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
export class ListProfileEntriesCommand extends command<ListProfileEntriesCommandInput, ListProfileEntriesCommandOutput>(
  _ep0,
  _mw0,
  "ListProfileEntries",
  ListProfileEntries$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListProfileEntriesInput;
      output: ListProfileEntriesOutput;
    };
    sdk: {
      input: ListProfileEntriesCommandInput;
      output: ListProfileEntriesCommandOutput;
    };
  };
}
