// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupExternalClient } from "../BackupExternalClient";
import {
  ListResourceProvidersCommand,
  ListResourceProvidersCommandInput,
  ListResourceProvidersCommandOutput,
} from "../commands/ListResourceProvidersCommand";
import type { BackupExternalPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceProviders: (
  config: BackupExternalPaginationConfiguration,
  input: ListResourceProvidersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceProvidersCommandOutput, NonNullable<ListResourceProvidersCommandOutput["Items"]>[number]> = createPaginator<
  BackupExternalPaginationConfiguration,
  ListResourceProvidersCommandInput,
  ListResourceProvidersCommandOutput,
  NonNullable<ListResourceProvidersCommandOutput["Items"]>[number]
>(BackupExternalClient, ListResourceProvidersCommand, "NextToken", "NextToken", "MaxResults", "Items");
