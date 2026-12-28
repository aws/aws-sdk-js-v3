// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListBenefitApplicationsCommand,
  ListBenefitApplicationsCommandInput,
  ListBenefitApplicationsCommandOutput,
} from "../commands/ListBenefitApplicationsCommand";
import { PartnerCentralBenefitsClient } from "../PartnerCentralBenefitsClient";
import type { PartnerCentralBenefitsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBenefitApplications: (
  config: PartnerCentralBenefitsPaginationConfiguration,
  input: ListBenefitApplicationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBenefitApplicationsCommandOutput, NonNullable<ListBenefitApplicationsCommandOutput["BenefitApplicationSummaries"]>[number]> = createPaginator<
  PartnerCentralBenefitsPaginationConfiguration,
  ListBenefitApplicationsCommandInput,
  ListBenefitApplicationsCommandOutput,
  NonNullable<ListBenefitApplicationsCommandOutput["BenefitApplicationSummaries"]>[number]
>(PartnerCentralBenefitsClient, ListBenefitApplicationsCommand, "NextToken", "NextToken", "MaxResults", "BenefitApplicationSummaries");
