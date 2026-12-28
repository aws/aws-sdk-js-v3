// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListTargetsCommand, ListTargetsCommandInput, ListTargetsCommandOutput } from "../commands/ListTargetsCommand";
import { VPCLatticeClient } from "../VPCLatticeClient";
import type { VPCLatticePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTargets: (
  config: VPCLatticePaginationConfiguration,
  input: ListTargetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTargetsCommandOutput, NonNullable<ListTargetsCommandOutput["items"]>[number]> = createPaginator<
  VPCLatticePaginationConfiguration,
  ListTargetsCommandInput,
  ListTargetsCommandOutput,
  NonNullable<ListTargetsCommandOutput["items"]>[number]
>(VPCLatticeClient, ListTargetsCommand, "nextToken", "nextToken", "maxResults", "items");
