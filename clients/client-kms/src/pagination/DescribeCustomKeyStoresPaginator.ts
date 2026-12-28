// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeCustomKeyStoresCommand,
  DescribeCustomKeyStoresCommandInput,
  DescribeCustomKeyStoresCommandOutput,
} from "../commands/DescribeCustomKeyStoresCommand";
import { KMSClient } from "../KMSClient";
import type { KMSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeCustomKeyStores: (
  config: KMSPaginationConfiguration,
  input: DescribeCustomKeyStoresCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeCustomKeyStoresCommandOutput, NonNullable<DescribeCustomKeyStoresCommandOutput["CustomKeyStores"]>[number]> = createPaginator<
  KMSPaginationConfiguration,
  DescribeCustomKeyStoresCommandInput,
  DescribeCustomKeyStoresCommandOutput,
  NonNullable<DescribeCustomKeyStoresCommandOutput["CustomKeyStores"]>[number]
>(KMSClient, DescribeCustomKeyStoresCommand, "Marker", "NextMarker", "Limit", "CustomKeyStores");
