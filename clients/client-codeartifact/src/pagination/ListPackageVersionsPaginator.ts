// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeartifactClient } from "../CodeartifactClient";
import {
  ListPackageVersionsCommand,
  ListPackageVersionsCommandInput,
  ListPackageVersionsCommandOutput,
} from "../commands/ListPackageVersionsCommand";
import type { CodeartifactPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPackageVersions: (
  config: CodeartifactPaginationConfiguration,
  input: ListPackageVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPackageVersionsCommandOutput, NonNullable<ListPackageVersionsCommandOutput["versions"]>[number]> = createPaginator<
  CodeartifactPaginationConfiguration,
  ListPackageVersionsCommandInput,
  ListPackageVersionsCommandOutput,
  NonNullable<ListPackageVersionsCommandOutput["versions"]>[number]
>(CodeartifactClient, ListPackageVersionsCommand, "nextToken", "nextToken", "maxResults", "versions");
