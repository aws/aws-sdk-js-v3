// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccessPoliciesCommand,
  ListAccessPoliciesCommandInput,
  ListAccessPoliciesCommandOutput,
} from "../commands/ListAccessPoliciesCommand";
import { EKSClient } from "../EKSClient";
import type { EKSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccessPolicies: (
  config: EKSPaginationConfiguration,
  input: ListAccessPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccessPoliciesCommandOutput, NonNullable<ListAccessPoliciesCommandOutput["accessPolicies"]>[number]> = createPaginator<
  EKSPaginationConfiguration,
  ListAccessPoliciesCommandInput,
  ListAccessPoliciesCommandOutput,
  NonNullable<ListAccessPoliciesCommandOutput["accessPolicies"]>[number]
>(EKSClient, ListAccessPoliciesCommand, "nextToken", "nextToken", "maxResults", "accessPolicies");
