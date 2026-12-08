// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListServiceScoreEventsCommandOutput> = createPaginator<
  Resiliencehubv2PaginationConfiguration,
  ListServiceScoreEventsCommandInput,
  ListServiceScoreEventsCommandOutput
>(Resiliencehubv2Client, ListServiceScoreEventsCommand, "nextToken", "nextToken", "maxResults");
