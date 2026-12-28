// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListPermissionSetsCommand,
  ListPermissionSetsCommandInput,
  ListPermissionSetsCommandOutput,
} from "../commands/ListPermissionSetsCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPermissionSets: (
  config: AssurancePaginationConfiguration,
  input: ListPermissionSetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPermissionSetsCommandOutput, NonNullable<ListPermissionSetsCommandOutput["permissionSets"]>[number]> = createPaginator<
  AssurancePaginationConfiguration,
  ListPermissionSetsCommandInput,
  ListPermissionSetsCommandOutput,
  NonNullable<ListPermissionSetsCommandOutput["permissionSets"]>[number]
>(AssuranceClient, ListPermissionSetsCommand, "nextToken", "nextToken", "maxResults", "permissionSets");
