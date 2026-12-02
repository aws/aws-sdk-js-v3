// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListNetworkScopesCommand,
  ListNetworkScopesCommandInput,
  ListNetworkScopesCommandOutput,
} from "../commands/ListNetworkScopesCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNetworkScopes: (
  config: NetworkManagerPaginationConfiguration,
  input: ListNetworkScopesCommandInput,
  ...rest: any[]
) => Paginator<ListNetworkScopesCommandOutput> = createPaginator<
  NetworkManagerPaginationConfiguration,
  ListNetworkScopesCommandInput,
  ListNetworkScopesCommandOutput
>(NetworkManagerClient, ListNetworkScopesCommand, "NextToken", "NextToken", "MaxResults");
