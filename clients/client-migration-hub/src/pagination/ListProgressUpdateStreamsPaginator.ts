// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProgressUpdateStreamsCommand,
  ListProgressUpdateStreamsCommandInput,
  ListProgressUpdateStreamsCommandOutput,
} from "../commands/ListProgressUpdateStreamsCommand";
import { MigrationHubClient } from "../MigrationHubClient";
import type { MigrationHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProgressUpdateStreams: (
  config: MigrationHubPaginationConfiguration,
  input: ListProgressUpdateStreamsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProgressUpdateStreamsCommandOutput, NonNullable<ListProgressUpdateStreamsCommandOutput["ProgressUpdateStreamSummaryList"]>[number]> = createPaginator<
  MigrationHubPaginationConfiguration,
  ListProgressUpdateStreamsCommandInput,
  ListProgressUpdateStreamsCommandOutput,
  NonNullable<ListProgressUpdateStreamsCommandOutput["ProgressUpdateStreamSummaryList"]>[number]
>(MigrationHubClient, ListProgressUpdateStreamsCommand, "NextToken", "NextToken", "MaxResults", "ProgressUpdateStreamSummaryList");
