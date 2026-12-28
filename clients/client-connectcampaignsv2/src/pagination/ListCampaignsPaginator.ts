// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCampaignsCommand,
  ListCampaignsCommandInput,
  ListCampaignsCommandOutput,
} from "../commands/ListCampaignsCommand";
import { ConnectCampaignsV2Client } from "../ConnectCampaignsV2Client";
import type { ConnectCampaignsV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCampaigns: (
  config: ConnectCampaignsV2PaginationConfiguration,
  input: ListCampaignsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCampaignsCommandOutput, NonNullable<ListCampaignsCommandOutput["campaignSummaryList"]>[number]> = createPaginator<
  ConnectCampaignsV2PaginationConfiguration,
  ListCampaignsCommandInput,
  ListCampaignsCommandOutput,
  NonNullable<ListCampaignsCommandOutput["campaignSummaryList"]>[number]
>(ConnectCampaignsV2Client, ListCampaignsCommand, "nextToken", "nextToken", "maxResults", "campaignSummaryList");
