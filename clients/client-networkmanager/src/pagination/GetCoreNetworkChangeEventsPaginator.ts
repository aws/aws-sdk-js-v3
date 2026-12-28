// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetCoreNetworkChangeEventsCommand,
  GetCoreNetworkChangeEventsCommandInput,
  GetCoreNetworkChangeEventsCommandOutput,
} from "../commands/GetCoreNetworkChangeEventsCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetCoreNetworkChangeEvents: (
  config: NetworkManagerPaginationConfiguration,
  input: GetCoreNetworkChangeEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetCoreNetworkChangeEventsCommandOutput, NonNullable<GetCoreNetworkChangeEventsCommandOutput["CoreNetworkChangeEvents"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  GetCoreNetworkChangeEventsCommandInput,
  GetCoreNetworkChangeEventsCommandOutput,
  NonNullable<GetCoreNetworkChangeEventsCommandOutput["CoreNetworkChangeEvents"]>[number]
>(NetworkManagerClient, GetCoreNetworkChangeEventsCommand, "NextToken", "NextToken", "MaxResults", "CoreNetworkChangeEvents");
