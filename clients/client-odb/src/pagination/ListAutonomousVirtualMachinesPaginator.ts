// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAutonomousVirtualMachinesCommand,
  ListAutonomousVirtualMachinesCommandInput,
  ListAutonomousVirtualMachinesCommandOutput,
} from "../commands/ListAutonomousVirtualMachinesCommand";
import { OdbClient } from "../OdbClient";
import type { OdbPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAutonomousVirtualMachines: (
  config: OdbPaginationConfiguration,
  input: ListAutonomousVirtualMachinesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAutonomousVirtualMachinesCommandOutput, NonNullable<ListAutonomousVirtualMachinesCommandOutput["autonomousVirtualMachines"]>[number]> = createPaginator<
  OdbPaginationConfiguration,
  ListAutonomousVirtualMachinesCommandInput,
  ListAutonomousVirtualMachinesCommandOutput,
  NonNullable<ListAutonomousVirtualMachinesCommandOutput["autonomousVirtualMachines"]>[number]
>(OdbClient, ListAutonomousVirtualMachinesCommand, "nextToken", "nextToken", "maxResults", "autonomousVirtualMachines");
