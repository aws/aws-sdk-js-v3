// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchWorkspacesCommand,
  SearchWorkspacesCommandInput,
  SearchWorkspacesCommandOutput,
} from "../commands/SearchWorkspacesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchWorkspaces: (
  config: ConnectPaginationConfiguration,
  input: SearchWorkspacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchWorkspacesCommandOutput, NonNullable<SearchWorkspacesCommandOutput["Workspaces"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchWorkspacesCommandInput,
  SearchWorkspacesCommandOutput,
  NonNullable<SearchWorkspacesCommandOutput["Workspaces"]>[number]
>(ConnectClient, SearchWorkspacesCommand, "NextToken", "NextToken", "MaxResults", "Workspaces");
