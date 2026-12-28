// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeNotificationSubscriptionsCommand,
  DescribeNotificationSubscriptionsCommandInput,
  DescribeNotificationSubscriptionsCommandOutput,
} from "../commands/DescribeNotificationSubscriptionsCommand";
import { WorkDocsClient } from "../WorkDocsClient";
import type { WorkDocsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeNotificationSubscriptions: (
  config: WorkDocsPaginationConfiguration,
  input: DescribeNotificationSubscriptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeNotificationSubscriptionsCommandOutput, NonNullable<DescribeNotificationSubscriptionsCommandOutput["Subscriptions"]>[number]> = createPaginator<
  WorkDocsPaginationConfiguration,
  DescribeNotificationSubscriptionsCommandInput,
  DescribeNotificationSubscriptionsCommandOutput,
  NonNullable<DescribeNotificationSubscriptionsCommandOutput["Subscriptions"]>[number]
>(WorkDocsClient, DescribeNotificationSubscriptionsCommand, "Marker", "Marker", "Limit", "Subscriptions");
