// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListLimitsCommand, ListLimitsCommandInput, ListLimitsCommandOutput } from "../commands/ListLimitsCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLimits: (
  config: DeadlinePaginationConfiguration,
  input: ListLimitsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLimitsCommandOutput, NonNullable<ListLimitsCommandOutput["limits"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListLimitsCommandInput,
  ListLimitsCommandOutput,
  NonNullable<ListLimitsCommandOutput["limits"]>[number]
>(DeadlineClient, ListLimitsCommand, "nextToken", "nextToken", "maxResults", "limits");
