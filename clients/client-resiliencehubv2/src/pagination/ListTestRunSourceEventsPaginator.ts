// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTestRunSourceEventsCommand,
  ListTestRunSourceEventsCommandInput,
  ListTestRunSourceEventsCommandOutput,
} from "../commands/ListTestRunSourceEventsCommand";
import { Resiliencehubv2Client } from "../Resiliencehubv2Client";
import type { Resiliencehubv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTestRunSourceEvents: (
  config: Resiliencehubv2PaginationConfiguration,
  input: ListTestRunSourceEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTestRunSourceEventsCommandOutput, NonNullable<ListTestRunSourceEventsCommandOutput["testRunSourceEvents"]>[number]> = createPaginator<
  Resiliencehubv2PaginationConfiguration,
  ListTestRunSourceEventsCommandInput,
  ListTestRunSourceEventsCommandOutput,
  NonNullable<ListTestRunSourceEventsCommandOutput["testRunSourceEvents"]>[number]
>(Resiliencehubv2Client, ListTestRunSourceEventsCommand, "nextToken", "nextToken", "maxResults", "testRunSourceEvents");
