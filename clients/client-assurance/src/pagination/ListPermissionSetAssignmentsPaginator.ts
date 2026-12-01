// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListPermissionSetAssignmentsCommandOutput> = createPaginator<
  AssurancePaginationConfiguration,
  ListPermissionSetAssignmentsCommandInput,
  ListPermissionSetAssignmentsCommandOutput
>(AssuranceClient, ListPermissionSetAssignmentsCommand, "nextToken", "nextToken", "maxResults");
