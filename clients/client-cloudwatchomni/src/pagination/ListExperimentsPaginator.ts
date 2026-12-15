// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { CloudWatchOmniClient } from "../CloudWatchOmniClient";
import {
  ListExperimentsCommand,
  ListExperimentsCommandInput,
  ListExperimentsCommandOutput,
} from "../commands/ListExperimentsCommand";
import type { CloudWatchOmniPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExperiments: (
  config: CloudWatchOmniPaginationConfiguration,
  input: ListExperimentsCommandInput,
  ...rest: any[]
) => Paginator<ListExperimentsCommandOutput> = createPaginator<
  CloudWatchOmniPaginationConfiguration,
  ListExperimentsCommandInput,
  ListExperimentsCommandOutput
>(CloudWatchOmniClient, ListExperimentsCommand, "nextToken", "nextToken", "maxResults");
