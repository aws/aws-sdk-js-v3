// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListBusinessPlanAssociationsCommand,
  ListBusinessPlanAssociationsCommandInput,
  ListBusinessPlanAssociationsCommandOutput,
} from "../commands/ListBusinessPlanAssociationsCommand";
import { PartnerCentralAccountClient } from "../PartnerCentralAccountClient";
import type { PartnerCentralAccountPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBusinessPlanAssociations: (
  config: PartnerCentralAccountPaginationConfiguration,
  input: ListBusinessPlanAssociationsCommandInput,
  ...rest: any[]
) => Paginator<ListBusinessPlanAssociationsCommandOutput> = createPaginator<
  PartnerCentralAccountPaginationConfiguration,
  ListBusinessPlanAssociationsCommandInput,
  ListBusinessPlanAssociationsCommandOutput
>(PartnerCentralAccountClient, ListBusinessPlanAssociationsCommand, "NextToken", "NextToken", "MaxResults");
