// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNetworkScopePrincipalsCommand,
  ListNetworkScopePrincipalsCommandInput,
  ListNetworkScopePrincipalsCommandOutput,
} from "../commands/ListNetworkScopePrincipalsCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNetworkScopePrincipals: (
  config: NetworkManagerPaginationConfiguration,
  input: ListNetworkScopePrincipalsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNetworkScopePrincipalsCommandOutput, NonNullable<ListNetworkScopePrincipalsCommandOutput["NetworkScopePrincipals"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  ListNetworkScopePrincipalsCommandInput,
  ListNetworkScopePrincipalsCommandOutput,
  NonNullable<ListNetworkScopePrincipalsCommandOutput["NetworkScopePrincipals"]>[number]
>(NetworkManagerClient, ListNetworkScopePrincipalsCommand, "NextToken", "NextToken", "MaxResults", "NetworkScopePrincipals");
