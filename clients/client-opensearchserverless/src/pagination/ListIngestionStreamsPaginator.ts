// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIngestionStreamsCommand,
  ListIngestionStreamsCommandInput,
  ListIngestionStreamsCommandOutput,
} from "../commands/ListIngestionStreamsCommand";
import { OpenSearchServerlessClient } from "../OpenSearchServerlessClient";
import type { OpenSearchServerlessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIngestionStreams: (
  config: OpenSearchServerlessPaginationConfiguration,
  input: ListIngestionStreamsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIngestionStreamsCommandOutput, NonNullable<ListIngestionStreamsCommandOutput["ingestionStreamSummaries"]>[number]> = createPaginator<
  OpenSearchServerlessPaginationConfiguration,
  ListIngestionStreamsCommandInput,
  ListIngestionStreamsCommandOutput,
  NonNullable<ListIngestionStreamsCommandOutput["ingestionStreamSummaries"]>[number]
>(OpenSearchServerlessClient, ListIngestionStreamsCommand, "nextToken", "nextToken", "", "ingestionStreamSummaries");
