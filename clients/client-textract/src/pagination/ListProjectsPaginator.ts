// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProjectsCommand,
  ListProjectsCommandInput,
  ListProjectsCommandOutput,
} from "../commands/ListProjectsCommand";
import { TextractClient } from "../TextractClient";
import type { TextractPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProjects: (
  config: TextractPaginationConfiguration,
  input: ListProjectsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProjectsCommandOutput, NonNullable<ListProjectsCommandOutput["Projects"]>[number]> = createPaginator<
  TextractPaginationConfiguration,
  ListProjectsCommandInput,
  ListProjectsCommandOutput,
  NonNullable<ListProjectsCommandOutput["Projects"]>[number]
>(TextractClient, ListProjectsCommand, "NextToken", "NextToken", "MaxResults", "Projects");
