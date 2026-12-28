// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkspaceServiceAccountTokensCommand,
  ListWorkspaceServiceAccountTokensCommandInput,
  ListWorkspaceServiceAccountTokensCommandOutput,
} from "../commands/ListWorkspaceServiceAccountTokensCommand";
import { GrafanaClient } from "../GrafanaClient";
import type { GrafanaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkspaceServiceAccountTokens: (
  config: GrafanaPaginationConfiguration,
  input: ListWorkspaceServiceAccountTokensCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkspaceServiceAccountTokensCommandOutput, NonNullable<ListWorkspaceServiceAccountTokensCommandOutput["serviceAccountTokens"]>[number]> = createPaginator<
  GrafanaPaginationConfiguration,
  ListWorkspaceServiceAccountTokensCommandInput,
  ListWorkspaceServiceAccountTokensCommandOutput,
  NonNullable<ListWorkspaceServiceAccountTokensCommandOutput["serviceAccountTokens"]>[number]
>(GrafanaClient, ListWorkspaceServiceAccountTokensCommand, "nextToken", "nextToken", "maxResults", "serviceAccountTokens");
