// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListActionsCommand, ListActionsCommandInput, ListActionsCommandOutput } from "../commands/ListActionsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListActions: (
  config: SageMakerPaginationConfiguration,
  input: ListActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListActionsCommandOutput, NonNullable<ListActionsCommandOutput["ActionSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListActionsCommandInput,
  ListActionsCommandOutput,
  NonNullable<ListActionsCommandOutput["ActionSummaries"]>[number]
>(SageMakerClient, ListActionsCommand, "NextToken", "NextToken", "MaxResults", "ActionSummaries");
