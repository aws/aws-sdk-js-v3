// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCampaignsCommand,
  ListCampaignsCommandInput,
  ListCampaignsCommandOutput,
} from "../commands/ListCampaignsCommand";
import { PersonalizeClient } from "../PersonalizeClient";
import type { PersonalizePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCampaigns: (
  config: PersonalizePaginationConfiguration,
  input: ListCampaignsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCampaignsCommandOutput, NonNullable<ListCampaignsCommandOutput["campaigns"]>[number]> = createPaginator<
  PersonalizePaginationConfiguration,
  ListCampaignsCommandInput,
  ListCampaignsCommandOutput,
  NonNullable<ListCampaignsCommandOutput["campaigns"]>[number]
>(PersonalizeClient, ListCampaignsCommand, "nextToken", "nextToken", "maxResults", "campaigns");
