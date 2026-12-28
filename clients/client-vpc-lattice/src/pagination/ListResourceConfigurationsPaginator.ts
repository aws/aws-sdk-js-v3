// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourceConfigurationsCommand,
  ListResourceConfigurationsCommandInput,
  ListResourceConfigurationsCommandOutput,
} from "../commands/ListResourceConfigurationsCommand";
import { VPCLatticeClient } from "../VPCLatticeClient";
import type { VPCLatticePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceConfigurations: (
  config: VPCLatticePaginationConfiguration,
  input: ListResourceConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceConfigurationsCommandOutput, NonNullable<ListResourceConfigurationsCommandOutput["items"]>[number]> = createPaginator<
  VPCLatticePaginationConfiguration,
  ListResourceConfigurationsCommandInput,
  ListResourceConfigurationsCommandOutput,
  NonNullable<ListResourceConfigurationsCommandOutput["items"]>[number]
>(VPCLatticeClient, ListResourceConfigurationsCommand, "nextToken", "nextToken", "maxResults", "items");
