// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMessageTemplatesCommand,
  ListMessageTemplatesCommandInput,
  ListMessageTemplatesCommandOutput,
} from "../commands/ListMessageTemplatesCommand";
import { QConnectClient } from "../QConnectClient";
import type { QConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMessageTemplates: (
  config: QConnectPaginationConfiguration,
  input: ListMessageTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMessageTemplatesCommandOutput, NonNullable<ListMessageTemplatesCommandOutput["messageTemplateSummaries"]>[number]> = createPaginator<
  QConnectPaginationConfiguration,
  ListMessageTemplatesCommandInput,
  ListMessageTemplatesCommandOutput,
  NonNullable<ListMessageTemplatesCommandOutput["messageTemplateSummaries"]>[number]
>(QConnectClient, ListMessageTemplatesCommand, "nextToken", "nextToken", "maxResults", "messageTemplateSummaries");
