// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListExportsCommand, ListExportsCommandInput, ListExportsCommandOutput } from "../commands/ListExportsCommand";
import { SimpleDBv2Client } from "../SimpleDBv2Client";
import type { SimpleDBv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExports: (
  config: SimpleDBv2PaginationConfiguration,
  input: ListExportsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExportsCommandOutput, NonNullable<ListExportsCommandOutput["exportSummaries"]>[number]> = createPaginator<
  SimpleDBv2PaginationConfiguration,
  ListExportsCommandInput,
  ListExportsCommandOutput,
  NonNullable<ListExportsCommandOutput["exportSummaries"]>[number]
>(SimpleDBv2Client, ListExportsCommand, "nextToken", "nextToken", "maxResults", "exportSummaries");
