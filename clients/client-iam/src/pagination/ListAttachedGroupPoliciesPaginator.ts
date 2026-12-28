// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAttachedGroupPoliciesCommand,
  ListAttachedGroupPoliciesCommandInput,
  ListAttachedGroupPoliciesCommandOutput,
} from "../commands/ListAttachedGroupPoliciesCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAttachedGroupPolicies: (
  config: IAMPaginationConfiguration,
  input: ListAttachedGroupPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAttachedGroupPoliciesCommandOutput, NonNullable<ListAttachedGroupPoliciesCommandOutput["AttachedPolicies"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListAttachedGroupPoliciesCommandInput,
  ListAttachedGroupPoliciesCommandOutput,
  NonNullable<ListAttachedGroupPoliciesCommandOutput["AttachedPolicies"]>[number]
>(IAMClient, ListAttachedGroupPoliciesCommand, "Marker", "Marker", "MaxItems", "AttachedPolicies");
