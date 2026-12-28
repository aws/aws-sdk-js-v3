// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { GetGroupsCommand, GetGroupsCommandInput, GetGroupsCommandOutput } from "../commands/GetGroupsCommand";
import { XRayClient } from "../XRayClient";
import type { XRayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetGroups: (
  config: XRayPaginationConfiguration,
  input: GetGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetGroupsCommandOutput, NonNullable<GetGroupsCommandOutput["Groups"]>[number]> = createPaginator<
  XRayPaginationConfiguration,
  GetGroupsCommandInput,
  GetGroupsCommandOutput,
  NonNullable<GetGroupsCommandOutput["Groups"]>[number]
>(XRayClient, GetGroupsCommand, "NextToken", "NextToken", "", "Groups");
