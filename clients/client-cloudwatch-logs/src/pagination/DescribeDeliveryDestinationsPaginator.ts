// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchLogsClient } from "../CloudWatchLogsClient";
import {
  DescribeDeliveryDestinationsCommand,
  DescribeDeliveryDestinationsCommandInput,
  DescribeDeliveryDestinationsCommandOutput,
} from "../commands/DescribeDeliveryDestinationsCommand";
import type { CloudWatchLogsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDeliveryDestinations: (
  config: CloudWatchLogsPaginationConfiguration,
  input: DescribeDeliveryDestinationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDeliveryDestinationsCommandOutput, NonNullable<DescribeDeliveryDestinationsCommandOutput["deliveryDestinations"]>[number]> = createPaginator<
  CloudWatchLogsPaginationConfiguration,
  DescribeDeliveryDestinationsCommandInput,
  DescribeDeliveryDestinationsCommandOutput,
  NonNullable<DescribeDeliveryDestinationsCommandOutput["deliveryDestinations"]>[number]
>(CloudWatchLogsClient, DescribeDeliveryDestinationsCommand, "nextToken", "nextToken", "limit", "deliveryDestinations");
