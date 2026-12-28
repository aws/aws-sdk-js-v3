// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLongTermPricingCommand,
  ListLongTermPricingCommandInput,
  ListLongTermPricingCommandOutput,
} from "../commands/ListLongTermPricingCommand";
import { SnowballClient } from "../SnowballClient";
import type { SnowballPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLongTermPricing: (
  config: SnowballPaginationConfiguration,
  input: ListLongTermPricingCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLongTermPricingCommandOutput, NonNullable<ListLongTermPricingCommandOutput["LongTermPricingEntries"]>[number]> = createPaginator<
  SnowballPaginationConfiguration,
  ListLongTermPricingCommandInput,
  ListLongTermPricingCommandOutput,
  NonNullable<ListLongTermPricingCommandOutput["LongTermPricingEntries"]>[number]
>(SnowballClient, ListLongTermPricingCommand, "NextToken", "NextToken", "MaxResults", "LongTermPricingEntries");
