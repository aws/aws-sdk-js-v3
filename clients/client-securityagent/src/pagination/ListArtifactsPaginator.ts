// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListArtifactsCommand,
  ListArtifactsCommandInput,
  ListArtifactsCommandOutput,
} from "../commands/ListArtifactsCommand";
import { SecurityAgentClient } from "../SecurityAgentClient";
import type { SecurityAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListArtifacts: (
  config: SecurityAgentPaginationConfiguration,
  input: ListArtifactsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListArtifactsCommandOutput, NonNullable<ListArtifactsCommandOutput["artifactSummaries"]>[number]> = createPaginator<
  SecurityAgentPaginationConfiguration,
  ListArtifactsCommandInput,
  ListArtifactsCommandOutput,
  NonNullable<ListArtifactsCommandOutput["artifactSummaries"]>[number]
>(SecurityAgentClient, ListArtifactsCommand, "nextToken", "nextToken", "maxResults", "artifactSummaries");
