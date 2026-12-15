// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListIngestionStreamsCommandOutput> = createPaginator<
  OpenSearchPaginationConfiguration,
  ListIngestionStreamsCommandInput,
  ListIngestionStreamsCommandOutput
>(OpenSearchClient, ListIngestionStreamsCommand, "NextToken", "NextToken", "MaxResults");
