// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWaitingWorkflowStepsCommand,
  ListWaitingWorkflowStepsCommandInput,
  ListWaitingWorkflowStepsCommandOutput,
} from "../commands/ListWaitingWorkflowStepsCommand";
import { ImagebuilderClient } from "../ImagebuilderClient";
import type { ImagebuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWaitingWorkflowSteps: (
  config: ImagebuilderPaginationConfiguration,
  input: ListWaitingWorkflowStepsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWaitingWorkflowStepsCommandOutput, NonNullable<ListWaitingWorkflowStepsCommandOutput["steps"]>[number]> = createPaginator<
  ImagebuilderPaginationConfiguration,
  ListWaitingWorkflowStepsCommandInput,
  ListWaitingWorkflowStepsCommandOutput,
  NonNullable<ListWaitingWorkflowStepsCommandOutput["steps"]>[number]
>(ImagebuilderClient, ListWaitingWorkflowStepsCommand, "nextToken", "nextToken", "maxResults", "steps");
