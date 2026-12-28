// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeartifactClient } from "../CodeartifactClient";
import {
  ListRepositoriesInDomainCommand,
  ListRepositoriesInDomainCommandInput,
  ListRepositoriesInDomainCommandOutput,
} from "../commands/ListRepositoriesInDomainCommand";
import type { CodeartifactPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRepositoriesInDomain: (
  config: CodeartifactPaginationConfiguration,
  input: ListRepositoriesInDomainCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRepositoriesInDomainCommandOutput, NonNullable<ListRepositoriesInDomainCommandOutput["repositories"]>[number]> = createPaginator<
  CodeartifactPaginationConfiguration,
  ListRepositoriesInDomainCommandInput,
  ListRepositoriesInDomainCommandOutput,
  NonNullable<ListRepositoriesInDomainCommandOutput["repositories"]>[number]
>(CodeartifactClient, ListRepositoriesInDomainCommand, "nextToken", "nextToken", "maxResults", "repositories");
