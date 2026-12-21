// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { RebuildWorkspacesRequest, RebuildWorkspacesResult } from "../models/models_1";
import { RebuildWorkspaces$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link RebuildWorkspacesCommand}.
 */
export interface RebuildWorkspacesCommandInput extends RebuildWorkspacesRequest {}
/**
 * @public
 *
 * The output of {@link RebuildWorkspacesCommand}.
 */
export interface RebuildWorkspacesCommandOutput extends RebuildWorkspacesResult, __MetadataBearer {}

/**
 * Rebuilds the specified WorkSpace.
 *
 * You cannot rebuild a WorkSpace unless its state is `AVAILABLE`, `ERROR`, `UNHEALTHY`, `STOPPED`, or `REBOOTING`.
 *
 * Rebuilding a WorkSpace is a potentially destructive action that can result in the loss of data. For more information, see [Rebuild a
 * WorkSpace](https://docs.aws.amazon.com/workspaces/latest/adminguide/reset-workspace.html).
 *
 * This operation is asynchronous and returns before the WorkSpaces have been completely rebuilt.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, RebuildWorkspacesCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, RebuildWorkspacesCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // RebuildWorkspacesRequest
 *   RebuildWorkspaceRequests: [ // RebuildWorkspaceRequests // required
 *     { // RebuildRequest
 *       WorkspaceId: "STRING_VALUE", // required
 *       SelectedSnapshotTimestamp: new Date("TIMESTAMP"),
 *     },
 *   ],
 * };
 * const command = new RebuildWorkspacesCommand(input);
 * const response = await client.send(command);
 * // { // RebuildWorkspacesResult
 * //   FailedRequests: [ // FailedRebuildWorkspaceRequests
 * //     { // FailedWorkspaceChangeRequest
 * //       WorkspaceId: "STRING_VALUE",
 * //       ErrorCode: "STRING_VALUE",
 * //       ErrorMessage: "STRING_VALUE",
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param RebuildWorkspacesCommandInput - {@link RebuildWorkspacesCommandInput}
 * @returns {@link RebuildWorkspacesCommandOutput}
 * @see {@link RebuildWorkspacesCommandInput} for command's `input` shape.
 * @see {@link RebuildWorkspacesCommandOutput} for command's `response` shape.
 * @see {@link WorkSpacesClientResolvedConfig | config} for WorkSpacesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * The user is not authorized to access a resource.
 *
 * @throws {@link OperationNotSupportedException} (client fault)
 *
 * This operation is not supported.
 *
 * @throws {@link WorkSpacesServiceException}
 *
 * Base exception class for all service exceptions from WorkSpaces service.
 *
 * @public
 */
export class RebuildWorkspacesCommand extends command<RebuildWorkspacesCommandInput, RebuildWorkspacesCommandOutput>(
  _ep0,
  _mw0,
  "RebuildWorkspaces",
  RebuildWorkspaces$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: RebuildWorkspacesRequest;
      output: RebuildWorkspacesResult;
    };
    sdk: {
      input: RebuildWorkspacesCommandInput;
      output: RebuildWorkspacesCommandOutput;
    };
  };
}
