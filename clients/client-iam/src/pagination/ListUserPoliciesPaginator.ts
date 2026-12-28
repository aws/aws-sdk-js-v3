// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListUserPoliciesCommand,
  ListUserPoliciesCommandInput,
  ListUserPoliciesCommandOutput,
} from "../commands/ListUserPoliciesCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUserPolicies: (
  config: IAMPaginationConfiguration,
  input: ListUserPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUserPoliciesCommandOutput, NonNullable<ListUserPoliciesCommandOutput["PolicyNames"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListUserPoliciesCommandInput,
  ListUserPoliciesCommandOutput,
  NonNullable<ListUserPoliciesCommandOutput["PolicyNames"]>[number]
>(IAMClient, ListUserPoliciesCommand, "Marker", "Marker", "MaxItems", "PolicyNames");
