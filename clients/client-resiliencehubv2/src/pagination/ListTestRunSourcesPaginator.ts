// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTestRunSourcesCommand,
  ListTestRunSourcesCommandInput,
  ListTestRunSourcesCommandOutput,
} from "../commands/ListTestRunSourcesCommand";
import { Resiliencehubv2Client } from "../Resiliencehubv2Client";
import type { Resiliencehubv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTestRunSources: (
  config: Resiliencehubv2PaginationConfiguration,
  input: ListTestRunSourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTestRunSourcesCommandOutput, NonNullable<ListTestRunSourcesCommandOutput["testRunSources"]>[number]> = createPaginator<
  Resiliencehubv2PaginationConfiguration,
  ListTestRunSourcesCommandInput,
  ListTestRunSourcesCommandOutput,
  NonNullable<ListTestRunSourcesCommandOutput["testRunSources"]>[number]
>(Resiliencehubv2Client, ListTestRunSourcesCommand, "nextToken", "nextToken", "maxResults", "testRunSources");
