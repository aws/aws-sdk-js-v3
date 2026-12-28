// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListDevicesCommand, ListDevicesCommandInput, ListDevicesCommandOutput } from "../commands/ListDevicesCommand";
import { WorkSpacesThinClientClient } from "../WorkSpacesThinClientClient";
import type { WorkSpacesThinClientPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDevices: (
  config: WorkSpacesThinClientPaginationConfiguration,
  input: ListDevicesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDevicesCommandOutput, NonNullable<ListDevicesCommandOutput["devices"]>[number]> = createPaginator<
  WorkSpacesThinClientPaginationConfiguration,
  ListDevicesCommandInput,
  ListDevicesCommandOutput,
  NonNullable<ListDevicesCommandOutput["devices"]>[number]
>(WorkSpacesThinClientClient, ListDevicesCommand, "nextToken", "nextToken", "maxResults", "devices");
