// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListComputeNodeGroupsCommand,
  ListComputeNodeGroupsCommandInput,
  ListComputeNodeGroupsCommandOutput,
} from "../commands/ListComputeNodeGroupsCommand";
import { PCSClient } from "../PCSClient";
import type { PCSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListComputeNodeGroups: (
  config: PCSPaginationConfiguration,
  input: ListComputeNodeGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListComputeNodeGroupsCommandOutput, NonNullable<ListComputeNodeGroupsCommandOutput["computeNodeGroups"]>[number]> = createPaginator<
  PCSPaginationConfiguration,
  ListComputeNodeGroupsCommandInput,
  ListComputeNodeGroupsCommandOutput,
  NonNullable<ListComputeNodeGroupsCommandOutput["computeNodeGroups"]>[number]
>(PCSClient, ListComputeNodeGroupsCommand, "nextToken", "nextToken", "maxResults", "computeNodeGroups");
