// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListCrlsCommand, ListCrlsCommandInput, ListCrlsCommandOutput } from "../commands/ListCrlsCommand";
import { RolesAnywhereClient } from "../RolesAnywhereClient";
import type { RolesAnywherePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCrls: (
  config: RolesAnywherePaginationConfiguration,
  input: ListCrlsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCrlsCommandOutput, NonNullable<ListCrlsCommandOutput["crls"]>[number]> = createPaginator<
  RolesAnywherePaginationConfiguration,
  ListCrlsCommandInput,
  ListCrlsCommandOutput,
  NonNullable<ListCrlsCommandOutput["crls"]>[number]
>(RolesAnywhereClient, ListCrlsCommand, "nextToken", "nextToken", "", "crls");
