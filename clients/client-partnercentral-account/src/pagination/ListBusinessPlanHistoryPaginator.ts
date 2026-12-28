// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListBusinessPlanHistoryCommand,
  ListBusinessPlanHistoryCommandInput,
  ListBusinessPlanHistoryCommandOutput,
} from "../commands/ListBusinessPlanHistoryCommand";
import { PartnerCentralAccountClient } from "../PartnerCentralAccountClient";
import type { PartnerCentralAccountPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBusinessPlanHistory: (
  config: PartnerCentralAccountPaginationConfiguration,
  input: ListBusinessPlanHistoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBusinessPlanHistoryCommandOutput, NonNullable<ListBusinessPlanHistoryCommandOutput["Entries"]>[number]> = createPaginator<
  PartnerCentralAccountPaginationConfiguration,
  ListBusinessPlanHistoryCommandInput,
  ListBusinessPlanHistoryCommandOutput,
  NonNullable<ListBusinessPlanHistoryCommandOutput["Entries"]>[number]
>(PartnerCentralAccountClient, ListBusinessPlanHistoryCommand, "NextToken", "NextToken", "MaxResults", "Entries");
