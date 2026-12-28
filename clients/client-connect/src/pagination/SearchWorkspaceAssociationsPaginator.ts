// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchWorkspaceAssociationsCommand,
  SearchWorkspaceAssociationsCommandInput,
  SearchWorkspaceAssociationsCommandOutput,
} from "../commands/SearchWorkspaceAssociationsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchWorkspaceAssociations: (
  config: ConnectPaginationConfiguration,
  input: SearchWorkspaceAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchWorkspaceAssociationsCommandOutput, NonNullable<SearchWorkspaceAssociationsCommandOutput["WorkspaceAssociations"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchWorkspaceAssociationsCommandInput,
  SearchWorkspaceAssociationsCommandOutput,
  NonNullable<SearchWorkspaceAssociationsCommandOutput["WorkspaceAssociations"]>[number]
>(ConnectClient, SearchWorkspaceAssociationsCommand, "NextToken", "NextToken", "MaxResults", "WorkspaceAssociations");
