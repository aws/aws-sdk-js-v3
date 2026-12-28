// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIAMPolicyAssignmentsForUserCommand,
  ListIAMPolicyAssignmentsForUserCommandInput,
  ListIAMPolicyAssignmentsForUserCommandOutput,
} from "../commands/ListIAMPolicyAssignmentsForUserCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIAMPolicyAssignmentsForUser: (
  config: QuickSightPaginationConfiguration,
  input: ListIAMPolicyAssignmentsForUserCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIAMPolicyAssignmentsForUserCommandOutput, NonNullable<ListIAMPolicyAssignmentsForUserCommandOutput["ActiveAssignments"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListIAMPolicyAssignmentsForUserCommandInput,
  ListIAMPolicyAssignmentsForUserCommandOutput,
  NonNullable<ListIAMPolicyAssignmentsForUserCommandOutput["ActiveAssignments"]>[number]
>(QuickSightClient, ListIAMPolicyAssignmentsForUserCommand, "NextToken", "NextToken", "MaxResults", "ActiveAssignments");
