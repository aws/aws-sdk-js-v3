// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataSetsCommand,
  ListDataSetsCommandInput,
  ListDataSetsCommandOutput,
} from "../commands/ListDataSetsCommand";
import { M2Client } from "../M2Client";
import type { M2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataSets: (
  config: M2PaginationConfiguration,
  input: ListDataSetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataSetsCommandOutput, NonNullable<ListDataSetsCommandOutput["dataSets"]>[number]> = createPaginator<
  M2PaginationConfiguration,
  ListDataSetsCommandInput,
  ListDataSetsCommandOutput,
  NonNullable<ListDataSetsCommandOutput["dataSets"]>[number]
>(M2Client, ListDataSetsCommand, "nextToken", "nextToken", "maxResults", "dataSets");
