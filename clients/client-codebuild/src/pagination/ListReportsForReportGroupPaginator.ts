// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeBuildClient } from "../CodeBuildClient";
import {
  ListReportsForReportGroupCommand,
  ListReportsForReportGroupCommandInput,
  ListReportsForReportGroupCommandOutput,
} from "../commands/ListReportsForReportGroupCommand";
import type { CodeBuildPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListReportsForReportGroup: (
  config: CodeBuildPaginationConfiguration,
  input: ListReportsForReportGroupCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListReportsForReportGroupCommandOutput, NonNullable<ListReportsForReportGroupCommandOutput["reports"]>[number]> = createPaginator<
  CodeBuildPaginationConfiguration,
  ListReportsForReportGroupCommandInput,
  ListReportsForReportGroupCommandOutput,
  NonNullable<ListReportsForReportGroupCommandOutput["reports"]>[number]
>(CodeBuildClient, ListReportsForReportGroupCommand, "nextToken", "nextToken", "maxResults", "reports");
