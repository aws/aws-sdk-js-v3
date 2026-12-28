// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssignmentsCommand,
  ListAssignmentsCommandInput,
  ListAssignmentsCommandOutput,
} from "../commands/ListAssignmentsCommand";
import { KiroAdminClient } from "../KiroAdminClient";
import type { KiroAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssignments: (
  config: KiroAdminPaginationConfiguration,
  input: ListAssignmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssignmentsCommandOutput, NonNullable<ListAssignmentsCommandOutput["assignments"]>[number]> = createPaginator<
  KiroAdminPaginationConfiguration,
  ListAssignmentsCommandInput,
  ListAssignmentsCommandOutput,
  NonNullable<ListAssignmentsCommandOutput["assignments"]>[number]
>(KiroAdminClient, ListAssignmentsCommand, "nextToken", "nextToken", "maxResults", "assignments");
