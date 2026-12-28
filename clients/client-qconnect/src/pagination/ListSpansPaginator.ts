// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListSpansCommand, ListSpansCommandInput, ListSpansCommandOutput } from "../commands/ListSpansCommand";
import { QConnectClient } from "../QConnectClient";
import type { QConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSpans: (
  config: QConnectPaginationConfiguration,
  input: ListSpansCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSpansCommandOutput, NonNullable<ListSpansCommandOutput["spans"]>[number]> = createPaginator<
  QConnectPaginationConfiguration,
  ListSpansCommandInput,
  ListSpansCommandOutput,
  NonNullable<ListSpansCommandOutput["spans"]>[number]
>(QConnectClient, ListSpansCommand, "nextToken", "nextToken", "maxResults", "spans");
