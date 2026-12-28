// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeBuildClient } from "../CodeBuildClient";
import { ListReportsCommand, ListReportsCommandInput, ListReportsCommandOutput } from "../commands/ListReportsCommand";
import type { CodeBuildPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListReports: (
  config: CodeBuildPaginationConfiguration,
  input: ListReportsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListReportsCommandOutput, NonNullable<ListReportsCommandOutput["reports"]>[number]> = createPaginator<
  CodeBuildPaginationConfiguration,
  ListReportsCommandInput,
  ListReportsCommandOutput,
  NonNullable<ListReportsCommandOutput["reports"]>[number]
>(CodeBuildClient, ListReportsCommand, "nextToken", "nextToken", "maxResults", "reports");
