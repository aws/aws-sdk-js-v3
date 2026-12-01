// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListApiKeysRequest, ListApiKeysResponse } from "../models/models_0";
import { ListApiKeys$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListApiKeysCommand}.
 */
export interface ListApiKeysCommandInput extends ListApiKeysRequest {}
/**
 * @public
 *
 * The output of {@link ListApiKeysCommand}.
 */
export interface ListApiKeysCommandOutput extends ListApiKeysResponse, __MetadataBearer {}

/**
 * <p>Returns a list of the API keys for a branch. The response includes only the metadata for each key, not the key value. To get the value of a key, use GetApiKey.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, ListApiKeysCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, ListApiKeysCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // ListApiKeysRequest
 *   BranchArn: "STRING_VALUE", // required
 *   Status: "ACTIVE" || "INACTIVE",
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListApiKeysCommand(input);
 * const response = await client.send(command);
 * // { // ListApiKeysResponse
 * //   ApiKeys: [ // ApiKeySummaryList // required
 * //     { // ApiKeySummary
 * //       ApiKeyId: "STRING_VALUE", // required
 * //       Status: "ACTIVE" || "INACTIVE", // required
 * //       CreatedAt: new Date("TIMESTAMP"), // required
 * //       UpdatedAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListApiKeysCommandInput - {@link ListApiKeysCommandInput}
 * @returns {@link ListApiKeysCommandOutput}
 * @see {@link ListApiKeysCommandInput} for command's `input` shape.
 * @see {@link ListApiKeysCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal error occurred. Retry the request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because the request rate exceeds the allowed limit.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request contains invalid parameters or is otherwise malformed.</p>
 *
 * @throws {@link AmplifyGen3ServiceException}
 * <p>Base exception class for all service exceptions from AmplifyGen3 service.</p>
 *
 *
 * @public
 */
export class ListApiKeysCommand extends command<ListApiKeysCommandInput, ListApiKeysCommandOutput>(
  _ep0,
  _mw0,
  "ListApiKeys",
  ListApiKeys$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListApiKeysRequest;
      output: ListApiKeysResponse;
    };
    sdk: {
      input: ListApiKeysCommandInput;
      output: ListApiKeysCommandOutput;
    };
  };
}
