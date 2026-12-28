// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppSyncClient } from "../AppSyncClient";
import {
  ListTypesByAssociationCommand,
  ListTypesByAssociationCommandInput,
  ListTypesByAssociationCommandOutput,
} from "../commands/ListTypesByAssociationCommand";
import type { AppSyncPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTypesByAssociation: (
  config: AppSyncPaginationConfiguration,
  input: ListTypesByAssociationCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTypesByAssociationCommandOutput, NonNullable<ListTypesByAssociationCommandOutput["types"]>[number]> = createPaginator<
  AppSyncPaginationConfiguration,
  ListTypesByAssociationCommandInput,
  ListTypesByAssociationCommandOutput,
  NonNullable<ListTypesByAssociationCommandOutput["types"]>[number]
>(AppSyncClient, ListTypesByAssociationCommand, "nextToken", "nextToken", "maxResults", "types");
