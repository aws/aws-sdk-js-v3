// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWhatsAppFlowAssetsCommand,
  ListWhatsAppFlowAssetsCommandInput,
  ListWhatsAppFlowAssetsCommandOutput,
} from "../commands/ListWhatsAppFlowAssetsCommand";
import { SocialMessagingClient } from "../SocialMessagingClient";
import type { SocialMessagingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWhatsAppFlowAssets: (
  config: SocialMessagingPaginationConfiguration,
  input: ListWhatsAppFlowAssetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWhatsAppFlowAssetsCommandOutput, NonNullable<ListWhatsAppFlowAssetsCommandOutput["flowAssets"]>[number]> = createPaginator<
  SocialMessagingPaginationConfiguration,
  ListWhatsAppFlowAssetsCommandInput,
  ListWhatsAppFlowAssetsCommandOutput,
  NonNullable<ListWhatsAppFlowAssetsCommandOutput["flowAssets"]>[number]
>(SocialMessagingClient, ListWhatsAppFlowAssetsCommand, "nextToken", "nextToken", "maxResults", "flowAssets");
