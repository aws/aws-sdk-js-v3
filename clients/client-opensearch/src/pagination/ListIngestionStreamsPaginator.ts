// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIngestionStreamsCommand,
  ListIngestionStreamsCommandInput,
  ListIngestionStreamsCommandOutput,
} from "../commands/ListIngestionStreamsCommand";
import { OpenSearchClient } from "../OpenSearchClient";
import type { OpenSearchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIngestionStreams: (
  config: OpenSearchPaginationConfiguration,
  input: ListIngestionStreamsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIngestionStreamsCommandOutput, NonNullable<ListIngestionStreamsCommandOutput["IngestionStreamSummaries"]>[number]> = createPaginator<
  OpenSearchPaginationConfiguration,
  ListIngestionStreamsCommandInput,
  ListIngestionStreamsCommandOutput,
  NonNullable<ListIngestionStreamsCommandOutput["IngestionStreamSummaries"]>[number]
>(OpenSearchClient, ListIngestionStreamsCommand, "NextToken", "NextToken", "MaxResults", "IngestionStreamSummaries");
