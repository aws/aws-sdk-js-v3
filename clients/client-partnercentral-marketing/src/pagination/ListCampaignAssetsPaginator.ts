// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCampaignAssetsCommand,
  ListCampaignAssetsCommandInput,
  ListCampaignAssetsCommandOutput,
} from "../commands/ListCampaignAssetsCommand";
import { PartnerCentralMarketingClient } from "../PartnerCentralMarketingClient";
import type { PartnerCentralMarketingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCampaignAssets: (
  config: PartnerCentralMarketingPaginationConfiguration,
  input: ListCampaignAssetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCampaignAssetsCommandOutput, NonNullable<ListCampaignAssetsCommandOutput["Items"]>[number]> = createPaginator<
  PartnerCentralMarketingPaginationConfiguration,
  ListCampaignAssetsCommandInput,
  ListCampaignAssetsCommandOutput,
  NonNullable<ListCampaignAssetsCommandOutput["Items"]>[number]
>(PartnerCentralMarketingClient, ListCampaignAssetsCommand, "NextToken", "NextToken", "MaxResults", "Items");
