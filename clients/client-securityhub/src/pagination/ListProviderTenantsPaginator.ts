// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListProviderTenantsCommand,
  ListProviderTenantsCommandInput,
  ListProviderTenantsCommandOutput,
} from "../commands/ListProviderTenantsCommand";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProviderTenants: (
  config: SecurityHubPaginationConfiguration,
  input: ListProviderTenantsCommandInput,
  ...rest: any[]
) => Paginator<ListProviderTenantsCommandOutput> = createPaginator<
  SecurityHubPaginationConfiguration,
  ListProviderTenantsCommandInput,
  ListProviderTenantsCommandOutput
>(SecurityHubClient, ListProviderTenantsCommand, "NextToken", "NextToken", "MaxResults");
