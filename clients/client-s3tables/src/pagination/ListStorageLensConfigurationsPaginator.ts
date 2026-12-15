// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListStorageLensConfigurationsCommandOutput> = createPaginator<
  S3TablesPaginationConfiguration,
  ListStorageLensConfigurationsCommandInput,
  ListStorageLensConfigurationsCommandOutput
>(S3TablesClient, ListStorageLensConfigurationsCommand, "nextToken", "nextToken", "");
