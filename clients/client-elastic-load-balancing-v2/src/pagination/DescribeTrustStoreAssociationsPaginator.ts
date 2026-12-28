// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTrustStoreAssociationsCommand,
  DescribeTrustStoreAssociationsCommandInput,
  DescribeTrustStoreAssociationsCommandOutput,
} from "../commands/DescribeTrustStoreAssociationsCommand";
import { ElasticLoadBalancingV2Client } from "../ElasticLoadBalancingV2Client";
import type { ElasticLoadBalancingV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTrustStoreAssociations: (
  config: ElasticLoadBalancingV2PaginationConfiguration,
  input: DescribeTrustStoreAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTrustStoreAssociationsCommandOutput, NonNullable<DescribeTrustStoreAssociationsCommandOutput["TrustStoreAssociations"]>[number]> = createPaginator<
  ElasticLoadBalancingV2PaginationConfiguration,
  DescribeTrustStoreAssociationsCommandInput,
  DescribeTrustStoreAssociationsCommandOutput,
  NonNullable<DescribeTrustStoreAssociationsCommandOutput["TrustStoreAssociations"]>[number]
>(ElasticLoadBalancingV2Client, DescribeTrustStoreAssociationsCommand, "Marker", "NextMarker", "PageSize", "TrustStoreAssociations");
