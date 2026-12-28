// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListExperimentsCommandOutput, NonNullable<ListExperimentsCommandOutput["items"]>[number]> = createPaginator<
  CloudWatchOmniPaginationConfiguration,
  ListExperimentsCommandInput,
  ListExperimentsCommandOutput,
  NonNullable<ListExperimentsCommandOutput["items"]>[number]
>(CloudWatchOmniClient, ListExperimentsCommand, "nextToken", "nextToken", "maxResults", "items");
