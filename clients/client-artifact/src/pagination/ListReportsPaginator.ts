// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ArtifactClient } from "../ArtifactClient";
import { ListReportsCommand, ListReportsCommandInput, ListReportsCommandOutput } from "../commands/ListReportsCommand";
import type { ArtifactPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListReports: (
  config: ArtifactPaginationConfiguration,
  input: ListReportsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListReportsCommandOutput, NonNullable<ListReportsCommandOutput["reports"]>[number]> = createPaginator<
  ArtifactPaginationConfiguration,
  ListReportsCommandInput,
  ListReportsCommandOutput,
  NonNullable<ListReportsCommandOutput["reports"]>[number]
>(ArtifactClient, ListReportsCommand, "nextToken", "nextToken", "maxResults", "reports");
