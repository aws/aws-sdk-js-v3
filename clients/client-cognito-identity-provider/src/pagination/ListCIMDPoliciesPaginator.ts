// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CognitoIdentityProviderClient } from "../CognitoIdentityProviderClient";
import {
  ListCIMDPoliciesCommand,
  ListCIMDPoliciesCommandInput,
  ListCIMDPoliciesCommandOutput,
} from "../commands/ListCIMDPoliciesCommand";
import type { CognitoIdentityProviderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCIMDPolicies: (
  config: CognitoIdentityProviderPaginationConfiguration,
  input: ListCIMDPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCIMDPoliciesCommandOutput, NonNullable<ListCIMDPoliciesCommandOutput["CIMDPolicies"]>[number]> = createPaginator<
  CognitoIdentityProviderPaginationConfiguration,
  ListCIMDPoliciesCommandInput,
  ListCIMDPoliciesCommandOutput,
  NonNullable<ListCIMDPoliciesCommandOutput["CIMDPolicies"]>[number]
>(CognitoIdentityProviderClient, ListCIMDPoliciesCommand, "NextToken", "NextToken", "MaxResults", "CIMDPolicies");
