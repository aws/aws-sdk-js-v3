// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListExecutionsCommand,
  ListExecutionsCommandInput,
  ListExecutionsCommandOutput,
} from "../commands/ListExecutionsCommand";
import { SnowDeviceManagementClient } from "../SnowDeviceManagementClient";
import type { SnowDeviceManagementPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExecutions: (
  config: SnowDeviceManagementPaginationConfiguration,
  input: ListExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExecutionsCommandOutput, NonNullable<ListExecutionsCommandOutput["executions"]>[number]> = createPaginator<
  SnowDeviceManagementPaginationConfiguration,
  ListExecutionsCommandInput,
  ListExecutionsCommandOutput,
  NonNullable<ListExecutionsCommandOutput["executions"]>[number]
>(SnowDeviceManagementClient, ListExecutionsCommand, "nextToken", "nextToken", "maxResults", "executions");
