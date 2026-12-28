// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccountAssignmentsForPrincipalCommand,
  ListAccountAssignmentsForPrincipalCommandInput,
  ListAccountAssignmentsForPrincipalCommandOutput,
} from "../commands/ListAccountAssignmentsForPrincipalCommand";
import { SSOAdminClient } from "../SSOAdminClient";
import type { SSOAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccountAssignmentsForPrincipal: (
  config: SSOAdminPaginationConfiguration,
  input: ListAccountAssignmentsForPrincipalCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccountAssignmentsForPrincipalCommandOutput, NonNullable<ListAccountAssignmentsForPrincipalCommandOutput["AccountAssignments"]>[number]> = createPaginator<
  SSOAdminPaginationConfiguration,
  ListAccountAssignmentsForPrincipalCommandInput,
  ListAccountAssignmentsForPrincipalCommandOutput,
  NonNullable<ListAccountAssignmentsForPrincipalCommandOutput["AccountAssignments"]>[number]
>(SSOAdminClient, ListAccountAssignmentsForPrincipalCommand, "NextToken", "NextToken", "MaxResults", "AccountAssignments");
