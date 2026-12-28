// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListConnectInstanceIntegrationsCommand,
  ListConnectInstanceIntegrationsCommandInput,
  ListConnectInstanceIntegrationsCommandOutput,
} from "../commands/ListConnectInstanceIntegrationsCommand";
import { ConnectCampaignsV2Client } from "../ConnectCampaignsV2Client";
import type { ConnectCampaignsV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConnectInstanceIntegrations: (
  config: ConnectCampaignsV2PaginationConfiguration,
  input: ListConnectInstanceIntegrationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConnectInstanceIntegrationsCommandOutput, NonNullable<ListConnectInstanceIntegrationsCommandOutput["integrationSummaryList"]>[number]> = createPaginator<
  ConnectCampaignsV2PaginationConfiguration,
  ListConnectInstanceIntegrationsCommandInput,
  ListConnectInstanceIntegrationsCommandOutput,
  NonNullable<ListConnectInstanceIntegrationsCommandOutput["integrationSummaryList"]>[number]
>(ConnectCampaignsV2Client, ListConnectInstanceIntegrationsCommand, "nextToken", "nextToken", "maxResults", "integrationSummaryList");
