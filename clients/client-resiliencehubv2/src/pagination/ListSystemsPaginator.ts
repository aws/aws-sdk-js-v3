// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListSystemsCommand, ListSystemsCommandInput, ListSystemsCommandOutput } from "../commands/ListSystemsCommand";
import { Resiliencehubv2Client } from "../Resiliencehubv2Client";
import type { Resiliencehubv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSystems: (
  config: Resiliencehubv2PaginationConfiguration,
  input: ListSystemsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSystemsCommandOutput, NonNullable<ListSystemsCommandOutput["systemSummaries"]>[number]> = createPaginator<
  Resiliencehubv2PaginationConfiguration,
  ListSystemsCommandInput,
  ListSystemsCommandOutput,
  NonNullable<ListSystemsCommandOutput["systemSummaries"]>[number]
>(Resiliencehubv2Client, ListSystemsCommand, "nextToken", "nextToken", "maxResults", "systemSummaries");
