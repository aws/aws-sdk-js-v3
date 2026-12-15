// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListSourceUploadsRequest, ListSourceUploadsResponse } from "../models/models_0";
import { ListSourceUploads$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListSourceUploadsCommand}.
 */
export interface ListSourceUploadsCommandInput extends ListSourceUploadsRequest {}
/**
 * @public
 *
 * The output of {@link ListSourceUploadsCommand}.
 */
export interface ListSourceUploadsCommandOutput extends ListSourceUploadsResponse, __MetadataBearer {}

/**
 * <p>Returns a list of the source uploads in the account.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, ListSourceUploadsCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, ListSourceUploadsCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // ListSourceUploadsRequest
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListSourceUploadsCommand(input);
 * const response = await client.send(command);
 * // { // ListSourceUploadsResponse
 * //   SourceUploads: [ // SourceUploadSummaryList // required
 * //     { // SourceUploadSummary
 * //       SourceUploadId: "STRING_VALUE", // required
 * //       CreatedAt: new Date("TIMESTAMP"), // required
 * //       UploadExpiresAt: new Date("TIMESTAMP"), // required
 * //       SizeInBytes: Number("long"), // required
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListSourceUploadsCommandInput - {@link ListSourceUploadsCommandInput}
 * @returns {@link ListSourceUploadsCommandOutput}
 * @see {@link ListSourceUploadsCommandInput} for command's `input` shape.
 * @see {@link ListSourceUploadsCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal error occurred. Retry the request.</p>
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
export class ListSourceUploadsCommand extends command<ListSourceUploadsCommandInput, ListSourceUploadsCommandOutput>(
  _ep0,
  _mw0,
  "ListSourceUploads",
  ListSourceUploads$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListSourceUploadsRequest;
      output: ListSourceUploadsResponse;
    };
    sdk: {
      input: ListSourceUploadsCommandInput;
      output: ListSourceUploadsCommandOutput;
    };
  };
}
