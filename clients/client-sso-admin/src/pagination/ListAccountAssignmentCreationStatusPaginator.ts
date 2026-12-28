// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccountAssignmentCreationStatusCommand,
  ListAccountAssignmentCreationStatusCommandInput,
  ListAccountAssignmentCreationStatusCommandOutput,
} from "../commands/ListAccountAssignmentCreationStatusCommand";
import { SSOAdminClient } from "../SSOAdminClient";
import type { SSOAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccountAssignmentCreationStatus: (
  config: SSOAdminPaginationConfiguration,
  input: ListAccountAssignmentCreationStatusCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccountAssignmentCreationStatusCommandOutput, NonNullable<ListAccountAssignmentCreationStatusCommandOutput["AccountAssignmentsCreationStatus"]>[number]> = createPaginator<
  SSOAdminPaginationConfiguration,
  ListAccountAssignmentCreationStatusCommandInput,
  ListAccountAssignmentCreationStatusCommandOutput,
  NonNullable<ListAccountAssignmentCreationStatusCommandOutput["AccountAssignmentsCreationStatus"]>[number]
>(SSOAdminClient, ListAccountAssignmentCreationStatusCommand, "NextToken", "NextToken", "MaxResults", "AccountAssignmentsCreationStatus");
