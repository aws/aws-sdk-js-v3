// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccountAssignmentsCommand,
  ListAccountAssignmentsCommandInput,
  ListAccountAssignmentsCommandOutput,
} from "../commands/ListAccountAssignmentsCommand";
import { SSOAdminClient } from "../SSOAdminClient";
import type { SSOAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccountAssignments: (
  config: SSOAdminPaginationConfiguration,
  input: ListAccountAssignmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccountAssignmentsCommandOutput, NonNullable<ListAccountAssignmentsCommandOutput["AccountAssignments"]>[number]> = createPaginator<
  SSOAdminPaginationConfiguration,
  ListAccountAssignmentsCommandInput,
  ListAccountAssignmentsCommandOutput,
  NonNullable<ListAccountAssignmentsCommandOutput["AccountAssignments"]>[number]
>(SSOAdminClient, ListAccountAssignmentsCommand, "NextToken", "NextToken", "MaxResults", "AccountAssignments");
