// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListBlockingInstancesForCapacityTaskCommand,
  ListBlockingInstancesForCapacityTaskCommandInput,
  ListBlockingInstancesForCapacityTaskCommandOutput,
} from "../commands/ListBlockingInstancesForCapacityTaskCommand";
import { OutpostsClient } from "../OutpostsClient";
import type { OutpostsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBlockingInstancesForCapacityTask: (
  config: OutpostsPaginationConfiguration,
  input: ListBlockingInstancesForCapacityTaskCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBlockingInstancesForCapacityTaskCommandOutput, NonNullable<ListBlockingInstancesForCapacityTaskCommandOutput["BlockingInstances"]>[number]> = createPaginator<
  OutpostsPaginationConfiguration,
  ListBlockingInstancesForCapacityTaskCommandInput,
  ListBlockingInstancesForCapacityTaskCommandOutput,
  NonNullable<ListBlockingInstancesForCapacityTaskCommandOutput["BlockingInstances"]>[number]
>(OutpostsClient, ListBlockingInstancesForCapacityTaskCommand, "NextToken", "NextToken", "MaxResults", "BlockingInstances");
