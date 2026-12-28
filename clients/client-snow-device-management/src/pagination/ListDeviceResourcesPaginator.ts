// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDeviceResourcesCommand,
  ListDeviceResourcesCommandInput,
  ListDeviceResourcesCommandOutput,
} from "../commands/ListDeviceResourcesCommand";
import { SnowDeviceManagementClient } from "../SnowDeviceManagementClient";
import type { SnowDeviceManagementPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDeviceResources: (
  config: SnowDeviceManagementPaginationConfiguration,
  input: ListDeviceResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDeviceResourcesCommandOutput, NonNullable<ListDeviceResourcesCommandOutput["resources"]>[number]> = createPaginator<
  SnowDeviceManagementPaginationConfiguration,
  ListDeviceResourcesCommandInput,
  ListDeviceResourcesCommandOutput,
  NonNullable<ListDeviceResourcesCommandOutput["resources"]>[number]
>(SnowDeviceManagementClient, ListDeviceResourcesCommand, "nextToken", "nextToken", "maxResults", "resources");
