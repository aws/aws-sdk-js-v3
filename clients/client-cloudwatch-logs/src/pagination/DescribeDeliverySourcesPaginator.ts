// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchLogsClient } from "../CloudWatchLogsClient";
import {
  DescribeDeliverySourcesCommand,
  DescribeDeliverySourcesCommandInput,
  DescribeDeliverySourcesCommandOutput,
} from "../commands/DescribeDeliverySourcesCommand";
import type { CloudWatchLogsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDeliverySources: (
  config: CloudWatchLogsPaginationConfiguration,
  input: DescribeDeliverySourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDeliverySourcesCommandOutput, NonNullable<DescribeDeliverySourcesCommandOutput["deliverySources"]>[number]> = createPaginator<
  CloudWatchLogsPaginationConfiguration,
  DescribeDeliverySourcesCommandInput,
  DescribeDeliverySourcesCommandOutput,
  NonNullable<DescribeDeliverySourcesCommandOutput["deliverySources"]>[number]
>(CloudWatchLogsClient, DescribeDeliverySourcesCommand, "nextToken", "nextToken", "limit", "deliverySources");
