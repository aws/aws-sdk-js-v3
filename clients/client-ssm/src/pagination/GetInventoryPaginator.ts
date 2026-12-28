// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetInventoryCommand,
  GetInventoryCommandInput,
  GetInventoryCommandOutput,
} from "../commands/GetInventoryCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetInventory: (
  config: SSMPaginationConfiguration,
  input: GetInventoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetInventoryCommandOutput, NonNullable<GetInventoryCommandOutput["Entities"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  GetInventoryCommandInput,
  GetInventoryCommandOutput,
  NonNullable<GetInventoryCommandOutput["Entities"]>[number]
>(SSMClient, GetInventoryCommand, "NextToken", "NextToken", "MaxResults", "Entities");
