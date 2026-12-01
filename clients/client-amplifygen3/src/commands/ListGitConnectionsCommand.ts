// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListGitConnectionsRequest, ListGitConnectionsResponse } from "../models/models_0";
import { ListGitConnections$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListGitConnectionsCommand}.
 */
export interface ListGitConnectionsCommandInput extends ListGitConnectionsRequest {}
/**
 * @public
 *
 * The output of {@link ListGitConnectionsCommand}.
 */
export interface ListGitConnectionsCommandOutput extends ListGitConnectionsResponse, __MetadataBearer {}

/**
 * <p>Lists the GitHub and GitLab accounts that are connected to your AWS account in this Region.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, ListGitConnectionsCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, ListGitConnectionsCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // ListGitConnectionsRequest
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListGitConnectionsCommand(input);
 * const response = await client.send(command);
 * // { // ListGitConnectionsResponse
 * //   GitConnections: [ // GitConnectionList // required
 * //     { // GitConnectionSummary
 * //       Provider: "GITHUB" || "GITLAB", // required
 * //       Owner: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListGitConnectionsCommandInput - {@link ListGitConnectionsCommandInput}
 * @returns {@link ListGitConnectionsCommandOutput}
 * @see {@link ListGitConnectionsCommandInput} for command's `input` shape.
 * @see {@link ListGitConnectionsCommandOutput} for command's `response` shape.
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
export class ListGitConnectionsCommand extends command<ListGitConnectionsCommandInput, ListGitConnectionsCommandOutput>(
  _ep0,
  _mw0,
  "ListGitConnections",
  ListGitConnections$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListGitConnectionsRequest;
      output: ListGitConnectionsResponse;
    };
    sdk: {
      input: ListGitConnectionsCommandInput;
      output: ListGitConnectionsCommandOutput;
    };
  };
}
