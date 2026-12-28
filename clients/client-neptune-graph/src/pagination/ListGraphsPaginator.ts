// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListGraphsCommand, ListGraphsCommandInput, ListGraphsCommandOutput } from "../commands/ListGraphsCommand";
import { NeptuneGraphClient } from "../NeptuneGraphClient";
import type { NeptuneGraphPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGraphs: (
  config: NeptuneGraphPaginationConfiguration,
  input: ListGraphsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGraphsCommandOutput, NonNullable<ListGraphsCommandOutput["graphs"]>[number]> = createPaginator<
  NeptuneGraphPaginationConfiguration,
  ListGraphsCommandInput,
  ListGraphsCommandOutput,
  NonNullable<ListGraphsCommandOutput["graphs"]>[number]
>(NeptuneGraphClient, ListGraphsCommand, "nextToken", "nextToken", "maxResults", "graphs");
