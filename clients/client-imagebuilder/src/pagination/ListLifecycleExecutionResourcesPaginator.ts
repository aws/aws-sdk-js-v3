// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLifecycleExecutionResourcesCommand,
  ListLifecycleExecutionResourcesCommandInput,
  ListLifecycleExecutionResourcesCommandOutput,
} from "../commands/ListLifecycleExecutionResourcesCommand";
import { ImagebuilderClient } from "../ImagebuilderClient";
import type { ImagebuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLifecycleExecutionResources: (
  config: ImagebuilderPaginationConfiguration,
  input: ListLifecycleExecutionResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLifecycleExecutionResourcesCommandOutput, NonNullable<ListLifecycleExecutionResourcesCommandOutput["resources"]>[number]> = createPaginator<
  ImagebuilderPaginationConfiguration,
  ListLifecycleExecutionResourcesCommandInput,
  ListLifecycleExecutionResourcesCommandOutput,
  NonNullable<ListLifecycleExecutionResourcesCommandOutput["resources"]>[number]
>(ImagebuilderClient, ListLifecycleExecutionResourcesCommand, "nextToken", "nextToken", "maxResults", "resources");
