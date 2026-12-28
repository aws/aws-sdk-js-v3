// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListEventsCommand, ListEventsCommandInput, ListEventsCommandOutput } from "../commands/ListEventsCommand";
import { OpenSearchMemoryClient } from "../OpenSearchMemoryClient";
import type { OpenSearchMemoryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEvents: (
  config: OpenSearchMemoryPaginationConfiguration,
  input: ListEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEventsCommandOutput, NonNullable<ListEventsCommandOutput["events"]>[number]> = createPaginator<
  OpenSearchMemoryPaginationConfiguration,
  ListEventsCommandInput,
  ListEventsCommandOutput,
  NonNullable<ListEventsCommandOutput["events"]>[number]
>(OpenSearchMemoryClient, ListEventsCommand, "nextToken", "nextToken", "maxResults", "events");
