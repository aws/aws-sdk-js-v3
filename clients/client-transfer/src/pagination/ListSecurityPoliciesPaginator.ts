// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSecurityPoliciesCommand,
  ListSecurityPoliciesCommandInput,
  ListSecurityPoliciesCommandOutput,
} from "../commands/ListSecurityPoliciesCommand";
import { TransferClient } from "../TransferClient";
import type { TransferPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSecurityPolicies: (
  config: TransferPaginationConfiguration,
  input: ListSecurityPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSecurityPoliciesCommandOutput, NonNullable<ListSecurityPoliciesCommandOutput["SecurityPolicyNames"]>[number]> = createPaginator<
  TransferPaginationConfiguration,
  ListSecurityPoliciesCommandInput,
  ListSecurityPoliciesCommandOutput,
  NonNullable<ListSecurityPoliciesCommandOutput["SecurityPolicyNames"]>[number]
>(TransferClient, ListSecurityPoliciesCommand, "NextToken", "NextToken", "MaxResults", "SecurityPolicyNames");
