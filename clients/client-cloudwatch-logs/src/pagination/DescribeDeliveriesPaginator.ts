// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchLogsClient } from "../CloudWatchLogsClient";
import {
  DescribeDeliveriesCommand,
  DescribeDeliveriesCommandInput,
  DescribeDeliveriesCommandOutput,
} from "../commands/DescribeDeliveriesCommand";
import type { CloudWatchLogsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDeliveries: (
  config: CloudWatchLogsPaginationConfiguration,
  input: DescribeDeliveriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDeliveriesCommandOutput, NonNullable<DescribeDeliveriesCommandOutput["deliveries"]>[number]> = createPaginator<
  CloudWatchLogsPaginationConfiguration,
  DescribeDeliveriesCommandInput,
  DescribeDeliveriesCommandOutput,
  NonNullable<DescribeDeliveriesCommandOutput["deliveries"]>[number]
>(CloudWatchLogsClient, DescribeDeliveriesCommand, "nextToken", "nextToken", "limit", "deliveries");
