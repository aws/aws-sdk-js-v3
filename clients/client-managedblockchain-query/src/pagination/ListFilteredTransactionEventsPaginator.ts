// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFilteredTransactionEventsCommand,
  ListFilteredTransactionEventsCommandInput,
  ListFilteredTransactionEventsCommandOutput,
} from "../commands/ListFilteredTransactionEventsCommand";
import { ManagedBlockchainQueryClient } from "../ManagedBlockchainQueryClient";
import type { ManagedBlockchainQueryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFilteredTransactionEvents: (
  config: ManagedBlockchainQueryPaginationConfiguration,
  input: ListFilteredTransactionEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFilteredTransactionEventsCommandOutput, NonNullable<ListFilteredTransactionEventsCommandOutput["events"]>[number]> = createPaginator<
  ManagedBlockchainQueryPaginationConfiguration,
  ListFilteredTransactionEventsCommandInput,
  ListFilteredTransactionEventsCommandOutput,
  NonNullable<ListFilteredTransactionEventsCommandOutput["events"]>[number]
>(ManagedBlockchainQueryClient, ListFilteredTransactionEventsCommand, "nextToken", "nextToken", "maxResults", "events");
