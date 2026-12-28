// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWhatsAppMessageTemplatesCommand,
  ListWhatsAppMessageTemplatesCommandInput,
  ListWhatsAppMessageTemplatesCommandOutput,
} from "../commands/ListWhatsAppMessageTemplatesCommand";
import { SocialMessagingClient } from "../SocialMessagingClient";
import type { SocialMessagingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWhatsAppMessageTemplates: (
  config: SocialMessagingPaginationConfiguration,
  input: ListWhatsAppMessageTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWhatsAppMessageTemplatesCommandOutput, NonNullable<ListWhatsAppMessageTemplatesCommandOutput["templates"]>[number]> = createPaginator<
  SocialMessagingPaginationConfiguration,
  ListWhatsAppMessageTemplatesCommandInput,
  ListWhatsAppMessageTemplatesCommandOutput,
  NonNullable<ListWhatsAppMessageTemplatesCommandOutput["templates"]>[number]
>(SocialMessagingClient, ListWhatsAppMessageTemplatesCommand, "nextToken", "nextToken", "maxResults", "templates");
