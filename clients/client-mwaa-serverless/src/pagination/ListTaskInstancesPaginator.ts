// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTaskInstancesCommand,
  ListTaskInstancesCommandInput,
  ListTaskInstancesCommandOutput,
} from "../commands/ListTaskInstancesCommand";
import { MWAAServerlessClient } from "../MWAAServerlessClient";
import type { MWAAServerlessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTaskInstances: (
  config: MWAAServerlessPaginationConfiguration,
  input: ListTaskInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTaskInstancesCommandOutput, NonNullable<ListTaskInstancesCommandOutput["TaskInstances"]>[number]> = createPaginator<
  MWAAServerlessPaginationConfiguration,
  ListTaskInstancesCommandInput,
  ListTaskInstancesCommandOutput,
  NonNullable<ListTaskInstancesCommandOutput["TaskInstances"]>[number]
>(MWAAServerlessClient, ListTaskInstancesCommand, "NextToken", "NextToken", "MaxResults", "TaskInstances");
