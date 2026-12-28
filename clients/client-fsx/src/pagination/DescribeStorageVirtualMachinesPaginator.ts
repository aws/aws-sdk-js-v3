// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeStorageVirtualMachinesCommand,
  DescribeStorageVirtualMachinesCommandInput,
  DescribeStorageVirtualMachinesCommandOutput,
} from "../commands/DescribeStorageVirtualMachinesCommand";
import { FSxClient } from "../FSxClient";
import type { FSxPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeStorageVirtualMachines: (
  config: FSxPaginationConfiguration,
  input: DescribeStorageVirtualMachinesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeStorageVirtualMachinesCommandOutput, NonNullable<DescribeStorageVirtualMachinesCommandOutput["StorageVirtualMachines"]>[number]> = createPaginator<
  FSxPaginationConfiguration,
  DescribeStorageVirtualMachinesCommandInput,
  DescribeStorageVirtualMachinesCommandOutput,
  NonNullable<DescribeStorageVirtualMachinesCommandOutput["StorageVirtualMachines"]>[number]
>(FSxClient, DescribeStorageVirtualMachinesCommand, "NextToken", "NextToken", "MaxResults", "StorageVirtualMachines");
