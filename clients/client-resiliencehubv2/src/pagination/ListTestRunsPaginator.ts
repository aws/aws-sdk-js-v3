// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTestRunsCommand,
  ListTestRunsCommandInput,
  ListTestRunsCommandOutput,
} from "../commands/ListTestRunsCommand";
import { Resiliencehubv2Client } from "../Resiliencehubv2Client";
import type { Resiliencehubv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTestRuns: (
  config: Resiliencehubv2PaginationConfiguration,
  input: ListTestRunsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTestRunsCommandOutput, NonNullable<ListTestRunsCommandOutput["testRuns"]>[number]> = createPaginator<
  Resiliencehubv2PaginationConfiguration,
  ListTestRunsCommandInput,
  ListTestRunsCommandOutput,
  NonNullable<ListTestRunsCommandOutput["testRuns"]>[number]
>(Resiliencehubv2Client, ListTestRunsCommand, "nextToken", "nextToken", "maxResults", "testRuns");
