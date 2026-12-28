// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListApplicationOperationsCommand,
  ListApplicationOperationsCommandInput,
  ListApplicationOperationsCommandOutput,
} from "../commands/ListApplicationOperationsCommand";
import { KinesisAnalyticsV2Client } from "../KinesisAnalyticsV2Client";
import type { KinesisAnalyticsV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApplicationOperations: (
  config: KinesisAnalyticsV2PaginationConfiguration,
  input: ListApplicationOperationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListApplicationOperationsCommandOutput, NonNullable<ListApplicationOperationsCommandOutput["ApplicationOperationInfoList"]>[number]> = createPaginator<
  KinesisAnalyticsV2PaginationConfiguration,
  ListApplicationOperationsCommandInput,
  ListApplicationOperationsCommandOutput,
  NonNullable<ListApplicationOperationsCommandOutput["ApplicationOperationInfoList"]>[number]
>(KinesisAnalyticsV2Client, ListApplicationOperationsCommand, "NextToken", "NextToken", "Limit", "ApplicationOperationInfoList");
