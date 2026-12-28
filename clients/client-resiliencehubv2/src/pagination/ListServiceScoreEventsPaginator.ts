// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListServiceScoreEventsCommand,
  ListServiceScoreEventsCommandInput,
  ListServiceScoreEventsCommandOutput,
} from "../commands/ListServiceScoreEventsCommand";
import { Resiliencehubv2Client } from "../Resiliencehubv2Client";
import type { Resiliencehubv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServiceScoreEvents: (
  config: Resiliencehubv2PaginationConfiguration,
  input: ListServiceScoreEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServiceScoreEventsCommandOutput, NonNullable<ListServiceScoreEventsCommandOutput["events"]>[number]> = createPaginator<
  Resiliencehubv2PaginationConfiguration,
  ListServiceScoreEventsCommandInput,
  ListServiceScoreEventsCommandOutput,
  NonNullable<ListServiceScoreEventsCommandOutput["events"]>[number]
>(Resiliencehubv2Client, ListServiceScoreEventsCommand, "nextToken", "nextToken", "maxResults", "events");
