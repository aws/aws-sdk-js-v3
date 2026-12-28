// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInstanceProfilesForRoleCommand,
  ListInstanceProfilesForRoleCommandInput,
  ListInstanceProfilesForRoleCommandOutput,
} from "../commands/ListInstanceProfilesForRoleCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInstanceProfilesForRole: (
  config: IAMPaginationConfiguration,
  input: ListInstanceProfilesForRoleCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInstanceProfilesForRoleCommandOutput, NonNullable<ListInstanceProfilesForRoleCommandOutput["InstanceProfiles"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListInstanceProfilesForRoleCommandInput,
  ListInstanceProfilesForRoleCommandOutput,
  NonNullable<ListInstanceProfilesForRoleCommandOutput["InstanceProfiles"]>[number]
>(IAMClient, ListInstanceProfilesForRoleCommand, "Marker", "Marker", "MaxItems", "InstanceProfiles");
