// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListContextStoreAssociationsCommand,
  ListContextStoreAssociationsCommandInput,
  ListContextStoreAssociationsCommandOutput,
} from "../commands/ListContextStoreAssociationsCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContextStoreAssociations: (
  config: NetworkManagerPaginationConfiguration,
  input: ListContextStoreAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContextStoreAssociationsCommandOutput, NonNullable<ListContextStoreAssociationsCommandOutput["ContextStoreAssociations"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  ListContextStoreAssociationsCommandInput,
  ListContextStoreAssociationsCommandOutput,
  NonNullable<ListContextStoreAssociationsCommandOutput["ContextStoreAssociations"]>[number]
>(NetworkManagerClient, ListContextStoreAssociationsCommand, "NextToken", "NextToken", "MaxResults", "ContextStoreAssociations");
