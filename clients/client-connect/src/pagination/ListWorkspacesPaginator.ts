// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkspacesCommand,
  ListWorkspacesCommandInput,
  ListWorkspacesCommandOutput,
} from "../commands/ListWorkspacesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkspaces: (
  config: ConnectPaginationConfiguration,
  input: ListWorkspacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkspacesCommandOutput, NonNullable<ListWorkspacesCommandOutput["WorkspaceSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListWorkspacesCommandInput,
  ListWorkspacesCommandOutput,
  NonNullable<ListWorkspacesCommandOutput["WorkspaceSummaryList"]>[number]
>(ConnectClient, ListWorkspacesCommand, "NextToken", "NextToken", "MaxResults", "WorkspaceSummaryList");
