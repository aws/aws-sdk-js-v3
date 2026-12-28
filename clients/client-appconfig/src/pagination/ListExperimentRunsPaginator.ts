// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppConfigClient } from "../AppConfigClient";
import {
  ListExperimentRunsCommand,
  ListExperimentRunsCommandInput,
  ListExperimentRunsCommandOutput,
} from "../commands/ListExperimentRunsCommand";
import type { AppConfigPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExperimentRuns: (
  config: AppConfigPaginationConfiguration,
  input: ListExperimentRunsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExperimentRunsCommandOutput, NonNullable<ListExperimentRunsCommandOutput["Items"]>[number]> = createPaginator<
  AppConfigPaginationConfiguration,
  ListExperimentRunsCommandInput,
  ListExperimentRunsCommandOutput,
  NonNullable<ListExperimentRunsCommandOutput["Items"]>[number]
>(AppConfigClient, ListExperimentRunsCommand, "NextToken", "NextToken", "MaxResults", "Items");
