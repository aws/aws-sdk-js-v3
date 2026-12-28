// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEventSubscriptionsCommand,
  DescribeEventSubscriptionsCommandInput,
  DescribeEventSubscriptionsCommandOutput,
} from "../commands/DescribeEventSubscriptionsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEventSubscriptions: (
  config: RDSPaginationConfiguration,
  input: DescribeEventSubscriptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEventSubscriptionsCommandOutput, NonNullable<DescribeEventSubscriptionsCommandOutput["EventSubscriptionsList"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeEventSubscriptionsCommandInput,
  DescribeEventSubscriptionsCommandOutput,
  NonNullable<DescribeEventSubscriptionsCommandOutput["EventSubscriptionsList"]>[number]
>(RDSClient, DescribeEventSubscriptionsCommand, "Marker", "Marker", "MaxRecords", "EventSubscriptionsList");
