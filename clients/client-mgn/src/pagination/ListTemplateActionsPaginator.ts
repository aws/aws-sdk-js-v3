// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTemplateActionsCommand,
  ListTemplateActionsCommandInput,
  ListTemplateActionsCommandOutput,
} from "../commands/ListTemplateActionsCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTemplateActions: (
  config: MgnPaginationConfiguration,
  input: ListTemplateActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTemplateActionsCommandOutput, NonNullable<ListTemplateActionsCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  ListTemplateActionsCommandInput,
  ListTemplateActionsCommandOutput,
  NonNullable<ListTemplateActionsCommandOutput["items"]>[number]
>(MgnClient, ListTemplateActionsCommand, "nextToken", "nextToken", "maxResults", "items");
