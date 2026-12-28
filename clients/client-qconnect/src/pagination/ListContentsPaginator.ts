// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListContentsCommand,
  ListContentsCommandInput,
  ListContentsCommandOutput,
} from "../commands/ListContentsCommand";
import { QConnectClient } from "../QConnectClient";
import type { QConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContents: (
  config: QConnectPaginationConfiguration,
  input: ListContentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContentsCommandOutput, NonNullable<ListContentsCommandOutput["contentSummaries"]>[number]> = createPaginator<
  QConnectPaginationConfiguration,
  ListContentsCommandInput,
  ListContentsCommandOutput,
  NonNullable<ListContentsCommandOutput["contentSummaries"]>[number]
>(QConnectClient, ListContentsCommand, "nextToken", "nextToken", "maxResults", "contentSummaries");
