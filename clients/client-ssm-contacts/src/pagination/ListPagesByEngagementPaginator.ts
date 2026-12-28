// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPagesByEngagementCommand,
  ListPagesByEngagementCommandInput,
  ListPagesByEngagementCommandOutput,
} from "../commands/ListPagesByEngagementCommand";
import { SSMContactsClient } from "../SSMContactsClient";
import type { SSMContactsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPagesByEngagement: (
  config: SSMContactsPaginationConfiguration,
  input: ListPagesByEngagementCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPagesByEngagementCommandOutput, NonNullable<ListPagesByEngagementCommandOutput["Pages"]>[number]> = createPaginator<
  SSMContactsPaginationConfiguration,
  ListPagesByEngagementCommandInput,
  ListPagesByEngagementCommandOutput,
  NonNullable<ListPagesByEngagementCommandOutput["Pages"]>[number]
>(SSMContactsClient, ListPagesByEngagementCommand, "NextToken", "NextToken", "MaxResults", "Pages");
