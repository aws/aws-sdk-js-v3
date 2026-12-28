// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeBuildClient } from "../CodeBuildClient";
import {
  ListSandboxesCommand,
  ListSandboxesCommandInput,
  ListSandboxesCommandOutput,
} from "../commands/ListSandboxesCommand";
import type { CodeBuildPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSandboxes: (
  config: CodeBuildPaginationConfiguration,
  input: ListSandboxesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSandboxesCommandOutput, NonNullable<ListSandboxesCommandOutput["ids"]>[number]> = createPaginator<
  CodeBuildPaginationConfiguration,
  ListSandboxesCommandInput,
  ListSandboxesCommandOutput,
  NonNullable<ListSandboxesCommandOutput["ids"]>[number]
>(CodeBuildClient, ListSandboxesCommand, "nextToken", "nextToken", "maxResults", "ids");
