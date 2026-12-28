// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRemoteSourceActionJobsCommand,
  ListRemoteSourceActionJobsCommandInput,
  ListRemoteSourceActionJobsCommandOutput,
} from "../commands/ListRemoteSourceActionJobsCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRemoteSourceActionJobs: (
  config: MgnPaginationConfiguration,
  input: ListRemoteSourceActionJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRemoteSourceActionJobsCommandOutput, NonNullable<ListRemoteSourceActionJobsCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  ListRemoteSourceActionJobsCommandInput,
  ListRemoteSourceActionJobsCommandOutput,
  NonNullable<ListRemoteSourceActionJobsCommandOutput["items"]>[number]
>(MgnClient, ListRemoteSourceActionJobsCommand, "nextToken", "nextToken", "maxResults", "items");
