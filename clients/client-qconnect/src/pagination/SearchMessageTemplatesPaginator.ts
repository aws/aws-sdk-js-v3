// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchMessageTemplatesCommand,
  SearchMessageTemplatesCommandInput,
  SearchMessageTemplatesCommandOutput,
} from "../commands/SearchMessageTemplatesCommand";
import { QConnectClient } from "../QConnectClient";
import type { QConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchMessageTemplates: (
  config: QConnectPaginationConfiguration,
  input: SearchMessageTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchMessageTemplatesCommandOutput, NonNullable<SearchMessageTemplatesCommandOutput["results"]>[number]> = createPaginator<
  QConnectPaginationConfiguration,
  SearchMessageTemplatesCommandInput,
  SearchMessageTemplatesCommandOutput,
  NonNullable<SearchMessageTemplatesCommandOutput["results"]>[number]
>(QConnectClient, SearchMessageTemplatesCommand, "nextToken", "nextToken", "maxResults", "results");
