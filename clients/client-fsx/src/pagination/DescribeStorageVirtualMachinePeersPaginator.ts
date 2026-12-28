// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeStorageVirtualMachinePeersCommand,
  DescribeStorageVirtualMachinePeersCommandInput,
  DescribeStorageVirtualMachinePeersCommandOutput,
} from "../commands/DescribeStorageVirtualMachinePeersCommand";
import { FSxClient } from "../FSxClient";
import type { FSxPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeStorageVirtualMachinePeers: (
  config: FSxPaginationConfiguration,
  input: DescribeStorageVirtualMachinePeersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeStorageVirtualMachinePeersCommandOutput, NonNullable<DescribeStorageVirtualMachinePeersCommandOutput["StorageVirtualMachinePeers"]>[number]> = createPaginator<
  FSxPaginationConfiguration,
  DescribeStorageVirtualMachinePeersCommandInput,
  DescribeStorageVirtualMachinePeersCommandOutput,
  NonNullable<DescribeStorageVirtualMachinePeersCommandOutput["StorageVirtualMachinePeers"]>[number]
>(FSxClient, DescribeStorageVirtualMachinePeersCommand, "NextToken", "NextToken", "MaxResults", "StorageVirtualMachinePeers");
