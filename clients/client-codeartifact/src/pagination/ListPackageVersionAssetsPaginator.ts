// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeartifactClient } from "../CodeartifactClient";
import {
  ListPackageVersionAssetsCommand,
  ListPackageVersionAssetsCommandInput,
  ListPackageVersionAssetsCommandOutput,
} from "../commands/ListPackageVersionAssetsCommand";
import type { CodeartifactPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPackageVersionAssets: (
  config: CodeartifactPaginationConfiguration,
  input: ListPackageVersionAssetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPackageVersionAssetsCommandOutput, NonNullable<ListPackageVersionAssetsCommandOutput["assets"]>[number]> = createPaginator<
  CodeartifactPaginationConfiguration,
  ListPackageVersionAssetsCommandInput,
  ListPackageVersionAssetsCommandOutput,
  NonNullable<ListPackageVersionAssetsCommandOutput["assets"]>[number]
>(CodeartifactClient, ListPackageVersionAssetsCommand, "nextToken", "nextToken", "maxResults", "assets");
