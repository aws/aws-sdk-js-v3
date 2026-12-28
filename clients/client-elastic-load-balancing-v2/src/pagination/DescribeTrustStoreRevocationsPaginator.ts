// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTrustStoreRevocationsCommand,
  DescribeTrustStoreRevocationsCommandInput,
  DescribeTrustStoreRevocationsCommandOutput,
} from "../commands/DescribeTrustStoreRevocationsCommand";
import { ElasticLoadBalancingV2Client } from "../ElasticLoadBalancingV2Client";
import type { ElasticLoadBalancingV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTrustStoreRevocations: (
  config: ElasticLoadBalancingV2PaginationConfiguration,
  input: DescribeTrustStoreRevocationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTrustStoreRevocationsCommandOutput, NonNullable<DescribeTrustStoreRevocationsCommandOutput["TrustStoreRevocations"]>[number]> = createPaginator<
  ElasticLoadBalancingV2PaginationConfiguration,
  DescribeTrustStoreRevocationsCommandInput,
  DescribeTrustStoreRevocationsCommandOutput,
  NonNullable<DescribeTrustStoreRevocationsCommandOutput["TrustStoreRevocations"]>[number]
>(ElasticLoadBalancingV2Client, DescribeTrustStoreRevocationsCommand, "Marker", "NextMarker", "PageSize", "TrustStoreRevocations");
