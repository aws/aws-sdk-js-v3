// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListExportsCommand, ListExportsCommandInput, ListExportsCommandOutput } from "../commands/ListExportsCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExports: (
  config: MgnPaginationConfiguration,
  input: ListExportsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExportsCommandOutput, NonNullable<ListExportsCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  ListExportsCommandInput,
  ListExportsCommandOutput,
  NonNullable<ListExportsCommandOutput["items"]>[number]
>(MgnClient, ListExportsCommand, "nextToken", "nextToken", "maxResults", "items");
