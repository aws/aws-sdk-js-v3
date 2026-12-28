// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNotebookExecutionsCommand,
  ListNotebookExecutionsCommandInput,
  ListNotebookExecutionsCommandOutput,
} from "../commands/ListNotebookExecutionsCommand";
import { EMRClient } from "../EMRClient";
import type { EMRPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNotebookExecutions: (
  config: EMRPaginationConfiguration,
  input: ListNotebookExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNotebookExecutionsCommandOutput, NonNullable<ListNotebookExecutionsCommandOutput["NotebookExecutions"]>[number]> = createPaginator<
  EMRPaginationConfiguration,
  ListNotebookExecutionsCommandInput,
  ListNotebookExecutionsCommandOutput,
  NonNullable<ListNotebookExecutionsCommandOutput["NotebookExecutions"]>[number]
>(EMRClient, ListNotebookExecutionsCommand, "Marker", "Marker", "", "NotebookExecutions");
