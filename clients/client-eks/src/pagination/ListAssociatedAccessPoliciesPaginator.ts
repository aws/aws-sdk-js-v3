// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssociatedAccessPoliciesCommand,
  ListAssociatedAccessPoliciesCommandInput,
  ListAssociatedAccessPoliciesCommandOutput,
} from "../commands/ListAssociatedAccessPoliciesCommand";
import { EKSClient } from "../EKSClient";
import type { EKSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssociatedAccessPolicies: (
  config: EKSPaginationConfiguration,
  input: ListAssociatedAccessPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssociatedAccessPoliciesCommandOutput, NonNullable<ListAssociatedAccessPoliciesCommandOutput["associatedAccessPolicies"]>[number]> = createPaginator<
  EKSPaginationConfiguration,
  ListAssociatedAccessPoliciesCommandInput,
  ListAssociatedAccessPoliciesCommandOutput,
  NonNullable<ListAssociatedAccessPoliciesCommandOutput["associatedAccessPolicies"]>[number]
>(EKSClient, ListAssociatedAccessPoliciesCommand, "nextToken", "nextToken", "maxResults", "associatedAccessPolicies");
