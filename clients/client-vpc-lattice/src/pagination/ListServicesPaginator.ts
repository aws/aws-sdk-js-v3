// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListServicesCommand,
  ListServicesCommandInput,
  ListServicesCommandOutput,
} from "../commands/ListServicesCommand";
import { VPCLatticeClient } from "../VPCLatticeClient";
import type { VPCLatticePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServices: (
  config: VPCLatticePaginationConfiguration,
  input: ListServicesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServicesCommandOutput, NonNullable<ListServicesCommandOutput["items"]>[number]> = createPaginator<
  VPCLatticePaginationConfiguration,
  ListServicesCommandInput,
  ListServicesCommandOutput,
  NonNullable<ListServicesCommandOutput["items"]>[number]
>(VPCLatticeClient, ListServicesCommand, "nextToken", "nextToken", "maxResults", "items");
