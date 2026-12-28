// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkspaceServiceAccountsCommand,
  ListWorkspaceServiceAccountsCommandInput,
  ListWorkspaceServiceAccountsCommandOutput,
} from "../commands/ListWorkspaceServiceAccountsCommand";
import { GrafanaClient } from "../GrafanaClient";
import type { GrafanaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkspaceServiceAccounts: (
  config: GrafanaPaginationConfiguration,
  input: ListWorkspaceServiceAccountsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkspaceServiceAccountsCommandOutput, NonNullable<ListWorkspaceServiceAccountsCommandOutput["serviceAccounts"]>[number]> = createPaginator<
  GrafanaPaginationConfiguration,
  ListWorkspaceServiceAccountsCommandInput,
  ListWorkspaceServiceAccountsCommandOutput,
  NonNullable<ListWorkspaceServiceAccountsCommandOutput["serviceAccounts"]>[number]
>(GrafanaClient, ListWorkspaceServiceAccountsCommand, "nextToken", "nextToken", "maxResults", "serviceAccounts");
