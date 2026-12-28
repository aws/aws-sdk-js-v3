// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeBuildClient } from "../CodeBuildClient";
import {
  ListSharedReportGroupsCommand,
  ListSharedReportGroupsCommandInput,
  ListSharedReportGroupsCommandOutput,
} from "../commands/ListSharedReportGroupsCommand";
import type { CodeBuildPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSharedReportGroups: (
  config: CodeBuildPaginationConfiguration,
  input: ListSharedReportGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSharedReportGroupsCommandOutput, NonNullable<ListSharedReportGroupsCommandOutput["reportGroups"]>[number]> = createPaginator<
  CodeBuildPaginationConfiguration,
  ListSharedReportGroupsCommandInput,
  ListSharedReportGroupsCommandOutput,
  NonNullable<ListSharedReportGroupsCommandOutput["reportGroups"]>[number]
>(CodeBuildClient, ListSharedReportGroupsCommand, "nextToken", "nextToken", "maxResults", "reportGroups");
