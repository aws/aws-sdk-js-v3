// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDevicesForUserCommand,
  ListDevicesForUserCommandInput,
  ListDevicesForUserCommandOutput,
} from "../commands/ListDevicesForUserCommand";
import { WickrClient } from "../WickrClient";
import type { WickrPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDevicesForUser: (
  config: WickrPaginationConfiguration,
  input: ListDevicesForUserCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDevicesForUserCommandOutput, NonNullable<ListDevicesForUserCommandOutput["devices"]>[number]> = createPaginator<
  WickrPaginationConfiguration,
  ListDevicesForUserCommandInput,
  ListDevicesForUserCommandOutput,
  NonNullable<ListDevicesForUserCommandOutput["devices"]>[number]
>(WickrClient, ListDevicesForUserCommand, "nextToken", "nextToken", "maxResults", "devices");
