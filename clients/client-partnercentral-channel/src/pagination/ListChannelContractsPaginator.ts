// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListChannelContractsCommand,
  ListChannelContractsCommandInput,
  ListChannelContractsCommandOutput,
} from "../commands/ListChannelContractsCommand";
import { PartnerCentralChannelClient } from "../PartnerCentralChannelClient";
import type { PartnerCentralChannelPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListChannelContracts: (
  config: PartnerCentralChannelPaginationConfiguration,
  input: ListChannelContractsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListChannelContractsCommandOutput, NonNullable<ListChannelContractsCommandOutput["items"]>[number]> = createPaginator<
  PartnerCentralChannelPaginationConfiguration,
  ListChannelContractsCommandInput,
  ListChannelContractsCommandOutput,
  NonNullable<ListChannelContractsCommandOutput["items"]>[number]
>(PartnerCentralChannelClient, ListChannelContractsCommand, "nextToken", "nextToken", "maxResults", "items");
