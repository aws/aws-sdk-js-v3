// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMessageTemplateVersionsCommand,
  ListMessageTemplateVersionsCommandInput,
  ListMessageTemplateVersionsCommandOutput,
} from "../commands/ListMessageTemplateVersionsCommand";
import { QConnectClient } from "../QConnectClient";
import type { QConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMessageTemplateVersions: (
  config: QConnectPaginationConfiguration,
  input: ListMessageTemplateVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMessageTemplateVersionsCommandOutput, NonNullable<ListMessageTemplateVersionsCommandOutput["messageTemplateVersionSummaries"]>[number]> = createPaginator<
  QConnectPaginationConfiguration,
  ListMessageTemplateVersionsCommandInput,
  ListMessageTemplateVersionsCommandOutput,
  NonNullable<ListMessageTemplateVersionsCommandOutput["messageTemplateVersionSummaries"]>[number]
>(QConnectClient, ListMessageTemplateVersionsCommand, "nextToken", "nextToken", "maxResults", "messageTemplateVersionSummaries");
