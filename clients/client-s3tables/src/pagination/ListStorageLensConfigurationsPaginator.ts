// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListStorageLensConfigurationsCommand,
  ListStorageLensConfigurationsCommandInput,
  ListStorageLensConfigurationsCommandOutput,
} from "../commands/ListStorageLensConfigurationsCommand";
import { S3TablesClient } from "../S3TablesClient";
import type { S3TablesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStorageLensConfigurations: (
  config: S3TablesPaginationConfiguration,
  input: ListStorageLensConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStorageLensConfigurationsCommandOutput, NonNullable<ListStorageLensConfigurationsCommandOutput["storageLensConfigurations"]>[number]> = createPaginator<
  S3TablesPaginationConfiguration,
  ListStorageLensConfigurationsCommandInput,
  ListStorageLensConfigurationsCommandOutput,
  NonNullable<ListStorageLensConfigurationsCommandOutput["storageLensConfigurations"]>[number]
>(S3TablesClient, ListStorageLensConfigurationsCommand, "nextToken", "nextToken", "", "storageLensConfigurations");
