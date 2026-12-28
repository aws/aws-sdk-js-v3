// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchVocabulariesCommand,
  SearchVocabulariesCommandInput,
  SearchVocabulariesCommandOutput,
} from "../commands/SearchVocabulariesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchVocabularies: (
  config: ConnectPaginationConfiguration,
  input: SearchVocabulariesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchVocabulariesCommandOutput, NonNullable<SearchVocabulariesCommandOutput["VocabularySummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchVocabulariesCommandInput,
  SearchVocabulariesCommandOutput,
  NonNullable<SearchVocabulariesCommandOutput["VocabularySummaryList"]>[number]
>(ConnectClient, SearchVocabulariesCommand, "NextToken", "NextToken", "MaxResults", "VocabularySummaryList");
