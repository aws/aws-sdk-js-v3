// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListDbNodesCommand, ListDbNodesCommandInput, ListDbNodesCommandOutput } from "../commands/ListDbNodesCommand";
import { OdbClient } from "../OdbClient";
import type { OdbPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDbNodes: (
  config: OdbPaginationConfiguration,
  input: ListDbNodesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDbNodesCommandOutput, NonNullable<ListDbNodesCommandOutput["dbNodes"]>[number]> = createPaginator<
  OdbPaginationConfiguration,
  ListDbNodesCommandInput,
  ListDbNodesCommandOutput,
  NonNullable<ListDbNodesCommandOutput["dbNodes"]>[number]
>(OdbClient, ListDbNodesCommand, "nextToken", "nextToken", "maxResults", "dbNodes");
