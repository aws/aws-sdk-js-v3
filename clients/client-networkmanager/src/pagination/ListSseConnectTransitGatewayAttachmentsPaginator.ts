// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSseConnectTransitGatewayAttachmentsCommand,
  ListSseConnectTransitGatewayAttachmentsCommandInput,
  ListSseConnectTransitGatewayAttachmentsCommandOutput,
} from "../commands/ListSseConnectTransitGatewayAttachmentsCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSseConnectTransitGatewayAttachments: (
  config: NetworkManagerPaginationConfiguration,
  input: ListSseConnectTransitGatewayAttachmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSseConnectTransitGatewayAttachmentsCommandOutput, NonNullable<ListSseConnectTransitGatewayAttachmentsCommandOutput["SseConnectTransitGatewayAttachments"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  ListSseConnectTransitGatewayAttachmentsCommandInput,
  ListSseConnectTransitGatewayAttachmentsCommandOutput,
  NonNullable<ListSseConnectTransitGatewayAttachmentsCommandOutput["SseConnectTransitGatewayAttachments"]>[number]
>(NetworkManagerClient, ListSseConnectTransitGatewayAttachmentsCommand, "NextToken", "NextToken", "MaxResults", "SseConnectTransitGatewayAttachments");
