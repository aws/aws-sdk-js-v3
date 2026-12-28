// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListActionsCommand, ListActionsCommandInput, ListActionsCommandOutput } from "../commands/ListActionsCommand";
import { FisClient } from "../FisClient";
import type { FisPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListActions: (
  config: FisPaginationConfiguration,
  input: ListActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListActionsCommandOutput, NonNullable<ListActionsCommandOutput["actions"]>[number]> = createPaginator<
  FisPaginationConfiguration,
  ListActionsCommandInput,
  ListActionsCommandOutput,
  NonNullable<ListActionsCommandOutput["actions"]>[number]
>(FisClient, ListActionsCommand, "nextToken", "nextToken", "maxResults", "actions");
