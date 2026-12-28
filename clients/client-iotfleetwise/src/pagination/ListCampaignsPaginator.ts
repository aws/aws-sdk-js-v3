// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCampaignsCommand,
  ListCampaignsCommandInput,
  ListCampaignsCommandOutput,
} from "../commands/ListCampaignsCommand";
import { IoTFleetWiseClient } from "../IoTFleetWiseClient";
import type { IoTFleetWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCampaigns: (
  config: IoTFleetWisePaginationConfiguration,
  input: ListCampaignsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCampaignsCommandOutput, NonNullable<ListCampaignsCommandOutput["campaignSummaries"]>[number]> = createPaginator<
  IoTFleetWisePaginationConfiguration,
  ListCampaignsCommandInput,
  ListCampaignsCommandOutput,
  NonNullable<ListCampaignsCommandOutput["campaignSummaries"]>[number]
>(IoTFleetWiseClient, ListCampaignsCommand, "nextToken", "nextToken", "maxResults", "campaignSummaries");
