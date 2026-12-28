// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListFarmsCommand, ListFarmsCommandInput, ListFarmsCommandOutput } from "../commands/ListFarmsCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFarms: (
  config: DeadlinePaginationConfiguration,
  input: ListFarmsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFarmsCommandOutput, NonNullable<ListFarmsCommandOutput["farms"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListFarmsCommandInput,
  ListFarmsCommandOutput,
  NonNullable<ListFarmsCommandOutput["farms"]>[number]
>(DeadlineClient, ListFarmsCommand, "nextToken", "nextToken", "maxResults", "farms");
