// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListExperimentRunsCommandOutput> = createPaginator<
  CloudWatchOmniPaginationConfiguration,
  ListExperimentRunsCommandInput,
  ListExperimentRunsCommandOutput
>(CloudWatchOmniClient, ListExperimentRunsCommand, "nextToken", "nextToken", "maxResults");
