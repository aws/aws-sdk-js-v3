// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchLogsClient } from "../CloudWatchLogsClient";
import {
  ListSourcesForS3TableIntegrationCommand,
  ListSourcesForS3TableIntegrationCommandInput,
  ListSourcesForS3TableIntegrationCommandOutput,
} from "../commands/ListSourcesForS3TableIntegrationCommand";
import type { CloudWatchLogsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSourcesForS3TableIntegration: (
  config: CloudWatchLogsPaginationConfiguration,
  input: ListSourcesForS3TableIntegrationCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSourcesForS3TableIntegrationCommandOutput, NonNullable<ListSourcesForS3TableIntegrationCommandOutput["sources"]>[number]> = createPaginator<
  CloudWatchLogsPaginationConfiguration,
  ListSourcesForS3TableIntegrationCommandInput,
  ListSourcesForS3TableIntegrationCommandOutput,
  NonNullable<ListSourcesForS3TableIntegrationCommandOutput["sources"]>[number]
>(CloudWatchLogsClient, ListSourcesForS3TableIntegrationCommand, "nextToken", "nextToken", "maxResults", "sources");
