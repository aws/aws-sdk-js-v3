// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListRecommendationEventsCommand,
  ListRecommendationEventsCommandInput,
  ListRecommendationEventsCommandOutput,
} from "../commands/ListRecommendationEventsCommand";
import { SESv2Client } from "../SESv2Client";
import type { SESv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecommendationEvents: (
  config: SESv2PaginationConfiguration,
  input: ListRecommendationEventsCommandInput,
  ...rest: any[]
) => Paginator<ListRecommendationEventsCommandOutput> = createPaginator<
  SESv2PaginationConfiguration,
  ListRecommendationEventsCommandInput,
  ListRecommendationEventsCommandOutput
>(SESv2Client, ListRecommendationEventsCommand, "NextToken", "NextToken", "PageSize");
