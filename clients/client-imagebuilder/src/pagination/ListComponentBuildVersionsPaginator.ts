// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListComponentBuildVersionsCommand,
  ListComponentBuildVersionsCommandInput,
  ListComponentBuildVersionsCommandOutput,
} from "../commands/ListComponentBuildVersionsCommand";
import { ImagebuilderClient } from "../ImagebuilderClient";
import type { ImagebuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListComponentBuildVersions: (
  config: ImagebuilderPaginationConfiguration,
  input: ListComponentBuildVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListComponentBuildVersionsCommandOutput, NonNullable<ListComponentBuildVersionsCommandOutput["componentSummaryList"]>[number]> = createPaginator<
  ImagebuilderPaginationConfiguration,
  ListComponentBuildVersionsCommandInput,
  ListComponentBuildVersionsCommandOutput,
  NonNullable<ListComponentBuildVersionsCommandOutput["componentSummaryList"]>[number]
>(ImagebuilderClient, ListComponentBuildVersionsCommand, "nextToken", "nextToken", "maxResults", "componentSummaryList");
