// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccountAssignmentDeletionStatusCommand,
  ListAccountAssignmentDeletionStatusCommandInput,
  ListAccountAssignmentDeletionStatusCommandOutput,
} from "../commands/ListAccountAssignmentDeletionStatusCommand";
import { SSOAdminClient } from "../SSOAdminClient";
import type { SSOAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccountAssignmentDeletionStatus: (
  config: SSOAdminPaginationConfiguration,
  input: ListAccountAssignmentDeletionStatusCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccountAssignmentDeletionStatusCommandOutput, NonNullable<ListAccountAssignmentDeletionStatusCommandOutput["AccountAssignmentsDeletionStatus"]>[number]> = createPaginator<
  SSOAdminPaginationConfiguration,
  ListAccountAssignmentDeletionStatusCommandInput,
  ListAccountAssignmentDeletionStatusCommandOutput,
  NonNullable<ListAccountAssignmentDeletionStatusCommandOutput["AccountAssignmentsDeletionStatus"]>[number]
>(SSOAdminClient, ListAccountAssignmentDeletionStatusCommand, "NextToken", "NextToken", "MaxResults", "AccountAssignmentsDeletionStatus");
