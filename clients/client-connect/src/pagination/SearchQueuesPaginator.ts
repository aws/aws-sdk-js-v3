// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchQueuesCommand,
  SearchQueuesCommandInput,
  SearchQueuesCommandOutput,
} from "../commands/SearchQueuesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchQueues: (
  config: ConnectPaginationConfiguration,
  input: SearchQueuesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchQueuesCommandOutput, NonNullable<SearchQueuesCommandOutput["Queues"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchQueuesCommandInput,
  SearchQueuesCommandOutput,
  NonNullable<SearchQueuesCommandOutput["Queues"]>[number]
>(ConnectClient, SearchQueuesCommand, "NextToken", "NextToken", "MaxResults", "Queues");
