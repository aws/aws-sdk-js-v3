// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListBusinessPlansCommand,
  ListBusinessPlansCommandInput,
  ListBusinessPlansCommandOutput,
} from "../commands/ListBusinessPlansCommand";
import { PartnerCentralAccountClient } from "../PartnerCentralAccountClient";
import type { PartnerCentralAccountPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBusinessPlans: (
  config: PartnerCentralAccountPaginationConfiguration,
  input: ListBusinessPlansCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBusinessPlansCommandOutput, NonNullable<ListBusinessPlansCommandOutput["BusinessPlanSummaryList"]>[number]> = createPaginator<
  PartnerCentralAccountPaginationConfiguration,
  ListBusinessPlansCommandInput,
  ListBusinessPlansCommandOutput,
  NonNullable<ListBusinessPlansCommandOutput["BusinessPlanSummaryList"]>[number]
>(PartnerCentralAccountClient, ListBusinessPlansCommand, "NextToken", "NextToken", "MaxResults", "BusinessPlanSummaryList");
