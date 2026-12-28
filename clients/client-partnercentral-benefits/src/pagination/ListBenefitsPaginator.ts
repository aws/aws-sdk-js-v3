// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListBenefitsCommand,
  ListBenefitsCommandInput,
  ListBenefitsCommandOutput,
} from "../commands/ListBenefitsCommand";
import { PartnerCentralBenefitsClient } from "../PartnerCentralBenefitsClient";
import type { PartnerCentralBenefitsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBenefits: (
  config: PartnerCentralBenefitsPaginationConfiguration,
  input: ListBenefitsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBenefitsCommandOutput, NonNullable<ListBenefitsCommandOutput["BenefitSummaries"]>[number]> = createPaginator<
  PartnerCentralBenefitsPaginationConfiguration,
  ListBenefitsCommandInput,
  ListBenefitsCommandOutput,
  NonNullable<ListBenefitsCommandOutput["BenefitSummaries"]>[number]
>(PartnerCentralBenefitsClient, ListBenefitsCommand, "NextToken", "NextToken", "MaxResults", "BenefitSummaries");
