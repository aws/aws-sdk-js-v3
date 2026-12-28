// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeBuildClient } from "../CodeBuildClient";
import {
  ListReportGroupsCommand,
  ListReportGroupsCommandInput,
  ListReportGroupsCommandOutput,
} from "../commands/ListReportGroupsCommand";
import type { CodeBuildPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListReportGroups: (
  config: CodeBuildPaginationConfiguration,
  input: ListReportGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListReportGroupsCommandOutput, NonNullable<ListReportGroupsCommandOutput["reportGroups"]>[number]> = createPaginator<
  CodeBuildPaginationConfiguration,
  ListReportGroupsCommandInput,
  ListReportGroupsCommandOutput,
  NonNullable<ListReportGroupsCommandOutput["reportGroups"]>[number]
>(CodeBuildClient, ListReportGroupsCommand, "nextToken", "nextToken", "maxResults", "reportGroups");
