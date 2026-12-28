// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeListenerCertificatesCommand,
  DescribeListenerCertificatesCommandInput,
  DescribeListenerCertificatesCommandOutput,
} from "../commands/DescribeListenerCertificatesCommand";
import { ElasticLoadBalancingV2Client } from "../ElasticLoadBalancingV2Client";
import type { ElasticLoadBalancingV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeListenerCertificates: (
  config: ElasticLoadBalancingV2PaginationConfiguration,
  input: DescribeListenerCertificatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeListenerCertificatesCommandOutput, NonNullable<DescribeListenerCertificatesCommandOutput["Certificates"]>[number]> = createPaginator<
  ElasticLoadBalancingV2PaginationConfiguration,
  DescribeListenerCertificatesCommandInput,
  DescribeListenerCertificatesCommandOutput,
  NonNullable<DescribeListenerCertificatesCommandOutput["Certificates"]>[number]
>(ElasticLoadBalancingV2Client, DescribeListenerCertificatesCommand, "Marker", "NextMarker", "", "Certificates");
