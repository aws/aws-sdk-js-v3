// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRLSPoliciesCommand,
  ListRLSPoliciesCommandInput,
  ListRLSPoliciesCommandOutput,
} from "../commands/ListRLSPoliciesCommand";
import { LakeFormationClient } from "../LakeFormationClient";
import type { LakeFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRLSPolicies: (
  config: LakeFormationPaginationConfiguration,
  input: ListRLSPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRLSPoliciesCommandOutput, NonNullable<ListRLSPoliciesCommandOutput["RLSPolicies"]>[number]> = createPaginator<
  LakeFormationPaginationConfiguration,
  ListRLSPoliciesCommandInput,
  ListRLSPoliciesCommandOutput,
  NonNullable<ListRLSPoliciesCommandOutput["RLSPolicies"]>[number]
>(LakeFormationClient, ListRLSPoliciesCommand, "NextToken", "NextToken", "MaxResults", "RLSPolicies");
