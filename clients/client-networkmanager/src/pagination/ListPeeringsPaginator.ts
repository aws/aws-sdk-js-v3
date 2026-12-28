// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPeeringsCommand,
  ListPeeringsCommandInput,
  ListPeeringsCommandOutput,
} from "../commands/ListPeeringsCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPeerings: (
  config: NetworkManagerPaginationConfiguration,
  input: ListPeeringsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPeeringsCommandOutput, NonNullable<ListPeeringsCommandOutput["Peerings"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  ListPeeringsCommandInput,
  ListPeeringsCommandOutput,
  NonNullable<ListPeeringsCommandOutput["Peerings"]>[number]
>(NetworkManagerClient, ListPeeringsCommand, "NextToken", "NextToken", "MaxResults", "Peerings");
