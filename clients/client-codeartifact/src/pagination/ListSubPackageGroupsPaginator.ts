// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeartifactClient } from "../CodeartifactClient";
import {
  ListSubPackageGroupsCommand,
  ListSubPackageGroupsCommandInput,
  ListSubPackageGroupsCommandOutput,
} from "../commands/ListSubPackageGroupsCommand";
import type { CodeartifactPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSubPackageGroups: (
  config: CodeartifactPaginationConfiguration,
  input: ListSubPackageGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSubPackageGroupsCommandOutput, NonNullable<ListSubPackageGroupsCommandOutput["packageGroups"]>[number]> = createPaginator<
  CodeartifactPaginationConfiguration,
  ListSubPackageGroupsCommandInput,
  ListSubPackageGroupsCommandOutput,
  NonNullable<ListSubPackageGroupsCommandOutput["packageGroups"]>[number]
>(CodeartifactClient, ListSubPackageGroupsCommand, "nextToken", "nextToken", "maxResults", "packageGroups");
