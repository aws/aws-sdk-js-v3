// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListUpdatesCommand, ListUpdatesCommandInput, ListUpdatesCommandOutput } from "../commands/ListUpdatesCommand";
import { RTBFabricClient } from "../RTBFabricClient";
import type { RTBFabricPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUpdates: (
  config: RTBFabricPaginationConfiguration,
  input: ListUpdatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUpdatesCommandOutput, NonNullable<ListUpdatesCommandOutput["updates"]>[number]> = createPaginator<
  RTBFabricPaginationConfiguration,
  ListUpdatesCommandInput,
  ListUpdatesCommandOutput,
  NonNullable<ListUpdatesCommandOutput["updates"]>[number]
>(RTBFabricClient, ListUpdatesCommand, "nextToken", "nextToken", "maxResults", "updates");
