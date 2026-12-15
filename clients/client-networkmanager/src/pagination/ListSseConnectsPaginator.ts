// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListSseConnectsCommandOutput> = createPaginator<
  NetworkManagerPaginationConfiguration,
  ListSseConnectsCommandInput,
  ListSseConnectsCommandOutput
>(NetworkManagerClient, ListSseConnectsCommand, "NextToken", "NextToken", "MaxResults");
