// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDefaultVocabulariesCommand,
  ListDefaultVocabulariesCommandInput,
  ListDefaultVocabulariesCommandOutput,
} from "../commands/ListDefaultVocabulariesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDefaultVocabularies: (
  config: ConnectPaginationConfiguration,
  input: ListDefaultVocabulariesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDefaultVocabulariesCommandOutput, NonNullable<ListDefaultVocabulariesCommandOutput["DefaultVocabularyList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListDefaultVocabulariesCommandInput,
  ListDefaultVocabulariesCommandOutput,
  NonNullable<ListDefaultVocabulariesCommandOutput["DefaultVocabularyList"]>[number]
>(ConnectClient, ListDefaultVocabulariesCommand, "NextToken", "NextToken", "MaxResults", "DefaultVocabularyList");
