// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourcePoliciesCommand,
  ListResourcePoliciesCommandInput,
  ListResourcePoliciesCommandOutput,
} from "../commands/ListResourcePoliciesCommand";
import { MPAClient } from "../MPAClient";
import type { MPAPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourcePolicies: (
  config: MPAPaginationConfiguration,
  input: ListResourcePoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourcePoliciesCommandOutput, NonNullable<ListResourcePoliciesCommandOutput["ResourcePolicies"]>[number]> = createPaginator<
  MPAPaginationConfiguration,
  ListResourcePoliciesCommandInput,
  ListResourcePoliciesCommandOutput,
  NonNullable<ListResourcePoliciesCommandOutput["ResourcePolicies"]>[number]
>(MPAClient, ListResourcePoliciesCommand, "NextToken", "NextToken", "MaxResults", "ResourcePolicies");
