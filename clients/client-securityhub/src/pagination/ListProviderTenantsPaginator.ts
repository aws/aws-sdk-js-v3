// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListProviderTenantsCommandOutput, NonNullable<ListProviderTenantsCommandOutput["ProviderTenants"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  ListProviderTenantsCommandInput,
  ListProviderTenantsCommandOutput,
  NonNullable<ListProviderTenantsCommandOutput["ProviderTenants"]>[number]
>(SecurityHubClient, ListProviderTenantsCommand, "NextToken", "NextToken", "MaxResults", "ProviderTenants");
