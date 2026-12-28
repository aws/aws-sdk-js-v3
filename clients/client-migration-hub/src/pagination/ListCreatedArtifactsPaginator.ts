// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCreatedArtifactsCommand,
  ListCreatedArtifactsCommandInput,
  ListCreatedArtifactsCommandOutput,
} from "../commands/ListCreatedArtifactsCommand";
import { MigrationHubClient } from "../MigrationHubClient";
import type { MigrationHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCreatedArtifacts: (
  config: MigrationHubPaginationConfiguration,
  input: ListCreatedArtifactsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCreatedArtifactsCommandOutput, NonNullable<ListCreatedArtifactsCommandOutput["CreatedArtifactList"]>[number]> = createPaginator<
  MigrationHubPaginationConfiguration,
  ListCreatedArtifactsCommandInput,
  ListCreatedArtifactsCommandOutput,
  NonNullable<ListCreatedArtifactsCommandOutput["CreatedArtifactList"]>[number]
>(MigrationHubClient, ListCreatedArtifactsCommand, "NextToken", "NextToken", "MaxResults", "CreatedArtifactList");
