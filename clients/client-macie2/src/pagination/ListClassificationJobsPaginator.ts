// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListClassificationJobsCommand,
  ListClassificationJobsCommandInput,
  ListClassificationJobsCommandOutput,
} from "../commands/ListClassificationJobsCommand";
import { Macie2Client } from "../Macie2Client";
import type { Macie2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListClassificationJobs: (
  config: Macie2PaginationConfiguration,
  input: ListClassificationJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListClassificationJobsCommandOutput, NonNullable<ListClassificationJobsCommandOutput["items"]>[number]> = createPaginator<
  Macie2PaginationConfiguration,
  ListClassificationJobsCommandInput,
  ListClassificationJobsCommandOutput,
  NonNullable<ListClassificationJobsCommandOutput["items"]>[number]
>(Macie2Client, ListClassificationJobsCommand, "nextToken", "nextToken", "maxResults", "items");
