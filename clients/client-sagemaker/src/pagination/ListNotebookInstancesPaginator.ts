// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNotebookInstancesCommand,
  ListNotebookInstancesCommandInput,
  ListNotebookInstancesCommandOutput,
} from "../commands/ListNotebookInstancesCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNotebookInstances: (
  config: SageMakerPaginationConfiguration,
  input: ListNotebookInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNotebookInstancesCommandOutput, NonNullable<ListNotebookInstancesCommandOutput["NotebookInstances"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListNotebookInstancesCommandInput,
  ListNotebookInstancesCommandOutput,
  NonNullable<ListNotebookInstancesCommandOutput["NotebookInstances"]>[number]
>(SageMakerClient, ListNotebookInstancesCommand, "NextToken", "NextToken", "MaxResults", "NotebookInstances");
