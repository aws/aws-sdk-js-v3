// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeartifactClient } from "../CodeartifactClient";
import {
  ListPackagesCommand,
  ListPackagesCommandInput,
  ListPackagesCommandOutput,
} from "../commands/ListPackagesCommand";
import type { CodeartifactPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPackages: (
  config: CodeartifactPaginationConfiguration,
  input: ListPackagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPackagesCommandOutput, NonNullable<ListPackagesCommandOutput["packages"]>[number]> = createPaginator<
  CodeartifactPaginationConfiguration,
  ListPackagesCommandInput,
  ListPackagesCommandOutput,
  NonNullable<ListPackagesCommandOutput["packages"]>[number]
>(CodeartifactClient, ListPackagesCommand, "nextToken", "nextToken", "maxResults", "packages");
