// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLifecycleExecutionsCommand,
  ListLifecycleExecutionsCommandInput,
  ListLifecycleExecutionsCommandOutput,
} from "../commands/ListLifecycleExecutionsCommand";
import { ImagebuilderClient } from "../ImagebuilderClient";
import type { ImagebuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLifecycleExecutions: (
  config: ImagebuilderPaginationConfiguration,
  input: ListLifecycleExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLifecycleExecutionsCommandOutput, NonNullable<ListLifecycleExecutionsCommandOutput["lifecycleExecutions"]>[number]> = createPaginator<
  ImagebuilderPaginationConfiguration,
  ListLifecycleExecutionsCommandInput,
  ListLifecycleExecutionsCommandOutput,
  NonNullable<ListLifecycleExecutionsCommandOutput["lifecycleExecutions"]>[number]
>(ImagebuilderClient, ListLifecycleExecutionsCommand, "nextToken", "nextToken", "maxResults", "lifecycleExecutions");
