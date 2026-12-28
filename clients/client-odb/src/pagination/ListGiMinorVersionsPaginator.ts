// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGiMinorVersionsCommand,
  ListGiMinorVersionsCommandInput,
  ListGiMinorVersionsCommandOutput,
} from "../commands/ListGiMinorVersionsCommand";
import { OdbClient } from "../OdbClient";
import type { OdbPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGiMinorVersions: (
  config: OdbPaginationConfiguration,
  input: ListGiMinorVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGiMinorVersionsCommandOutput, NonNullable<ListGiMinorVersionsCommandOutput["giMinorVersions"]>[number]> = createPaginator<
  OdbPaginationConfiguration,
  ListGiMinorVersionsCommandInput,
  ListGiMinorVersionsCommandOutput,
  NonNullable<ListGiMinorVersionsCommandOutput["giMinorVersions"]>[number]
>(OdbClient, ListGiMinorVersionsCommand, "nextToken", "nextToken", "maxResults", "giMinorVersions");
