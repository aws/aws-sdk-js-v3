// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppSyncClient } from "../AppSyncClient";
import {
  ListSourceApiAssociationsCommand,
  ListSourceApiAssociationsCommandInput,
  ListSourceApiAssociationsCommandOutput,
} from "../commands/ListSourceApiAssociationsCommand";
import type { AppSyncPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSourceApiAssociations: (
  config: AppSyncPaginationConfiguration,
  input: ListSourceApiAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSourceApiAssociationsCommandOutput, NonNullable<ListSourceApiAssociationsCommandOutput["sourceApiAssociationSummaries"]>[number]> = createPaginator<
  AppSyncPaginationConfiguration,
  ListSourceApiAssociationsCommandInput,
  ListSourceApiAssociationsCommandOutput,
  NonNullable<ListSourceApiAssociationsCommandOutput["sourceApiAssociationSummaries"]>[number]
>(AppSyncClient, ListSourceApiAssociationsCommand, "nextToken", "nextToken", "maxResults", "sourceApiAssociationSummaries");
