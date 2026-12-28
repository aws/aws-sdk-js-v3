// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSseConnectsCommand,
  ListSseConnectsCommandInput,
  ListSseConnectsCommandOutput,
} from "../commands/ListSseConnectsCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSseConnects: (
  config: NetworkManagerPaginationConfiguration,
  input: ListSseConnectsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSseConnectsCommandOutput, NonNullable<ListSseConnectsCommandOutput["SseConnects"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  ListSseConnectsCommandInput,
  ListSseConnectsCommandOutput,
  NonNullable<ListSseConnectsCommandOutput["SseConnects"]>[number]
>(NetworkManagerClient, ListSseConnectsCommand, "NextToken", "NextToken", "MaxResults", "SseConnects");
