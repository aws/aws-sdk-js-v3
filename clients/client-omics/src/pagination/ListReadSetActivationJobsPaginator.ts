// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListReadSetActivationJobsCommand,
  ListReadSetActivationJobsCommandInput,
  ListReadSetActivationJobsCommandOutput,
} from "../commands/ListReadSetActivationJobsCommand";
import { OmicsClient } from "../OmicsClient";
import type { OmicsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListReadSetActivationJobs: (
  config: OmicsPaginationConfiguration,
  input: ListReadSetActivationJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListReadSetActivationJobsCommandOutput, NonNullable<ListReadSetActivationJobsCommandOutput["activationJobs"]>[number]> = createPaginator<
  OmicsPaginationConfiguration,
  ListReadSetActivationJobsCommandInput,
  ListReadSetActivationJobsCommandOutput,
  NonNullable<ListReadSetActivationJobsCommandOutput["activationJobs"]>[number]
>(OmicsClient, ListReadSetActivationJobsCommand, "nextToken", "nextToken", "maxResults", "activationJobs");
