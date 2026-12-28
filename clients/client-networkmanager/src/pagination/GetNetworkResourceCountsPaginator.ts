// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetNetworkResourceCountsCommand,
  GetNetworkResourceCountsCommandInput,
  GetNetworkResourceCountsCommandOutput,
} from "../commands/GetNetworkResourceCountsCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetNetworkResourceCounts: (
  config: NetworkManagerPaginationConfiguration,
  input: GetNetworkResourceCountsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetNetworkResourceCountsCommandOutput, NonNullable<GetNetworkResourceCountsCommandOutput["NetworkResourceCounts"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  GetNetworkResourceCountsCommandInput,
  GetNetworkResourceCountsCommandOutput,
  NonNullable<GetNetworkResourceCountsCommandOutput["NetworkResourceCounts"]>[number]
>(NetworkManagerClient, GetNetworkResourceCountsCommand, "NextToken", "NextToken", "MaxResults", "NetworkResourceCounts");
