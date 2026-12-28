// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ARCZonalShiftClient } from "../ARCZonalShiftClient";
import {
  ListZonalShiftsCommand,
  ListZonalShiftsCommandInput,
  ListZonalShiftsCommandOutput,
} from "../commands/ListZonalShiftsCommand";
import type { ARCZonalShiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListZonalShifts: (
  config: ARCZonalShiftPaginationConfiguration,
  input: ListZonalShiftsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListZonalShiftsCommandOutput, NonNullable<ListZonalShiftsCommandOutput["items"]>[number]> = createPaginator<
  ARCZonalShiftPaginationConfiguration,
  ListZonalShiftsCommandInput,
  ListZonalShiftsCommandOutput,
  NonNullable<ListZonalShiftsCommandOutput["items"]>[number]
>(ARCZonalShiftClient, ListZonalShiftsCommand, "nextToken", "nextToken", "maxResults", "items");
