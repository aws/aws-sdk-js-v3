// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSubscriptionsCommand,
  ListSubscriptionsCommandInput,
  ListSubscriptionsCommandOutput,
} from "../commands/ListSubscriptionsCommand";
import { PricingPlanManagerClient } from "../PricingPlanManagerClient";
import type { PricingPlanManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSubscriptions: (
  config: PricingPlanManagerPaginationConfiguration,
  input: ListSubscriptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSubscriptionsCommandOutput, NonNullable<ListSubscriptionsCommandOutput["subscriptionSummaries"]>[number]> = createPaginator<
  PricingPlanManagerPaginationConfiguration,
  ListSubscriptionsCommandInput,
  ListSubscriptionsCommandOutput,
  NonNullable<ListSubscriptionsCommandOutput["subscriptionSummaries"]>[number]
>(PricingPlanManagerClient, ListSubscriptionsCommand, "nextToken", "nextToken", "", "subscriptionSummaries");
