// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListNetworkScopesCommandOutput, NonNullable<ListNetworkScopesCommandOutput["NetworkScopes"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  ListNetworkScopesCommandInput,
  ListNetworkScopesCommandOutput,
  NonNullable<ListNetworkScopesCommandOutput["NetworkScopes"]>[number]
>(NetworkManagerClient, ListNetworkScopesCommand, "NextToken", "NextToken", "MaxResults", "NetworkScopes");
