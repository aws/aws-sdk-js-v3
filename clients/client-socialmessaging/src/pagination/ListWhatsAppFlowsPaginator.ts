// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWhatsAppFlowsCommand,
  ListWhatsAppFlowsCommandInput,
  ListWhatsAppFlowsCommandOutput,
} from "../commands/ListWhatsAppFlowsCommand";
import { SocialMessagingClient } from "../SocialMessagingClient";
import type { SocialMessagingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWhatsAppFlows: (
  config: SocialMessagingPaginationConfiguration,
  input: ListWhatsAppFlowsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWhatsAppFlowsCommandOutput, NonNullable<ListWhatsAppFlowsCommandOutput["flows"]>[number]> = createPaginator<
  SocialMessagingPaginationConfiguration,
  ListWhatsAppFlowsCommandInput,
  ListWhatsAppFlowsCommandOutput,
  NonNullable<ListWhatsAppFlowsCommandOutput["flows"]>[number]
>(SocialMessagingClient, ListWhatsAppFlowsCommand, "nextToken", "nextToken", "maxResults", "flows");
