// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRouterNetworkInterfacesCommand,
  ListRouterNetworkInterfacesCommandInput,
  ListRouterNetworkInterfacesCommandOutput,
} from "../commands/ListRouterNetworkInterfacesCommand";
import { MediaConnectClient } from "../MediaConnectClient";
import type { MediaConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRouterNetworkInterfaces: (
  config: MediaConnectPaginationConfiguration,
  input: ListRouterNetworkInterfacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRouterNetworkInterfacesCommandOutput, NonNullable<ListRouterNetworkInterfacesCommandOutput["RouterNetworkInterfaces"]>[number]> = createPaginator<
  MediaConnectPaginationConfiguration,
  ListRouterNetworkInterfacesCommandInput,
  ListRouterNetworkInterfacesCommandOutput,
  NonNullable<ListRouterNetworkInterfacesCommandOutput["RouterNetworkInterfaces"]>[number]
>(MediaConnectClient, ListRouterNetworkInterfacesCommand, "NextToken", "NextToken", "MaxResults", "RouterNetworkInterfaces");
