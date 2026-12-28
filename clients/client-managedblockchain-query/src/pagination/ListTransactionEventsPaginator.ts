// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTransactionEventsCommand,
  ListTransactionEventsCommandInput,
  ListTransactionEventsCommandOutput,
} from "../commands/ListTransactionEventsCommand";
import { ManagedBlockchainQueryClient } from "../ManagedBlockchainQueryClient";
import type { ManagedBlockchainQueryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTransactionEvents: (
  config: ManagedBlockchainQueryPaginationConfiguration,
  input: ListTransactionEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTransactionEventsCommandOutput, NonNullable<ListTransactionEventsCommandOutput["events"]>[number]> = createPaginator<
  ManagedBlockchainQueryPaginationConfiguration,
  ListTransactionEventsCommandInput,
  ListTransactionEventsCommandOutput,
  NonNullable<ListTransactionEventsCommandOutput["events"]>[number]
>(ManagedBlockchainQueryClient, ListTransactionEventsCommand, "nextToken", "nextToken", "maxResults", "events");
