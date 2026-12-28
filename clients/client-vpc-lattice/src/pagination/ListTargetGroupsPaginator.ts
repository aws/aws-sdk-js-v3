// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTargetGroupsCommand,
  ListTargetGroupsCommandInput,
  ListTargetGroupsCommandOutput,
} from "../commands/ListTargetGroupsCommand";
import { VPCLatticeClient } from "../VPCLatticeClient";
import type { VPCLatticePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTargetGroups: (
  config: VPCLatticePaginationConfiguration,
  input: ListTargetGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTargetGroupsCommandOutput, NonNullable<ListTargetGroupsCommandOutput["items"]>[number]> = createPaginator<
  VPCLatticePaginationConfiguration,
  ListTargetGroupsCommandInput,
  ListTargetGroupsCommandOutput,
  NonNullable<ListTargetGroupsCommandOutput["items"]>[number]
>(VPCLatticeClient, ListTargetGroupsCommand, "nextToken", "nextToken", "maxResults", "items");
