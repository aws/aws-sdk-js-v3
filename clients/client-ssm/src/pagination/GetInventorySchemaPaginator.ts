// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetInventorySchemaCommand,
  GetInventorySchemaCommandInput,
  GetInventorySchemaCommandOutput,
} from "../commands/GetInventorySchemaCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetInventorySchema: (
  config: SSMPaginationConfiguration,
  input: GetInventorySchemaCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetInventorySchemaCommandOutput, NonNullable<GetInventorySchemaCommandOutput["Schemas"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  GetInventorySchemaCommandInput,
  GetInventorySchemaCommandOutput,
  NonNullable<GetInventorySchemaCommandOutput["Schemas"]>[number]
>(SSMClient, GetInventorySchemaCommand, "NextToken", "NextToken", "MaxResults", "Schemas");
