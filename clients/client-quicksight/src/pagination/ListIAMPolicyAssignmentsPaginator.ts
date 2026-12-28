// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIAMPolicyAssignmentsCommand,
  ListIAMPolicyAssignmentsCommandInput,
  ListIAMPolicyAssignmentsCommandOutput,
} from "../commands/ListIAMPolicyAssignmentsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIAMPolicyAssignments: (
  config: QuickSightPaginationConfiguration,
  input: ListIAMPolicyAssignmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIAMPolicyAssignmentsCommandOutput, NonNullable<ListIAMPolicyAssignmentsCommandOutput["IAMPolicyAssignments"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListIAMPolicyAssignmentsCommandInput,
  ListIAMPolicyAssignmentsCommandOutput,
  NonNullable<ListIAMPolicyAssignmentsCommandOutput["IAMPolicyAssignments"]>[number]
>(QuickSightClient, ListIAMPolicyAssignmentsCommand, "NextToken", "NextToken", "MaxResults", "IAMPolicyAssignments");
