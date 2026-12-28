// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkspacePagesCommand,
  ListWorkspacePagesCommandInput,
  ListWorkspacePagesCommandOutput,
} from "../commands/ListWorkspacePagesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkspacePages: (
  config: ConnectPaginationConfiguration,
  input: ListWorkspacePagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkspacePagesCommandOutput, NonNullable<ListWorkspacePagesCommandOutput["WorkspacePageList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListWorkspacePagesCommandInput,
  ListWorkspacePagesCommandOutput,
  NonNullable<ListWorkspacePagesCommandOutput["WorkspacePageList"]>[number]
>(ConnectClient, ListWorkspacePagesCommand, "NextToken", "NextToken", "MaxResults", "WorkspacePageList");
