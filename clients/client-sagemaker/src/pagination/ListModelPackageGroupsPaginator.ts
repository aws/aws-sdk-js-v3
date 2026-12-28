// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListModelPackageGroupsCommand,
  ListModelPackageGroupsCommandInput,
  ListModelPackageGroupsCommandOutput,
} from "../commands/ListModelPackageGroupsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListModelPackageGroups: (
  config: SageMakerPaginationConfiguration,
  input: ListModelPackageGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListModelPackageGroupsCommandOutput, NonNullable<ListModelPackageGroupsCommandOutput["ModelPackageGroupSummaryList"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListModelPackageGroupsCommandInput,
  ListModelPackageGroupsCommandOutput,
  NonNullable<ListModelPackageGroupsCommandOutput["ModelPackageGroupSummaryList"]>[number]
>(SageMakerClient, ListModelPackageGroupsCommand, "NextToken", "NextToken", "MaxResults", "ModelPackageGroupSummaryList");
