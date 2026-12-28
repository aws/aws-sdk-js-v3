// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInstanceGroupsCommand,
  ListInstanceGroupsCommandInput,
  ListInstanceGroupsCommandOutput,
} from "../commands/ListInstanceGroupsCommand";
import { EMRClient } from "../EMRClient";
import type { EMRPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInstanceGroups: (
  config: EMRPaginationConfiguration,
  input: ListInstanceGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInstanceGroupsCommandOutput, NonNullable<ListInstanceGroupsCommandOutput["InstanceGroups"]>[number]> = createPaginator<
  EMRPaginationConfiguration,
  ListInstanceGroupsCommandInput,
  ListInstanceGroupsCommandOutput,
  NonNullable<ListInstanceGroupsCommandOutput["InstanceGroups"]>[number]
>(EMRClient, ListInstanceGroupsCommand, "Marker", "Marker", "", "InstanceGroups");
