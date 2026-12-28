// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFraudsterRegistrationJobsCommand,
  ListFraudsterRegistrationJobsCommandInput,
  ListFraudsterRegistrationJobsCommandOutput,
} from "../commands/ListFraudsterRegistrationJobsCommand";
import { VoiceIDClient } from "../VoiceIDClient";
import type { VoiceIDPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFraudsterRegistrationJobs: (
  config: VoiceIDPaginationConfiguration,
  input: ListFraudsterRegistrationJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFraudsterRegistrationJobsCommandOutput, NonNullable<ListFraudsterRegistrationJobsCommandOutput["JobSummaries"]>[number]> = createPaginator<
  VoiceIDPaginationConfiguration,
  ListFraudsterRegistrationJobsCommandInput,
  ListFraudsterRegistrationJobsCommandOutput,
  NonNullable<ListFraudsterRegistrationJobsCommandOutput["JobSummaries"]>[number]
>(VoiceIDClient, ListFraudsterRegistrationJobsCommand, "NextToken", "NextToken", "MaxResults", "JobSummaries");
