// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListStepConsumersCommand,
  ListStepConsumersCommandInput,
  ListStepConsumersCommandOutput,
} from "../commands/ListStepConsumersCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStepConsumers: (
  config: DeadlinePaginationConfiguration,
  input: ListStepConsumersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStepConsumersCommandOutput, NonNullable<ListStepConsumersCommandOutput["consumers"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListStepConsumersCommandInput,
  ListStepConsumersCommandOutput,
  NonNullable<ListStepConsumersCommandOutput["consumers"]>[number]
>(DeadlineClient, ListStepConsumersCommand, "nextToken", "nextToken", "maxResults", "consumers");
