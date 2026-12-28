// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDatasetGroupsCommand,
  ListDatasetGroupsCommandInput,
  ListDatasetGroupsCommandOutput,
} from "../commands/ListDatasetGroupsCommand";
import { PersonalizeClient } from "../PersonalizeClient";
import type { PersonalizePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDatasetGroups: (
  config: PersonalizePaginationConfiguration,
  input: ListDatasetGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDatasetGroupsCommandOutput, NonNullable<ListDatasetGroupsCommandOutput["datasetGroups"]>[number]> = createPaginator<
  PersonalizePaginationConfiguration,
  ListDatasetGroupsCommandInput,
  ListDatasetGroupsCommandOutput,
  NonNullable<ListDatasetGroupsCommandOutput["datasetGroups"]>[number]
>(PersonalizeClient, ListDatasetGroupsCommand, "nextToken", "nextToken", "maxResults", "datasetGroups");
