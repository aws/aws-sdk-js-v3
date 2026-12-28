// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSessionsForWorkerCommand,
  ListSessionsForWorkerCommandInput,
  ListSessionsForWorkerCommandOutput,
} from "../commands/ListSessionsForWorkerCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSessionsForWorker: (
  config: DeadlinePaginationConfiguration,
  input: ListSessionsForWorkerCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSessionsForWorkerCommandOutput, NonNullable<ListSessionsForWorkerCommandOutput["sessions"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListSessionsForWorkerCommandInput,
  ListSessionsForWorkerCommandOutput,
  NonNullable<ListSessionsForWorkerCommandOutput["sessions"]>[number]
>(DeadlineClient, ListSessionsForWorkerCommand, "nextToken", "nextToken", "maxResults", "sessions");
