// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListGitBranchesRequest, ListGitBranchesResponse } from "../models/models_0";
import { ListGitBranches$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListGitBranchesCommand}.
 */
export interface ListGitBranchesCommandInput extends ListGitBranchesRequest {}
/**
 * @public
 *
 * The output of {@link ListGitBranchesCommand}.
 */
export interface ListGitBranchesCommandOutput extends ListGitBranchesResponse, __MetadataBearer {}

/**
 * Lists the branches of a repository. The AWS Management Console uses this operation to show the branches that you can choose from when
 * you create an app.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, ListGitBranchesCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, ListGitBranchesCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // ListGitBranchesRequest
 *   Provider: "GITHUB" || "GITLAB", // required
 *   Owner: "STRING_VALUE", // required
 *   RepositoryName: "STRING_VALUE",
 *   RepositoryPath: "STRING_VALUE", // required
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListGitBranchesCommand(input);
 * const response = await client.send(command);
 * // { // ListGitBranchesResponse
 * //   Branches: [ // GitBranchList // required
 * //     { // GitBranchSummary
 * //       Name: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListGitBranchesCommandInput - {@link ListGitBranchesCommandInput}
 * @returns {@link ListGitBranchesCommandOutput}
 * @see {@link ListGitBranchesCommandInput} for command's `input` shape.
 * @see {@link ListGitBranchesCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient permissions to perform this action.
 *
 * @throws {@link GitConnectionDisconnectedException} (client fault)
 *
 * The Git connection doesn't exist, or the Git provider no longer accepts its access. For example, the app was uninstalled or access was
 * revoked. Reconnect the Git provider account, and then try again.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal error occurred. Retry the request.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied because the request rate exceeds the allowed limit.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request contains invalid parameters or is otherwise malformed.
 *
 * @throws {@link AmplifyGen3ServiceException}
 *
 * Base exception class for all service exceptions from AmplifyGen3 service.
 *
 * @public
 */
export class ListGitBranchesCommand extends command<ListGitBranchesCommandInput, ListGitBranchesCommandOutput>(
  _ep0,
  _mw0,
  "ListGitBranches",
  ListGitBranches$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListGitBranchesRequest;
      output: ListGitBranchesResponse;
    };
    sdk: {
      input: ListGitBranchesCommandInput;
      output: ListGitBranchesCommandOutput;
    };
  };
}
