// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchOmniClient } from "../CloudWatchOmniClient";
import {
  ListExperimentRunsCommand,
  ListExperimentRunsCommandInput,
  ListExperimentRunsCommandOutput,
} from "../commands/ListExperimentRunsCommand";
import type { CloudWatchOmniPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExperimentRuns: (
  config: CloudWatchOmniPaginationConfiguration,
  input: ListExperimentRunsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExperimentRunsCommandOutput, NonNullable<ListExperimentRunsCommandOutput["items"]>[number]> = createPaginator<
  CloudWatchOmniPaginationConfiguration,
  ListExperimentRunsCommandInput,
  ListExperimentRunsCommandOutput,
  NonNullable<ListExperimentRunsCommandOutput["items"]>[number]
>(CloudWatchOmniClient, ListExperimentRunsCommand, "nextToken", "nextToken", "maxResults", "items");
