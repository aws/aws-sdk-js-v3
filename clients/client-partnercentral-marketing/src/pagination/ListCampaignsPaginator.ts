// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCampaignsCommand,
  ListCampaignsCommandInput,
  ListCampaignsCommandOutput,
} from "../commands/ListCampaignsCommand";
import { PartnerCentralMarketingClient } from "../PartnerCentralMarketingClient";
import type { PartnerCentralMarketingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCampaigns: (
  config: PartnerCentralMarketingPaginationConfiguration,
  input: ListCampaignsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCampaignsCommandOutput, NonNullable<ListCampaignsCommandOutput["Items"]>[number]> = createPaginator<
  PartnerCentralMarketingPaginationConfiguration,
  ListCampaignsCommandInput,
  ListCampaignsCommandOutput,
  NonNullable<ListCampaignsCommandOutput["Items"]>[number]
>(PartnerCentralMarketingClient, ListCampaignsCommand, "NextToken", "NextToken", "MaxResults", "Items");
