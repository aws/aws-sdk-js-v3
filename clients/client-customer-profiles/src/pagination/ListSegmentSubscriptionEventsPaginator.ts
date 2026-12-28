// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSegmentSubscriptionEventsCommand,
  ListSegmentSubscriptionEventsCommandInput,
  ListSegmentSubscriptionEventsCommandOutput,
} from "../commands/ListSegmentSubscriptionEventsCommand";
import { CustomerProfilesClient } from "../CustomerProfilesClient";
import type { CustomerProfilesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSegmentSubscriptionEvents: (
  config: CustomerProfilesPaginationConfiguration,
  input: ListSegmentSubscriptionEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSegmentSubscriptionEventsCommandOutput, NonNullable<ListSegmentSubscriptionEventsCommandOutput["Events"]>[number]> = createPaginator<
  CustomerProfilesPaginationConfiguration,
  ListSegmentSubscriptionEventsCommandInput,
  ListSegmentSubscriptionEventsCommandOutput,
  NonNullable<ListSegmentSubscriptionEventsCommandOutput["Events"]>[number]
>(CustomerProfilesClient, ListSegmentSubscriptionEventsCommand, "NextToken", "NextToken", "MaxResults", "Events");
