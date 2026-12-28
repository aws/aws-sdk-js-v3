// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeMacModificationTasksCommand,
  DescribeMacModificationTasksCommandInput,
  DescribeMacModificationTasksCommandOutput,
} from "../commands/DescribeMacModificationTasksCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeMacModificationTasks: (
  config: EC2PaginationConfiguration,
  input: DescribeMacModificationTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeMacModificationTasksCommandOutput, NonNullable<DescribeMacModificationTasksCommandOutput["MacModificationTasks"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeMacModificationTasksCommandInput,
  DescribeMacModificationTasksCommandOutput,
  NonNullable<DescribeMacModificationTasksCommandOutput["MacModificationTasks"]>[number]
>(EC2Client, DescribeMacModificationTasksCommand, "NextToken", "NextToken", "MaxResults", "MacModificationTasks");
