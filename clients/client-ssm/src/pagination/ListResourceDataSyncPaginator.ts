// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourceDataSyncCommand,
  ListResourceDataSyncCommandInput,
  ListResourceDataSyncCommandOutput,
} from "../commands/ListResourceDataSyncCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceDataSync: (
  config: SSMPaginationConfiguration,
  input: ListResourceDataSyncCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceDataSyncCommandOutput, NonNullable<ListResourceDataSyncCommandOutput["ResourceDataSyncItems"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  ListResourceDataSyncCommandInput,
  ListResourceDataSyncCommandOutput,
  NonNullable<ListResourceDataSyncCommandOutput["ResourceDataSyncItems"]>[number]
>(SSMClient, ListResourceDataSyncCommand, "NextToken", "NextToken", "MaxResults", "ResourceDataSyncItems");
