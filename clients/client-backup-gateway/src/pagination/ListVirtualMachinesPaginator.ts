// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupGatewayClient } from "../BackupGatewayClient";
import {
  ListVirtualMachinesCommand,
  ListVirtualMachinesCommandInput,
  ListVirtualMachinesCommandOutput,
} from "../commands/ListVirtualMachinesCommand";
import type { BackupGatewayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListVirtualMachines: (
  config: BackupGatewayPaginationConfiguration,
  input: ListVirtualMachinesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListVirtualMachinesCommandOutput, NonNullable<ListVirtualMachinesCommandOutput["VirtualMachines"]>[number]> = createPaginator<
  BackupGatewayPaginationConfiguration,
  ListVirtualMachinesCommandInput,
  ListVirtualMachinesCommandOutput,
  NonNullable<ListVirtualMachinesCommandOutput["VirtualMachines"]>[number]
>(BackupGatewayClient, ListVirtualMachinesCommand, "NextToken", "NextToken", "MaxResults", "VirtualMachines");
