// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListApplicationVersionsCommand,
  ListApplicationVersionsCommandInput,
  ListApplicationVersionsCommandOutput,
} from "../commands/ListApplicationVersionsCommand";
import { KinesisAnalyticsV2Client } from "../KinesisAnalyticsV2Client";
import type { KinesisAnalyticsV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApplicationVersions: (
  config: KinesisAnalyticsV2PaginationConfiguration,
  input: ListApplicationVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListApplicationVersionsCommandOutput, NonNullable<ListApplicationVersionsCommandOutput["ApplicationVersionSummaries"]>[number]> = createPaginator<
  KinesisAnalyticsV2PaginationConfiguration,
  ListApplicationVersionsCommandInput,
  ListApplicationVersionsCommandOutput,
  NonNullable<ListApplicationVersionsCommandOutput["ApplicationVersionSummaries"]>[number]
>(KinesisAnalyticsV2Client, ListApplicationVersionsCommand, "NextToken", "NextToken", "Limit", "ApplicationVersionSummaries");
