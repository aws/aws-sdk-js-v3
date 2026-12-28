// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMFADeviceTagsCommand,
  ListMFADeviceTagsCommandInput,
  ListMFADeviceTagsCommandOutput,
} from "../commands/ListMFADeviceTagsCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMFADeviceTags: (
  config: IAMPaginationConfiguration,
  input: ListMFADeviceTagsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMFADeviceTagsCommandOutput, NonNullable<ListMFADeviceTagsCommandOutput["Tags"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListMFADeviceTagsCommandInput,
  ListMFADeviceTagsCommandOutput,
  NonNullable<ListMFADeviceTagsCommandOutput["Tags"]>[number]
>(IAMClient, ListMFADeviceTagsCommand, "Marker", "Marker", "MaxItems", "Tags");
