// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListJobRunAttemptsCommand,
  ListJobRunAttemptsCommandInput,
  ListJobRunAttemptsCommandOutput,
} from "../commands/ListJobRunAttemptsCommand";
import { EMRServerlessClient } from "../EMRServerlessClient";
import type { EMRServerlessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListJobRunAttempts: (
  config: EMRServerlessPaginationConfiguration,
  input: ListJobRunAttemptsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListJobRunAttemptsCommandOutput, NonNullable<ListJobRunAttemptsCommandOutput["jobRunAttempts"]>[number]> = createPaginator<
  EMRServerlessPaginationConfiguration,
  ListJobRunAttemptsCommandInput,
  ListJobRunAttemptsCommandOutput,
  NonNullable<ListJobRunAttemptsCommandOutput["jobRunAttempts"]>[number]
>(EMRServerlessClient, ListJobRunAttemptsCommand, "nextToken", "nextToken", "maxResults", "jobRunAttempts");
