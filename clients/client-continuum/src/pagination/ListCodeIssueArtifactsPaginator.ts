// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCodeIssueArtifactsCommand,
  ListCodeIssueArtifactsCommandInput,
  ListCodeIssueArtifactsCommandOutput,
} from "../commands/ListCodeIssueArtifactsCommand";
import { ContinuumClient } from "../ContinuumClient";
import type { ContinuumPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCodeIssueArtifacts: (
  config: ContinuumPaginationConfiguration,
  input: ListCodeIssueArtifactsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCodeIssueArtifactsCommandOutput, NonNullable<ListCodeIssueArtifactsCommandOutput["items"]>[number]> = createPaginator<
  ContinuumPaginationConfiguration,
  ListCodeIssueArtifactsCommandInput,
  ListCodeIssueArtifactsCommandOutput,
  NonNullable<ListCodeIssueArtifactsCommandOutput["items"]>[number]
>(ContinuumClient, ListCodeIssueArtifactsCommand, "nextToken", "nextToken", "maxResults", "items");
