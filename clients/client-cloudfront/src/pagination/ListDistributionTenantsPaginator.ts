// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFrontClient } from "../CloudFrontClient";
import {
  ListDistributionTenantsCommand,
  ListDistributionTenantsCommandInput,
  ListDistributionTenantsCommandOutput,
} from "../commands/ListDistributionTenantsCommand";
import type { CloudFrontPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDistributionTenants: (
  config: CloudFrontPaginationConfiguration,
  input: ListDistributionTenantsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDistributionTenantsCommandOutput, NonNullable<ListDistributionTenantsCommandOutput["DistributionTenantList"]>[number]> = createPaginator<
  CloudFrontPaginationConfiguration,
  ListDistributionTenantsCommandInput,
  ListDistributionTenantsCommandOutput,
  NonNullable<ListDistributionTenantsCommandOutput["DistributionTenantList"]>[number]
>(CloudFrontClient, ListDistributionTenantsCommand, "Marker", "NextMarker", "MaxItems", "DistributionTenantList");
