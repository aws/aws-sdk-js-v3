// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCampaignsCommand,
  ListCampaignsCommandInput,
  ListCampaignsCommandOutput,
} from "../commands/ListCampaignsCommand";
import { ConnectCampaignsClient } from "../ConnectCampaignsClient";
import type { ConnectCampaignsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCampaigns: (
  config: ConnectCampaignsPaginationConfiguration,
  input: ListCampaignsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCampaignsCommandOutput, NonNullable<ListCampaignsCommandOutput["campaignSummaryList"]>[number]> = createPaginator<
  ConnectCampaignsPaginationConfiguration,
  ListCampaignsCommandInput,
  ListCampaignsCommandOutput,
  NonNullable<ListCampaignsCommandOutput["campaignSummaryList"]>[number]
>(ConnectCampaignsClient, ListCampaignsCommand, "nextToken", "nextToken", "maxResults", "campaignSummaryList");
