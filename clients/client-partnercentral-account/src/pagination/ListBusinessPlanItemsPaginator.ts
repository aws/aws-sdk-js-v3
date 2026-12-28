// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListBusinessPlanItemsCommand,
  ListBusinessPlanItemsCommandInput,
  ListBusinessPlanItemsCommandOutput,
} from "../commands/ListBusinessPlanItemsCommand";
import { PartnerCentralAccountClient } from "../PartnerCentralAccountClient";
import type { PartnerCentralAccountPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBusinessPlanItems: (
  config: PartnerCentralAccountPaginationConfiguration,
  input: ListBusinessPlanItemsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBusinessPlanItemsCommandOutput, NonNullable<ListBusinessPlanItemsCommandOutput["BusinessPlanItemSummaryList"]>[number]> = createPaginator<
  PartnerCentralAccountPaginationConfiguration,
  ListBusinessPlanItemsCommandInput,
  ListBusinessPlanItemsCommandOutput,
  NonNullable<ListBusinessPlanItemsCommandOutput["BusinessPlanItemSummaryList"]>[number]
>(PartnerCentralAccountClient, ListBusinessPlanItemsCommand, "NextToken", "NextToken", "MaxResults", "BusinessPlanItemSummaryList");
