// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListComponentsCommand,
  ListComponentsCommandInput,
  ListComponentsCommandOutput,
} from "../commands/ListComponentsCommand";
import { ImagebuilderClient } from "../ImagebuilderClient";
import type { ImagebuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListComponents: (
  config: ImagebuilderPaginationConfiguration,
  input: ListComponentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListComponentsCommandOutput, NonNullable<ListComponentsCommandOutput["componentVersionList"]>[number]> = createPaginator<
  ImagebuilderPaginationConfiguration,
  ListComponentsCommandInput,
  ListComponentsCommandOutput,
  NonNullable<ListComponentsCommandOutput["componentVersionList"]>[number]
>(ImagebuilderClient, ListComponentsCommand, "nextToken", "nextToken", "maxResults", "componentVersionList");
