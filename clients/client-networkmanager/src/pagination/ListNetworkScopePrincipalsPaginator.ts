// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListNetworkScopePrincipalsCommandOutput> = createPaginator<
  NetworkManagerPaginationConfiguration,
  ListNetworkScopePrincipalsCommandInput,
  ListNetworkScopePrincipalsCommandOutput
>(NetworkManagerClient, ListNetworkScopePrincipalsCommand, "NextToken", "NextToken", "MaxResults");
