// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWhatsAppTemplateLibraryCommand,
  ListWhatsAppTemplateLibraryCommandInput,
  ListWhatsAppTemplateLibraryCommandOutput,
} from "../commands/ListWhatsAppTemplateLibraryCommand";
import { SocialMessagingClient } from "../SocialMessagingClient";
import type { SocialMessagingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWhatsAppTemplateLibrary: (
  config: SocialMessagingPaginationConfiguration,
  input: ListWhatsAppTemplateLibraryCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWhatsAppTemplateLibraryCommandOutput, NonNullable<ListWhatsAppTemplateLibraryCommandOutput["metaLibraryTemplates"]>[number]> = createPaginator<
  SocialMessagingPaginationConfiguration,
  ListWhatsAppTemplateLibraryCommandInput,
  ListWhatsAppTemplateLibraryCommandOutput,
  NonNullable<ListWhatsAppTemplateLibraryCommandOutput["metaLibraryTemplates"]>[number]
>(SocialMessagingClient, ListWhatsAppTemplateLibraryCommand, "nextToken", "nextToken", "maxResults", "metaLibraryTemplates");
