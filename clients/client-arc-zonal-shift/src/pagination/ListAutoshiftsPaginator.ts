// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ARCZonalShiftClient } from "../ARCZonalShiftClient";
import {
  ListAutoshiftsCommand,
  ListAutoshiftsCommandInput,
  ListAutoshiftsCommandOutput,
} from "../commands/ListAutoshiftsCommand";
import type { ARCZonalShiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAutoshifts: (
  config: ARCZonalShiftPaginationConfiguration,
  input: ListAutoshiftsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAutoshiftsCommandOutput, NonNullable<ListAutoshiftsCommandOutput["items"]>[number]> = createPaginator<
  ARCZonalShiftPaginationConfiguration,
  ListAutoshiftsCommandInput,
  ListAutoshiftsCommandOutput,
  NonNullable<ListAutoshiftsCommandOutput["items"]>[number]
>(ARCZonalShiftClient, ListAutoshiftsCommand, "nextToken", "nextToken", "maxResults", "items");
