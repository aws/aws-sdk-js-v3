// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListBenefitAllocationsCommand,
  ListBenefitAllocationsCommandInput,
  ListBenefitAllocationsCommandOutput,
} from "../commands/ListBenefitAllocationsCommand";
import { PartnerCentralBenefitsClient } from "../PartnerCentralBenefitsClient";
import type { PartnerCentralBenefitsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBenefitAllocations: (
  config: PartnerCentralBenefitsPaginationConfiguration,
  input: ListBenefitAllocationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBenefitAllocationsCommandOutput, NonNullable<ListBenefitAllocationsCommandOutput["BenefitAllocationSummaries"]>[number]> = createPaginator<
  PartnerCentralBenefitsPaginationConfiguration,
  ListBenefitAllocationsCommandInput,
  ListBenefitAllocationsCommandOutput,
  NonNullable<ListBenefitAllocationsCommandOutput["BenefitAllocationSummaries"]>[number]
>(PartnerCentralBenefitsClient, ListBenefitAllocationsCommand, "NextToken", "NextToken", "MaxResults", "BenefitAllocationSummaries");
