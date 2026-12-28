// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmpClient } from "../AmpClient";
import {
  ListWorkspacesCommand,
  ListWorkspacesCommandInput,
  ListWorkspacesCommandOutput,
} from "../commands/ListWorkspacesCommand";
import type { AmpPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkspaces: (
  config: AmpPaginationConfiguration,
  input: ListWorkspacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkspacesCommandOutput, NonNullable<ListWorkspacesCommandOutput["workspaces"]>[number]> = createPaginator<
  AmpPaginationConfiguration,
  ListWorkspacesCommandInput,
  ListWorkspacesCommandOutput,
  NonNullable<ListWorkspacesCommandOutput["workspaces"]>[number]
>(AmpClient, ListWorkspacesCommand, "nextToken", "nextToken", "maxResults", "workspaces");
