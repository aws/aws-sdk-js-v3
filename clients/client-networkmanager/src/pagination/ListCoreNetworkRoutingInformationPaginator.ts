// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCoreNetworkRoutingInformationCommand,
  ListCoreNetworkRoutingInformationCommandInput,
  ListCoreNetworkRoutingInformationCommandOutput,
} from "../commands/ListCoreNetworkRoutingInformationCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCoreNetworkRoutingInformation: (
  config: NetworkManagerPaginationConfiguration,
  input: ListCoreNetworkRoutingInformationCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCoreNetworkRoutingInformationCommandOutput, NonNullable<ListCoreNetworkRoutingInformationCommandOutput["CoreNetworkRoutingInformation"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  ListCoreNetworkRoutingInformationCommandInput,
  ListCoreNetworkRoutingInformationCommandOutput,
  NonNullable<ListCoreNetworkRoutingInformationCommandOutput["CoreNetworkRoutingInformation"]>[number]
>(NetworkManagerClient, ListCoreNetworkRoutingInformationCommand, "NextToken", "NextToken", "MaxResults", "CoreNetworkRoutingInformation");
