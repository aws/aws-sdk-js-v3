// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeBuildClient } from "../CodeBuildClient";
import { ListBuildsCommand, ListBuildsCommandInput, ListBuildsCommandOutput } from "../commands/ListBuildsCommand";
import type { CodeBuildPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBuilds: (
  config: CodeBuildPaginationConfiguration,
  input: ListBuildsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBuildsCommandOutput, NonNullable<ListBuildsCommandOutput["ids"]>[number]> = createPaginator<
  CodeBuildPaginationConfiguration,
  ListBuildsCommandInput,
  ListBuildsCommandOutput,
  NonNullable<ListBuildsCommandOutput["ids"]>[number]
>(CodeBuildClient, ListBuildsCommand, "nextToken", "nextToken", "", "ids");
