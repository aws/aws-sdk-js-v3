// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDevicePositionsCommand,
  ListDevicePositionsCommandInput,
  ListDevicePositionsCommandOutput,
} from "../commands/ListDevicePositionsCommand";
import { LocationClient } from "../LocationClient";
import type { LocationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDevicePositions: (
  config: LocationPaginationConfiguration,
  input: ListDevicePositionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDevicePositionsCommandOutput, NonNullable<ListDevicePositionsCommandOutput["Entries"]>[number]> = createPaginator<
  LocationPaginationConfiguration,
  ListDevicePositionsCommandInput,
  ListDevicePositionsCommandOutput,
  NonNullable<ListDevicePositionsCommandOutput["Entries"]>[number]
>(LocationClient, ListDevicePositionsCommand, "NextToken", "NextToken", "MaxResults", "Entries");
