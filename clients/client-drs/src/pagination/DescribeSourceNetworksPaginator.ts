// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSourceNetworksCommand,
  DescribeSourceNetworksCommandInput,
  DescribeSourceNetworksCommandOutput,
} from "../commands/DescribeSourceNetworksCommand";
import { DrsClient } from "../DrsClient";
import type { DrsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSourceNetworks: (
  config: DrsPaginationConfiguration,
  input: DescribeSourceNetworksCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSourceNetworksCommandOutput, NonNullable<DescribeSourceNetworksCommandOutput["items"]>[number]> = createPaginator<
  DrsPaginationConfiguration,
  DescribeSourceNetworksCommandInput,
  DescribeSourceNetworksCommandOutput,
  NonNullable<DescribeSourceNetworksCommandOutput["items"]>[number]
>(DrsClient, DescribeSourceNetworksCommand, "nextToken", "nextToken", "maxResults", "items");
