// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchOmniClient } from "../CloudWatchOmniClient";
import {
  ListObservationsCommand,
  ListObservationsCommandInput,
  ListObservationsCommandOutput,
} from "../commands/ListObservationsCommand";
import type { CloudWatchOmniPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListObservations: (
  config: CloudWatchOmniPaginationConfiguration,
  input: ListObservationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListObservationsCommandOutput, NonNullable<ListObservationsCommandOutput["items"]>[number]> = createPaginator<
  CloudWatchOmniPaginationConfiguration,
  ListObservationsCommandInput,
  ListObservationsCommandOutput,
  NonNullable<ListObservationsCommandOutput["items"]>[number]
>(CloudWatchOmniClient, ListObservationsCommand, "nextToken", "nextToken", "maxResults", "items");
