// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListImagePackagesCommand,
  ListImagePackagesCommandInput,
  ListImagePackagesCommandOutput,
} from "../commands/ListImagePackagesCommand";
import { ImagebuilderClient } from "../ImagebuilderClient";
import type { ImagebuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListImagePackages: (
  config: ImagebuilderPaginationConfiguration,
  input: ListImagePackagesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListImagePackagesCommandOutput, NonNullable<ListImagePackagesCommandOutput["imagePackageList"]>[number]> = createPaginator<
  ImagebuilderPaginationConfiguration,
  ListImagePackagesCommandInput,
  ListImagePackagesCommandOutput,
  NonNullable<ListImagePackagesCommandOutput["imagePackageList"]>[number]
>(ImagebuilderClient, ListImagePackagesCommand, "nextToken", "nextToken", "maxResults", "imagePackageList");
