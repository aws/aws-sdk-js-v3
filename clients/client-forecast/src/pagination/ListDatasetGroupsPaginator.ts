// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDatasetGroupsCommand,
  ListDatasetGroupsCommandInput,
  ListDatasetGroupsCommandOutput,
} from "../commands/ListDatasetGroupsCommand";
import { ForecastClient } from "../ForecastClient";
import type { ForecastPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDatasetGroups: (
  config: ForecastPaginationConfiguration,
  input: ListDatasetGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDatasetGroupsCommandOutput, NonNullable<ListDatasetGroupsCommandOutput["DatasetGroups"]>[number]> = createPaginator<
  ForecastPaginationConfiguration,
  ListDatasetGroupsCommandInput,
  ListDatasetGroupsCommandOutput,
  NonNullable<ListDatasetGroupsCommandOutput["DatasetGroups"]>[number]
>(ForecastClient, ListDatasetGroupsCommand, "NextToken", "NextToken", "MaxResults", "DatasetGroups");
