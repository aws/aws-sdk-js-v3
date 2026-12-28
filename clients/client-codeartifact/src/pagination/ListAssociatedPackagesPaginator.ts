// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeartifactClient } from "../CodeartifactClient";
import {
  ListAssociatedPackagesCommand,
  ListAssociatedPackagesCommandInput,
  ListAssociatedPackagesCommandOutput,
} from "../commands/ListAssociatedPackagesCommand";
import type { CodeartifactPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssociatedPackages: (
  config: CodeartifactPaginationConfiguration,
  input: ListAssociatedPackagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssociatedPackagesCommandOutput, NonNullable<ListAssociatedPackagesCommandOutput["packages"]>[number]> = createPaginator<
  CodeartifactPaginationConfiguration,
  ListAssociatedPackagesCommandInput,
  ListAssociatedPackagesCommandOutput,
  NonNullable<ListAssociatedPackagesCommandOutput["packages"]>[number]
>(CodeartifactClient, ListAssociatedPackagesCommand, "nextToken", "nextToken", "maxResults", "packages");
