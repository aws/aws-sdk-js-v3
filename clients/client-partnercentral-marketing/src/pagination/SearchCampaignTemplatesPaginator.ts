// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchCampaignTemplatesCommand,
  SearchCampaignTemplatesCommandInput,
  SearchCampaignTemplatesCommandOutput,
} from "../commands/SearchCampaignTemplatesCommand";
import { PartnerCentralMarketingClient } from "../PartnerCentralMarketingClient";
import type { PartnerCentralMarketingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchCampaignTemplates: (
  config: PartnerCentralMarketingPaginationConfiguration,
  input: SearchCampaignTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchCampaignTemplatesCommandOutput, NonNullable<SearchCampaignTemplatesCommandOutput["CampaignTemplates"]>[number]> = createPaginator<
  PartnerCentralMarketingPaginationConfiguration,
  SearchCampaignTemplatesCommandInput,
  SearchCampaignTemplatesCommandOutput,
  NonNullable<SearchCampaignTemplatesCommandOutput["CampaignTemplates"]>[number]
>(PartnerCentralMarketingClient, SearchCampaignTemplatesCommand, "NextToken", "NextToken", "MaxResults", "CampaignTemplates");
