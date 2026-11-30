// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListResourceProvidersCommandOutput> = createPaginator<
  BackupExternalPaginationConfiguration,
  ListResourceProvidersCommandInput,
  ListResourceProvidersCommandOutput
>(BackupExternalClient, ListResourceProvidersCommand, "NextToken", "NextToken", "MaxResults");
