// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTopicPartitionsCommand,
  DescribeTopicPartitionsCommandInput,
  DescribeTopicPartitionsCommandOutput,
} from "../commands/DescribeTopicPartitionsCommand";
import { KafkaClient } from "../KafkaClient";
import type { KafkaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTopicPartitions: (
  config: KafkaPaginationConfiguration,
  input: DescribeTopicPartitionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTopicPartitionsCommandOutput, NonNullable<DescribeTopicPartitionsCommandOutput["Partitions"]>[number]> = createPaginator<
  KafkaPaginationConfiguration,
  DescribeTopicPartitionsCommandInput,
  DescribeTopicPartitionsCommandOutput,
  NonNullable<DescribeTopicPartitionsCommandOutput["Partitions"]>[number]
>(KafkaClient, DescribeTopicPartitionsCommand, "NextToken", "NextToken", "MaxResults", "Partitions");
