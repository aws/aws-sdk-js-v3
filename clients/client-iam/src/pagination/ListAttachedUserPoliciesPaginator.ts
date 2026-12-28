// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAttachedUserPoliciesCommand,
  ListAttachedUserPoliciesCommandInput,
  ListAttachedUserPoliciesCommandOutput,
} from "../commands/ListAttachedUserPoliciesCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAttachedUserPolicies: (
  config: IAMPaginationConfiguration,
  input: ListAttachedUserPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAttachedUserPoliciesCommandOutput, NonNullable<ListAttachedUserPoliciesCommandOutput["AttachedPolicies"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListAttachedUserPoliciesCommandInput,
  ListAttachedUserPoliciesCommandOutput,
  NonNullable<ListAttachedUserPoliciesCommandOutput["AttachedPolicies"]>[number]
>(IAMClient, ListAttachedUserPoliciesCommand, "Marker", "Marker", "MaxItems", "AttachedPolicies");
