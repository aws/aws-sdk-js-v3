// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListContextChangesCommand,
  ListContextChangesCommandInput,
  ListContextChangesCommandOutput,
} from "../commands/ListContextChangesCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContextChanges: (
  config: NetworkManagerPaginationConfiguration,
  input: ListContextChangesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContextChangesCommandOutput, NonNullable<ListContextChangesCommandOutput["ContextChanges"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  ListContextChangesCommandInput,
  ListContextChangesCommandOutput,
  NonNullable<ListContextChangesCommandOutput["ContextChanges"]>[number]
>(NetworkManagerClient, ListContextChangesCommand, "NextToken", "NextToken", "MaxResults", "ContextChanges");
