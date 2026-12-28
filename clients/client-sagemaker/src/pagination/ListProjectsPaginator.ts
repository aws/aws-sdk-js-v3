// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProjectsCommand,
  ListProjectsCommandInput,
  ListProjectsCommandOutput,
} from "../commands/ListProjectsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProjects: (
  config: SageMakerPaginationConfiguration,
  input: ListProjectsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProjectsCommandOutput, NonNullable<ListProjectsCommandOutput["ProjectSummaryList"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListProjectsCommandInput,
  ListProjectsCommandOutput,
  NonNullable<ListProjectsCommandOutput["ProjectSummaryList"]>[number]
>(SageMakerClient, ListProjectsCommand, "NextToken", "NextToken", "MaxResults", "ProjectSummaryList");
