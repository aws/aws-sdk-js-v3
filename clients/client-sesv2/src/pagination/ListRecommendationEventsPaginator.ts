// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListRecommendationEventsCommandOutput, NonNullable<ListRecommendationEventsCommandOutput["Events"]>[number]> = createPaginator<
  SESv2PaginationConfiguration,
  ListRecommendationEventsCommandInput,
  ListRecommendationEventsCommandOutput,
  NonNullable<ListRecommendationEventsCommandOutput["Events"]>[number]
>(SESv2Client, ListRecommendationEventsCommand, "NextToken", "NextToken", "PageSize", "Events");
