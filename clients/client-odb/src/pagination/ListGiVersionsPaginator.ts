// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGiVersionsCommand,
  ListGiVersionsCommandInput,
  ListGiVersionsCommandOutput,
} from "../commands/ListGiVersionsCommand";
import { OdbClient } from "../OdbClient";
import type { OdbPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGiVersions: (
  config: OdbPaginationConfiguration,
  input: ListGiVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGiVersionsCommandOutput, NonNullable<ListGiVersionsCommandOutput["giVersions"]>[number]> = createPaginator<
  OdbPaginationConfiguration,
  ListGiVersionsCommandInput,
  ListGiVersionsCommandOutput,
  NonNullable<ListGiVersionsCommandOutput["giVersions"]>[number]
>(OdbClient, ListGiVersionsCommand, "nextToken", "nextToken", "maxResults", "giVersions");
