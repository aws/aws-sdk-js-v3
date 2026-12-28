// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEventSubscriptionsCommand,
  DescribeEventSubscriptionsCommandInput,
  DescribeEventSubscriptionsCommandOutput,
} from "../commands/DescribeEventSubscriptionsCommand";
import { NeptuneClient } from "../NeptuneClient";
import type { NeptunePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEventSubscriptions: (
  config: NeptunePaginationConfiguration,
  input: DescribeEventSubscriptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEventSubscriptionsCommandOutput, NonNullable<DescribeEventSubscriptionsCommandOutput["EventSubscriptionsList"]>[number]> = createPaginator<
  NeptunePaginationConfiguration,
  DescribeEventSubscriptionsCommandInput,
  DescribeEventSubscriptionsCommandOutput,
  NonNullable<DescribeEventSubscriptionsCommandOutput["EventSubscriptionsList"]>[number]
>(NeptuneClient, DescribeEventSubscriptionsCommand, "Marker", "Marker", "MaxRecords", "EventSubscriptionsList");
