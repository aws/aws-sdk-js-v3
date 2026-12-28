// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListTestsCommand, ListTestsCommandInput, ListTestsCommandOutput } from "../commands/ListTestsCommand";
import { Resiliencehubv2Client } from "../Resiliencehubv2Client";
import type { Resiliencehubv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTests: (
  config: Resiliencehubv2PaginationConfiguration,
  input: ListTestsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTestsCommandOutput, NonNullable<ListTestsCommandOutput["tests"]>[number]> = createPaginator<
  Resiliencehubv2PaginationConfiguration,
  ListTestsCommandInput,
  ListTestsCommandOutput,
  NonNullable<ListTestsCommandOutput["tests"]>[number]
>(Resiliencehubv2Client, ListTestsCommand, "nextToken", "nextToken", "maxResults", "tests");
