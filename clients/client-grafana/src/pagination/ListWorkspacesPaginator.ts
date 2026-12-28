// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkspacesCommand,
  ListWorkspacesCommandInput,
  ListWorkspacesCommandOutput,
} from "../commands/ListWorkspacesCommand";
import { GrafanaClient } from "../GrafanaClient";
import type { GrafanaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkspaces: (
  config: GrafanaPaginationConfiguration,
  input: ListWorkspacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkspacesCommandOutput, NonNullable<ListWorkspacesCommandOutput["workspaces"]>[number]> = createPaginator<
  GrafanaPaginationConfiguration,
  ListWorkspacesCommandInput,
  ListWorkspacesCommandOutput,
  NonNullable<ListWorkspacesCommandOutput["workspaces"]>[number]
>(GrafanaClient, ListWorkspacesCommand, "nextToken", "nextToken", "maxResults", "workspaces");
