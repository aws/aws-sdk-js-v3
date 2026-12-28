// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListChannelHandshakesCommand,
  ListChannelHandshakesCommandInput,
  ListChannelHandshakesCommandOutput,
} from "../commands/ListChannelHandshakesCommand";
import { PartnerCentralChannelClient } from "../PartnerCentralChannelClient";
import type { PartnerCentralChannelPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListChannelHandshakes: (
  config: PartnerCentralChannelPaginationConfiguration,
  input: ListChannelHandshakesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListChannelHandshakesCommandOutput, NonNullable<ListChannelHandshakesCommandOutput["items"]>[number]> = createPaginator<
  PartnerCentralChannelPaginationConfiguration,
  ListChannelHandshakesCommandInput,
  ListChannelHandshakesCommandOutput,
  NonNullable<ListChannelHandshakesCommandOutput["items"]>[number]
>(PartnerCentralChannelClient, ListChannelHandshakesCommand, "nextToken", "nextToken", "maxResults", "items");
