// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLineageGroupsCommand,
  ListLineageGroupsCommandInput,
  ListLineageGroupsCommandOutput,
} from "../commands/ListLineageGroupsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLineageGroups: (
  config: SageMakerPaginationConfiguration,
  input: ListLineageGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLineageGroupsCommandOutput, NonNullable<ListLineageGroupsCommandOutput["LineageGroupSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListLineageGroupsCommandInput,
  ListLineageGroupsCommandOutput,
  NonNullable<ListLineageGroupsCommandOutput["LineageGroupSummaries"]>[number]
>(SageMakerClient, ListLineageGroupsCommand, "NextToken", "NextToken", "MaxResults", "LineageGroupSummaries");
