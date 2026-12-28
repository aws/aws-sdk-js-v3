// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListApprovalPoliciesCommand,
  ListApprovalPoliciesCommandInput,
  ListApprovalPoliciesCommandOutput,
} from "../commands/ListApprovalPoliciesCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApprovalPolicies: (
  config: QuickSightPaginationConfiguration,
  input: ListApprovalPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListApprovalPoliciesCommandOutput, NonNullable<ListApprovalPoliciesCommandOutput["Policies"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListApprovalPoliciesCommandInput,
  ListApprovalPoliciesCommandOutput,
  NonNullable<ListApprovalPoliciesCommandOutput["Policies"]>[number]
>(QuickSightClient, ListApprovalPoliciesCommand, "NextToken", "NextToken", "MaxResults", "Policies");
