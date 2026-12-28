// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListApplicationAssignmentsForPrincipalCommand,
  ListApplicationAssignmentsForPrincipalCommandInput,
  ListApplicationAssignmentsForPrincipalCommandOutput,
} from "../commands/ListApplicationAssignmentsForPrincipalCommand";
import { SSOAdminClient } from "../SSOAdminClient";
import type { SSOAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApplicationAssignmentsForPrincipal: (
  config: SSOAdminPaginationConfiguration,
  input: ListApplicationAssignmentsForPrincipalCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListApplicationAssignmentsForPrincipalCommandOutput, NonNullable<ListApplicationAssignmentsForPrincipalCommandOutput["ApplicationAssignments"]>[number]> = createPaginator<
  SSOAdminPaginationConfiguration,
  ListApplicationAssignmentsForPrincipalCommandInput,
  ListApplicationAssignmentsForPrincipalCommandOutput,
  NonNullable<ListApplicationAssignmentsForPrincipalCommandOutput["ApplicationAssignments"]>[number]
>(SSOAdminClient, ListApplicationAssignmentsForPrincipalCommand, "NextToken", "NextToken", "MaxResults", "ApplicationAssignments");
