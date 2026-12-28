// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListBusinessPlanAssociationsCommandOutput, NonNullable<ListBusinessPlanAssociationsCommandOutput["Associations"]>[number]> = createPaginator<
  PartnerCentralAccountPaginationConfiguration,
  ListBusinessPlanAssociationsCommandInput,
  ListBusinessPlanAssociationsCommandOutput,
  NonNullable<ListBusinessPlanAssociationsCommandOutput["Associations"]>[number]
>(PartnerCentralAccountClient, ListBusinessPlanAssociationsCommand, "NextToken", "NextToken", "MaxResults", "Associations");
