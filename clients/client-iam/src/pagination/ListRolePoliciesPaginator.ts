// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRolePoliciesCommand,
  ListRolePoliciesCommandInput,
  ListRolePoliciesCommandOutput,
} from "../commands/ListRolePoliciesCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRolePolicies: (
  config: IAMPaginationConfiguration,
  input: ListRolePoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRolePoliciesCommandOutput, NonNullable<ListRolePoliciesCommandOutput["PolicyNames"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListRolePoliciesCommandInput,
  ListRolePoliciesCommandOutput,
  NonNullable<ListRolePoliciesCommandOutput["PolicyNames"]>[number]
>(IAMClient, ListRolePoliciesCommand, "Marker", "Marker", "MaxItems", "PolicyNames");
