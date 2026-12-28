// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListPermissionSetAssignmentsCommand,
  ListPermissionSetAssignmentsCommandInput,
  ListPermissionSetAssignmentsCommandOutput,
} from "../commands/ListPermissionSetAssignmentsCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPermissionSetAssignments: (
  config: AssurancePaginationConfiguration,
  input: ListPermissionSetAssignmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPermissionSetAssignmentsCommandOutput, NonNullable<ListPermissionSetAssignmentsCommandOutput["assignments"]>[number]> = createPaginator<
  AssurancePaginationConfiguration,
  ListPermissionSetAssignmentsCommandInput,
  ListPermissionSetAssignmentsCommandOutput,
  NonNullable<ListPermissionSetAssignmentsCommandOutput["assignments"]>[number]
>(AssuranceClient, ListPermissionSetAssignmentsCommand, "nextToken", "nextToken", "maxResults", "assignments");
