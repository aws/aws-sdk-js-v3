// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchRelevantContentCommand,
  SearchRelevantContentCommandInput,
  SearchRelevantContentCommandOutput,
} from "../commands/SearchRelevantContentCommand";
import { QBusinessClient } from "../QBusinessClient";
import type { QBusinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchRelevantContent: (
  config: QBusinessPaginationConfiguration,
  input: SearchRelevantContentCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchRelevantContentCommandOutput, NonNullable<SearchRelevantContentCommandOutput["relevantContent"]>[number]> = createPaginator<
  QBusinessPaginationConfiguration,
  SearchRelevantContentCommandInput,
  SearchRelevantContentCommandOutput,
  NonNullable<SearchRelevantContentCommandOutput["relevantContent"]>[number]
>(QBusinessClient, SearchRelevantContentCommand, "nextToken", "nextToken", "maxResults", "relevantContent");
