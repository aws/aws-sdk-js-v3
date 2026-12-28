// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListApplicationsCommand,
  ListApplicationsCommandInput,
  ListApplicationsCommandOutput,
} from "../commands/ListApplicationsCommand";
import { KinesisAnalyticsV2Client } from "../KinesisAnalyticsV2Client";
import type { KinesisAnalyticsV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApplications: (
  config: KinesisAnalyticsV2PaginationConfiguration,
  input: ListApplicationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListApplicationsCommandOutput, NonNullable<ListApplicationsCommandOutput["ApplicationSummaries"]>[number]> = createPaginator<
  KinesisAnalyticsV2PaginationConfiguration,
  ListApplicationsCommandInput,
  ListApplicationsCommandOutput,
  NonNullable<ListApplicationsCommandOutput["ApplicationSummaries"]>[number]
>(KinesisAnalyticsV2Client, ListApplicationsCommand, "NextToken", "NextToken", "Limit", "ApplicationSummaries");
