// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListPermissionSetsCommand,
  ListPermissionSetsCommandInput,
  ListPermissionSetsCommandOutput,
} from "../commands/ListPermissionSetsCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPermissionSets: (
  config: AssurancePaginationConfiguration,
  input: ListPermissionSetsCommandInput,
  ...rest: any[]
) => Paginator<ListPermissionSetsCommandOutput> = createPaginator<
  AssurancePaginationConfiguration,
  ListPermissionSetsCommandInput,
  ListPermissionSetsCommandOutput
>(AssuranceClient, ListPermissionSetsCommand, "nextToken", "nextToken", "maxResults");
