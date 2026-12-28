// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTestSourcesCommand,
  ListTestSourcesCommandInput,
  ListTestSourcesCommandOutput,
} from "../commands/ListTestSourcesCommand";
import { Resiliencehubv2Client } from "../Resiliencehubv2Client";
import type { Resiliencehubv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTestSources: (
  config: Resiliencehubv2PaginationConfiguration,
  input: ListTestSourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTestSourcesCommandOutput, NonNullable<ListTestSourcesCommandOutput["testSources"]>[number]> = createPaginator<
  Resiliencehubv2PaginationConfiguration,
  ListTestSourcesCommandInput,
  ListTestSourcesCommandOutput,
  NonNullable<ListTestSourcesCommandOutput["testSources"]>[number]
>(Resiliencehubv2Client, ListTestSourcesCommand, "nextToken", "nextToken", "maxResults", "testSources");
