// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFeatureGroupsCommand,
  ListFeatureGroupsCommandInput,
  ListFeatureGroupsCommandOutput,
} from "../commands/ListFeatureGroupsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFeatureGroups: (
  config: SageMakerPaginationConfiguration,
  input: ListFeatureGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFeatureGroupsCommandOutput, NonNullable<ListFeatureGroupsCommandOutput["FeatureGroupSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListFeatureGroupsCommandInput,
  ListFeatureGroupsCommandOutput,
  NonNullable<ListFeatureGroupsCommandOutput["FeatureGroupSummaries"]>[number]
>(SageMakerClient, ListFeatureGroupsCommand, "NextToken", "NextToken", "MaxResults", "FeatureGroupSummaries");
