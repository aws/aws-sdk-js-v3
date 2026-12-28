// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNotebookInstanceLifecycleConfigsCommand,
  ListNotebookInstanceLifecycleConfigsCommandInput,
  ListNotebookInstanceLifecycleConfigsCommandOutput,
} from "../commands/ListNotebookInstanceLifecycleConfigsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNotebookInstanceLifecycleConfigs: (
  config: SageMakerPaginationConfiguration,
  input: ListNotebookInstanceLifecycleConfigsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNotebookInstanceLifecycleConfigsCommandOutput, NonNullable<ListNotebookInstanceLifecycleConfigsCommandOutput["NotebookInstanceLifecycleConfigs"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListNotebookInstanceLifecycleConfigsCommandInput,
  ListNotebookInstanceLifecycleConfigsCommandOutput,
  NonNullable<ListNotebookInstanceLifecycleConfigsCommandOutput["NotebookInstanceLifecycleConfigs"]>[number]
>(SageMakerClient, ListNotebookInstanceLifecycleConfigsCommand, "NextToken", "NextToken", "MaxResults", "NotebookInstanceLifecycleConfigs");
