// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeGlobalNetworksCommand,
  DescribeGlobalNetworksCommandInput,
  DescribeGlobalNetworksCommandOutput,
} from "../commands/DescribeGlobalNetworksCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeGlobalNetworks: (
  config: NetworkManagerPaginationConfiguration,
  input: DescribeGlobalNetworksCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeGlobalNetworksCommandOutput, NonNullable<DescribeGlobalNetworksCommandOutput["GlobalNetworks"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  DescribeGlobalNetworksCommandInput,
  DescribeGlobalNetworksCommandOutput,
  NonNullable<DescribeGlobalNetworksCommandOutput["GlobalNetworks"]>[number]
>(NetworkManagerClient, DescribeGlobalNetworksCommand, "NextToken", "NextToken", "MaxResults", "GlobalNetworks");
