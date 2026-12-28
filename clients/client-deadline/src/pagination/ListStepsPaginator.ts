// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListStepsCommand, ListStepsCommandInput, ListStepsCommandOutput } from "../commands/ListStepsCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSteps: (
  config: DeadlinePaginationConfiguration,
  input: ListStepsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStepsCommandOutput, NonNullable<ListStepsCommandOutput["steps"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListStepsCommandInput,
  ListStepsCommandOutput,
  NonNullable<ListStepsCommandOutput["steps"]>[number]
>(DeadlineClient, ListStepsCommand, "nextToken", "nextToken", "maxResults", "steps");
