// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCodeRepositoriesCommand,
  ListCodeRepositoriesCommandInput,
  ListCodeRepositoriesCommandOutput,
} from "../commands/ListCodeRepositoriesCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCodeRepositories: (
  config: SageMakerPaginationConfiguration,
  input: ListCodeRepositoriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCodeRepositoriesCommandOutput, NonNullable<ListCodeRepositoriesCommandOutput["CodeRepositorySummaryList"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListCodeRepositoriesCommandInput,
  ListCodeRepositoriesCommandOutput,
  NonNullable<ListCodeRepositoriesCommandOutput["CodeRepositorySummaryList"]>[number]
>(SageMakerClient, ListCodeRepositoriesCommand, "NextToken", "NextToken", "MaxResults", "CodeRepositorySummaryList");
