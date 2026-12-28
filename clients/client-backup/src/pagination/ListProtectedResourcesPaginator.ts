// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupClient } from "../BackupClient";
import {
  ListProtectedResourcesCommand,
  ListProtectedResourcesCommandInput,
  ListProtectedResourcesCommandOutput,
} from "../commands/ListProtectedResourcesCommand";
import type { BackupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProtectedResources: (
  config: BackupPaginationConfiguration,
  input: ListProtectedResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProtectedResourcesCommandOutput, NonNullable<ListProtectedResourcesCommandOutput["Results"]>[number]> = createPaginator<
  BackupPaginationConfiguration,
  ListProtectedResourcesCommandInput,
  ListProtectedResourcesCommandOutput,
  NonNullable<ListProtectedResourcesCommandOutput["Results"]>[number]
>(BackupClient, ListProtectedResourcesCommand, "NextToken", "NextToken", "MaxResults", "Results");
