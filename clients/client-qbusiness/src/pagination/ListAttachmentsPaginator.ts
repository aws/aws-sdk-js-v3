// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAttachmentsCommand,
  ListAttachmentsCommandInput,
  ListAttachmentsCommandOutput,
} from "../commands/ListAttachmentsCommand";
import { QBusinessClient } from "../QBusinessClient";
import type { QBusinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAttachments: (
  config: QBusinessPaginationConfiguration,
  input: ListAttachmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAttachmentsCommandOutput, NonNullable<ListAttachmentsCommandOutput["attachments"]>[number]> = createPaginator<
  QBusinessPaginationConfiguration,
  ListAttachmentsCommandInput,
  ListAttachmentsCommandOutput,
  NonNullable<ListAttachmentsCommandOutput["attachments"]>[number]
>(QBusinessClient, ListAttachmentsCommand, "nextToken", "nextToken", "maxResults", "attachments");
