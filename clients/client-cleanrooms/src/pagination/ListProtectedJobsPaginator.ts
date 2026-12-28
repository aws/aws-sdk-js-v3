// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsClient } from "../CleanRoomsClient";
import {
  ListProtectedJobsCommand,
  ListProtectedJobsCommandInput,
  ListProtectedJobsCommandOutput,
} from "../commands/ListProtectedJobsCommand";
import type { CleanRoomsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProtectedJobs: (
  config: CleanRoomsPaginationConfiguration,
  input: ListProtectedJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProtectedJobsCommandOutput, NonNullable<ListProtectedJobsCommandOutput["protectedJobs"]>[number]> = createPaginator<
  CleanRoomsPaginationConfiguration,
  ListProtectedJobsCommandInput,
  ListProtectedJobsCommandOutput,
  NonNullable<ListProtectedJobsCommandOutput["protectedJobs"]>[number]
>(CleanRoomsClient, ListProtectedJobsCommand, "nextToken", "nextToken", "maxResults", "protectedJobs");
