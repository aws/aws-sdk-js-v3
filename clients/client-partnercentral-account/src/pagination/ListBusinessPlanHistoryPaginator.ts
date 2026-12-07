// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListBusinessPlanHistoryCommandOutput> = createPaginator<
  PartnerCentralAccountPaginationConfiguration,
  ListBusinessPlanHistoryCommandInput,
  ListBusinessPlanHistoryCommandOutput
>(PartnerCentralAccountClient, ListBusinessPlanHistoryCommand, "NextToken", "NextToken", "MaxResults");
