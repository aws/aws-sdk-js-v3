// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSourceResourcesCommand,
  ListSourceResourcesCommandInput,
  ListSourceResourcesCommandOutput,
} from "../commands/ListSourceResourcesCommand";
import { MigrationHubClient } from "../MigrationHubClient";
import type { MigrationHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSourceResources: (
  config: MigrationHubPaginationConfiguration,
  input: ListSourceResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSourceResourcesCommandOutput, NonNullable<ListSourceResourcesCommandOutput["SourceResourceList"]>[number]> = createPaginator<
  MigrationHubPaginationConfiguration,
  ListSourceResourcesCommandInput,
  ListSourceResourcesCommandOutput,
  NonNullable<ListSourceResourcesCommandOutput["SourceResourceList"]>[number]
>(MigrationHubClient, ListSourceResourcesCommand, "NextToken", "NextToken", "MaxResults", "SourceResourceList");
