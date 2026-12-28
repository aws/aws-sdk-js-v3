// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAcceleratorsCommand,
  ListAcceleratorsCommandInput,
  ListAcceleratorsCommandOutput,
} from "../commands/ListAcceleratorsCommand";
import { GlobalAcceleratorClient } from "../GlobalAcceleratorClient";
import type { GlobalAcceleratorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccelerators: (
  config: GlobalAcceleratorPaginationConfiguration,
  input: ListAcceleratorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAcceleratorsCommandOutput, NonNullable<ListAcceleratorsCommandOutput["Accelerators"]>[number]> = createPaginator<
  GlobalAcceleratorPaginationConfiguration,
  ListAcceleratorsCommandInput,
  ListAcceleratorsCommandOutput,
  NonNullable<ListAcceleratorsCommandOutput["Accelerators"]>[number]
>(GlobalAcceleratorClient, ListAcceleratorsCommand, "NextToken", "NextToken", "MaxResults", "Accelerators");
