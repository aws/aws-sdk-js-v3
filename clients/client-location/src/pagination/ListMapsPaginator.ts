// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListMapsCommand, ListMapsCommandInput, ListMapsCommandOutput } from "../commands/ListMapsCommand";
import { LocationClient } from "../LocationClient";
import type { LocationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMaps: (
  config: LocationPaginationConfiguration,
  input: ListMapsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMapsCommandOutput, NonNullable<ListMapsCommandOutput["Entries"]>[number]> = createPaginator<
  LocationPaginationConfiguration,
  ListMapsCommandInput,
  ListMapsCommandOutput,
  NonNullable<ListMapsCommandOutput["Entries"]>[number]
>(LocationClient, ListMapsCommand, "NextToken", "NextToken", "MaxResults", "Entries");
