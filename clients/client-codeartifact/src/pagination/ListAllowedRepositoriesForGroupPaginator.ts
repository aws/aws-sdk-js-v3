// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeartifactClient } from "../CodeartifactClient";
import {
  ListAllowedRepositoriesForGroupCommand,
  ListAllowedRepositoriesForGroupCommandInput,
  ListAllowedRepositoriesForGroupCommandOutput,
} from "../commands/ListAllowedRepositoriesForGroupCommand";
import type { CodeartifactPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAllowedRepositoriesForGroup: (
  config: CodeartifactPaginationConfiguration,
  input: ListAllowedRepositoriesForGroupCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAllowedRepositoriesForGroupCommandOutput, NonNullable<ListAllowedRepositoriesForGroupCommandOutput["allowedRepositories"]>[number]> = createPaginator<
  CodeartifactPaginationConfiguration,
  ListAllowedRepositoriesForGroupCommandInput,
  ListAllowedRepositoriesForGroupCommandOutput,
  NonNullable<ListAllowedRepositoriesForGroupCommandOutput["allowedRepositories"]>[number]
>(CodeartifactClient, ListAllowedRepositoriesForGroupCommand, "nextToken", "nextToken", "maxResults", "allowedRepositories");
