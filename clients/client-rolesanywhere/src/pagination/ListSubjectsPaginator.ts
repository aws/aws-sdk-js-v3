// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSubjectsCommand,
  ListSubjectsCommandInput,
  ListSubjectsCommandOutput,
} from "../commands/ListSubjectsCommand";
import { RolesAnywhereClient } from "../RolesAnywhereClient";
import type { RolesAnywherePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSubjects: (
  config: RolesAnywherePaginationConfiguration,
  input: ListSubjectsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSubjectsCommandOutput, NonNullable<ListSubjectsCommandOutput["subjects"]>[number]> = createPaginator<
  RolesAnywherePaginationConfiguration,
  ListSubjectsCommandInput,
  ListSubjectsCommandOutput,
  NonNullable<ListSubjectsCommandOutput["subjects"]>[number]
>(RolesAnywhereClient, ListSubjectsCommand, "nextToken", "nextToken", "", "subjects");
