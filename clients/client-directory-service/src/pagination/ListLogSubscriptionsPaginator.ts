// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLogSubscriptionsCommand,
  ListLogSubscriptionsCommandInput,
  ListLogSubscriptionsCommandOutput,
} from "../commands/ListLogSubscriptionsCommand";
import { DirectoryServiceClient } from "../DirectoryServiceClient";
import type { DirectoryServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLogSubscriptions: (
  config: DirectoryServicePaginationConfiguration,
  input: ListLogSubscriptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLogSubscriptionsCommandOutput, NonNullable<ListLogSubscriptionsCommandOutput["LogSubscriptions"]>[number]> = createPaginator<
  DirectoryServicePaginationConfiguration,
  ListLogSubscriptionsCommandInput,
  ListLogSubscriptionsCommandOutput,
  NonNullable<ListLogSubscriptionsCommandOutput["LogSubscriptions"]>[number]
>(DirectoryServiceClient, ListLogSubscriptionsCommand, "NextToken", "NextToken", "Limit", "LogSubscriptions");
