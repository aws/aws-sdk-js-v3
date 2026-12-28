// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeartifactClient } from "../CodeartifactClient";
import {
  ListPackageGroupsCommand,
  ListPackageGroupsCommandInput,
  ListPackageGroupsCommandOutput,
} from "../commands/ListPackageGroupsCommand";
import type { CodeartifactPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPackageGroups: (
  config: CodeartifactPaginationConfiguration,
  input: ListPackageGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPackageGroupsCommandOutput, NonNullable<ListPackageGroupsCommandOutput["packageGroups"]>[number]> = createPaginator<
  CodeartifactPaginationConfiguration,
  ListPackageGroupsCommandInput,
  ListPackageGroupsCommandOutput,
  NonNullable<ListPackageGroupsCommandOutput["packageGroups"]>[number]
>(CodeartifactClient, ListPackageGroupsCommand, "nextToken", "nextToken", "maxResults", "packageGroups");
