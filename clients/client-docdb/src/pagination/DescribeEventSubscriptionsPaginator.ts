// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEventSubscriptionsCommand,
  DescribeEventSubscriptionsCommandInput,
  DescribeEventSubscriptionsCommandOutput,
} from "../commands/DescribeEventSubscriptionsCommand";
import { DocDBClient } from "../DocDBClient";
import type { DocDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEventSubscriptions: (
  config: DocDBPaginationConfiguration,
  input: DescribeEventSubscriptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEventSubscriptionsCommandOutput, NonNullable<DescribeEventSubscriptionsCommandOutput["EventSubscriptionsList"]>[number]> = createPaginator<
  DocDBPaginationConfiguration,
  DescribeEventSubscriptionsCommandInput,
  DescribeEventSubscriptionsCommandOutput,
  NonNullable<DescribeEventSubscriptionsCommandOutput["EventSubscriptionsList"]>[number]
>(DocDBClient, DescribeEventSubscriptionsCommand, "Marker", "Marker", "MaxRecords", "EventSubscriptionsList");
