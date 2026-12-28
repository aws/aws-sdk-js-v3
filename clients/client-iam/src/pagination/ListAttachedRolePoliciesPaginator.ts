// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAttachedRolePoliciesCommand,
  ListAttachedRolePoliciesCommandInput,
  ListAttachedRolePoliciesCommandOutput,
} from "../commands/ListAttachedRolePoliciesCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAttachedRolePolicies: (
  config: IAMPaginationConfiguration,
  input: ListAttachedRolePoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAttachedRolePoliciesCommandOutput, NonNullable<ListAttachedRolePoliciesCommandOutput["AttachedPolicies"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListAttachedRolePoliciesCommandInput,
  ListAttachedRolePoliciesCommandOutput,
  NonNullable<ListAttachedRolePoliciesCommandOutput["AttachedPolicies"]>[number]
>(IAMClient, ListAttachedRolePoliciesCommand, "Marker", "Marker", "MaxItems", "AttachedPolicies");
