// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInstancesCommand,
  ListInstancesCommandInput,
  ListInstancesCommandOutput,
} from "../commands/ListInstancesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInstances: (
  config: ConnectPaginationConfiguration,
  input: ListInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInstancesCommandOutput, NonNullable<ListInstancesCommandOutput["InstanceSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListInstancesCommandInput,
  ListInstancesCommandOutput,
  NonNullable<ListInstancesCommandOutput["InstanceSummaryList"]>[number]
>(ConnectClient, ListInstancesCommand, "NextToken", "NextToken", "MaxResults", "InstanceSummaryList");
