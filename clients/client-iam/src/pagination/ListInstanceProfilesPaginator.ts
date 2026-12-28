// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInstanceProfilesCommand,
  ListInstanceProfilesCommandInput,
  ListInstanceProfilesCommandOutput,
} from "../commands/ListInstanceProfilesCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInstanceProfiles: (
  config: IAMPaginationConfiguration,
  input: ListInstanceProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInstanceProfilesCommandOutput, NonNullable<ListInstanceProfilesCommandOutput["InstanceProfiles"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListInstanceProfilesCommandInput,
  ListInstanceProfilesCommandOutput,
  NonNullable<ListInstanceProfilesCommandOutput["InstanceProfiles"]>[number]
>(IAMClient, ListInstanceProfilesCommand, "Marker", "Marker", "MaxItems", "InstanceProfiles");
