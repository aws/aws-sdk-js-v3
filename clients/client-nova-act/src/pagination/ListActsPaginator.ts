// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListActsCommand, ListActsCommandInput, ListActsCommandOutput } from "../commands/ListActsCommand";
import { NovaActClient } from "../NovaActClient";
import type { NovaActPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListActs: (
  config: NovaActPaginationConfiguration,
  input: ListActsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListActsCommandOutput, NonNullable<ListActsCommandOutput["actSummaries"]>[number]> = createPaginator<
  NovaActPaginationConfiguration,
  ListActsCommandInput,
  ListActsCommandOutput,
  NonNullable<ListActsCommandOutput["actSummaries"]>[number]
>(NovaActClient, ListActsCommand, "nextToken", "nextToken", "maxResults", "actSummaries");
