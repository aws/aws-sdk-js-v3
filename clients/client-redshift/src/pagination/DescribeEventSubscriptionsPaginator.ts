// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEventSubscriptionsCommand,
  DescribeEventSubscriptionsCommandInput,
  DescribeEventSubscriptionsCommandOutput,
} from "../commands/DescribeEventSubscriptionsCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEventSubscriptions: (
  config: RedshiftPaginationConfiguration,
  input: DescribeEventSubscriptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEventSubscriptionsCommandOutput, NonNullable<DescribeEventSubscriptionsCommandOutput["EventSubscriptionsList"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeEventSubscriptionsCommandInput,
  DescribeEventSubscriptionsCommandOutput,
  NonNullable<DescribeEventSubscriptionsCommandOutput["EventSubscriptionsList"]>[number]
>(RedshiftClient, DescribeEventSubscriptionsCommand, "Marker", "Marker", "MaxRecords", "EventSubscriptionsList");
