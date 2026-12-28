// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListImageBuildVersionsCommand,
  ListImageBuildVersionsCommandInput,
  ListImageBuildVersionsCommandOutput,
} from "../commands/ListImageBuildVersionsCommand";
import { ImagebuilderClient } from "../ImagebuilderClient";
import type { ImagebuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListImageBuildVersions: (
  config: ImagebuilderPaginationConfiguration,
  input: ListImageBuildVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListImageBuildVersionsCommandOutput, NonNullable<ListImageBuildVersionsCommandOutput["imageSummaryList"]>[number]> = createPaginator<
  ImagebuilderPaginationConfiguration,
  ListImageBuildVersionsCommandInput,
  ListImageBuildVersionsCommandOutput,
  NonNullable<ListImageBuildVersionsCommandOutput["imageSummaryList"]>[number]
>(ImagebuilderClient, ListImageBuildVersionsCommand, "nextToken", "nextToken", "maxResults", "imageSummaryList");
