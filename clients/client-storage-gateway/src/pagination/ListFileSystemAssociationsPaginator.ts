// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFileSystemAssociationsCommand,
  ListFileSystemAssociationsCommandInput,
  ListFileSystemAssociationsCommandOutput,
} from "../commands/ListFileSystemAssociationsCommand";
import { StorageGatewayClient } from "../StorageGatewayClient";
import type { StorageGatewayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFileSystemAssociations: (
  config: StorageGatewayPaginationConfiguration,
  input: ListFileSystemAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFileSystemAssociationsCommandOutput, NonNullable<ListFileSystemAssociationsCommandOutput["FileSystemAssociationSummaryList"]>[number]> = createPaginator<
  StorageGatewayPaginationConfiguration,
  ListFileSystemAssociationsCommandInput,
  ListFileSystemAssociationsCommandOutput,
  NonNullable<ListFileSystemAssociationsCommandOutput["FileSystemAssociationSummaryList"]>[number]
>(StorageGatewayClient, ListFileSystemAssociationsCommand, "Marker", "NextMarker", "Limit", "FileSystemAssociationSummaryList");
