// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSessionActionsCommand,
  ListSessionActionsCommandInput,
  ListSessionActionsCommandOutput,
} from "../commands/ListSessionActionsCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSessionActions: (
  config: DeadlinePaginationConfiguration,
  input: ListSessionActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSessionActionsCommandOutput, NonNullable<ListSessionActionsCommandOutput["sessionActions"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListSessionActionsCommandInput,
  ListSessionActionsCommandOutput,
  NonNullable<ListSessionActionsCommandOutput["sessionActions"]>[number]
>(DeadlineClient, ListSessionActionsCommand, "nextToken", "nextToken", "maxResults", "sessionActions");
