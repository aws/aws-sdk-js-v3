// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetPartitionIndexesCommand,
  GetPartitionIndexesCommandInput,
  GetPartitionIndexesCommandOutput,
} from "../commands/GetPartitionIndexesCommand";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetPartitionIndexes: (
  config: GluePaginationConfiguration,
  input: GetPartitionIndexesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetPartitionIndexesCommandOutput, NonNullable<GetPartitionIndexesCommandOutput["PartitionIndexDescriptorList"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  GetPartitionIndexesCommandInput,
  GetPartitionIndexesCommandOutput,
  NonNullable<GetPartitionIndexesCommandOutput["PartitionIndexDescriptorList"]>[number]
>(GlueClient, GetPartitionIndexesCommand, "NextToken", "NextToken", "", "PartitionIndexDescriptorList");
