// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListBusinessPlanItemsCommandOutput> = createPaginator<
  PartnerCentralAccountPaginationConfiguration,
  ListBusinessPlanItemsCommandInput,
  ListBusinessPlanItemsCommandOutput
>(PartnerCentralAccountClient, ListBusinessPlanItemsCommand, "NextToken", "NextToken", "MaxResults");
