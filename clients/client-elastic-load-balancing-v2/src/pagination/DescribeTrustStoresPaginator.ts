// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTrustStoresCommand,
  DescribeTrustStoresCommandInput,
  DescribeTrustStoresCommandOutput,
} from "../commands/DescribeTrustStoresCommand";
import { ElasticLoadBalancingV2Client } from "../ElasticLoadBalancingV2Client";
import type { ElasticLoadBalancingV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTrustStores: (
  config: ElasticLoadBalancingV2PaginationConfiguration,
  input: DescribeTrustStoresCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTrustStoresCommandOutput, NonNullable<DescribeTrustStoresCommandOutput["TrustStores"]>[number]> = createPaginator<
  ElasticLoadBalancingV2PaginationConfiguration,
  DescribeTrustStoresCommandInput,
  DescribeTrustStoresCommandOutput,
  NonNullable<DescribeTrustStoresCommandOutput["TrustStores"]>[number]
>(ElasticLoadBalancingV2Client, DescribeTrustStoresCommand, "Marker", "NextMarker", "PageSize", "TrustStores");
