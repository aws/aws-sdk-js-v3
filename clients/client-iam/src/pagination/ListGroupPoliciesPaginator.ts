// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGroupPoliciesCommand,
  ListGroupPoliciesCommandInput,
  ListGroupPoliciesCommandOutput,
} from "../commands/ListGroupPoliciesCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGroupPolicies: (
  config: IAMPaginationConfiguration,
  input: ListGroupPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGroupPoliciesCommandOutput, NonNullable<ListGroupPoliciesCommandOutput["PolicyNames"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListGroupPoliciesCommandInput,
  ListGroupPoliciesCommandOutput,
  NonNullable<ListGroupPoliciesCommandOutput["PolicyNames"]>[number]
>(IAMClient, ListGroupPoliciesCommand, "Marker", "Marker", "MaxItems", "PolicyNames");
