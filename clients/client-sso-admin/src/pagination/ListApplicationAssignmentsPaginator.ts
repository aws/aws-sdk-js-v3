// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListApplicationAssignmentsCommand,
  ListApplicationAssignmentsCommandInput,
  ListApplicationAssignmentsCommandOutput,
} from "../commands/ListApplicationAssignmentsCommand";
import { SSOAdminClient } from "../SSOAdminClient";
import type { SSOAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApplicationAssignments: (
  config: SSOAdminPaginationConfiguration,
  input: ListApplicationAssignmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListApplicationAssignmentsCommandOutput, NonNullable<ListApplicationAssignmentsCommandOutput["ApplicationAssignments"]>[number]> = createPaginator<
  SSOAdminPaginationConfiguration,
  ListApplicationAssignmentsCommandInput,
  ListApplicationAssignmentsCommandOutput,
  NonNullable<ListApplicationAssignmentsCommandOutput["ApplicationAssignments"]>[number]
>(SSOAdminClient, ListApplicationAssignmentsCommand, "NextToken", "NextToken", "MaxResults", "ApplicationAssignments");
