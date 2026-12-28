// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSocialConnectionsCommand,
  ListSocialConnectionsCommandInput,
  ListSocialConnectionsCommandOutput,
} from "../commands/ListSocialConnectionsCommand";
import { PartnerCentralMarketingClient } from "../PartnerCentralMarketingClient";
import type { PartnerCentralMarketingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSocialConnections: (
  config: PartnerCentralMarketingPaginationConfiguration,
  input: ListSocialConnectionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSocialConnectionsCommandOutput, NonNullable<ListSocialConnectionsCommandOutput["Items"]>[number]> = createPaginator<
  PartnerCentralMarketingPaginationConfiguration,
  ListSocialConnectionsCommandInput,
  ListSocialConnectionsCommandOutput,
  NonNullable<ListSocialConnectionsCommandOutput["Items"]>[number]
>(PartnerCentralMarketingClient, ListSocialConnectionsCommand, "NextToken", "NextToken", "MaxResults", "Items");
