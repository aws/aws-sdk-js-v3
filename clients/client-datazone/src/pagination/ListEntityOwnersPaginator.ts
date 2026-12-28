// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEntityOwnersCommand,
  ListEntityOwnersCommandInput,
  ListEntityOwnersCommandOutput,
} from "../commands/ListEntityOwnersCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEntityOwners: (
  config: DataZonePaginationConfiguration,
  input: ListEntityOwnersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEntityOwnersCommandOutput, NonNullable<ListEntityOwnersCommandOutput["owners"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListEntityOwnersCommandInput,
  ListEntityOwnersCommandOutput,
  NonNullable<ListEntityOwnersCommandOutput["owners"]>[number]
>(DataZoneClient, ListEntityOwnersCommand, "nextToken", "nextToken", "maxResults", "owners");
