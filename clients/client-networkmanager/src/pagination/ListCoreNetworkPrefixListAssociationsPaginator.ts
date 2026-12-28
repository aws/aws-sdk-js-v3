// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCoreNetworkPrefixListAssociationsCommand,
  ListCoreNetworkPrefixListAssociationsCommandInput,
  ListCoreNetworkPrefixListAssociationsCommandOutput,
} from "../commands/ListCoreNetworkPrefixListAssociationsCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCoreNetworkPrefixListAssociations: (
  config: NetworkManagerPaginationConfiguration,
  input: ListCoreNetworkPrefixListAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCoreNetworkPrefixListAssociationsCommandOutput, NonNullable<ListCoreNetworkPrefixListAssociationsCommandOutput["PrefixListAssociations"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  ListCoreNetworkPrefixListAssociationsCommandInput,
  ListCoreNetworkPrefixListAssociationsCommandOutput,
  NonNullable<ListCoreNetworkPrefixListAssociationsCommandOutput["PrefixListAssociations"]>[number]
>(NetworkManagerClient, ListCoreNetworkPrefixListAssociationsCommand, "NextToken", "NextToken", "MaxResults", "PrefixListAssociations");
