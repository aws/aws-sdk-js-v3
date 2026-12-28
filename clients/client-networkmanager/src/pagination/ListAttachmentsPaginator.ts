// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAttachmentsCommand,
  ListAttachmentsCommandInput,
  ListAttachmentsCommandOutput,
} from "../commands/ListAttachmentsCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAttachments: (
  config: NetworkManagerPaginationConfiguration,
  input: ListAttachmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAttachmentsCommandOutput, NonNullable<ListAttachmentsCommandOutput["Attachments"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  ListAttachmentsCommandInput,
  ListAttachmentsCommandOutput,
  NonNullable<ListAttachmentsCommandOutput["Attachments"]>[number]
>(NetworkManagerClient, ListAttachmentsCommand, "NextToken", "NextToken", "MaxResults", "Attachments");
