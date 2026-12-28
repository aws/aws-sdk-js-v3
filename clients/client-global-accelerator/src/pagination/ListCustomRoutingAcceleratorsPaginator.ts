// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCustomRoutingAcceleratorsCommand,
  ListCustomRoutingAcceleratorsCommandInput,
  ListCustomRoutingAcceleratorsCommandOutput,
} from "../commands/ListCustomRoutingAcceleratorsCommand";
import { GlobalAcceleratorClient } from "../GlobalAcceleratorClient";
import type { GlobalAcceleratorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCustomRoutingAccelerators: (
  config: GlobalAcceleratorPaginationConfiguration,
  input: ListCustomRoutingAcceleratorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCustomRoutingAcceleratorsCommandOutput, NonNullable<ListCustomRoutingAcceleratorsCommandOutput["Accelerators"]>[number]> = createPaginator<
  GlobalAcceleratorPaginationConfiguration,
  ListCustomRoutingAcceleratorsCommandInput,
  ListCustomRoutingAcceleratorsCommandOutput,
  NonNullable<ListCustomRoutingAcceleratorsCommandOutput["Accelerators"]>[number]
>(GlobalAcceleratorClient, ListCustomRoutingAcceleratorsCommand, "NextToken", "NextToken", "MaxResults", "Accelerators");
