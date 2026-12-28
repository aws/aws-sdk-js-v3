// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInstanceStorageConfigsCommand,
  ListInstanceStorageConfigsCommandInput,
  ListInstanceStorageConfigsCommandOutput,
} from "../commands/ListInstanceStorageConfigsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInstanceStorageConfigs: (
  config: ConnectPaginationConfiguration,
  input: ListInstanceStorageConfigsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInstanceStorageConfigsCommandOutput, NonNullable<ListInstanceStorageConfigsCommandOutput["StorageConfigs"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListInstanceStorageConfigsCommandInput,
  ListInstanceStorageConfigsCommandOutput,
  NonNullable<ListInstanceStorageConfigsCommandOutput["StorageConfigs"]>[number]
>(ConnectClient, ListInstanceStorageConfigsCommand, "NextToken", "NextToken", "MaxResults", "StorageConfigs");
