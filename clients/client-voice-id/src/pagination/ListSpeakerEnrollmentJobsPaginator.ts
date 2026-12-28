// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSpeakerEnrollmentJobsCommand,
  ListSpeakerEnrollmentJobsCommandInput,
  ListSpeakerEnrollmentJobsCommandOutput,
} from "../commands/ListSpeakerEnrollmentJobsCommand";
import { VoiceIDClient } from "../VoiceIDClient";
import type { VoiceIDPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSpeakerEnrollmentJobs: (
  config: VoiceIDPaginationConfiguration,
  input: ListSpeakerEnrollmentJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSpeakerEnrollmentJobsCommandOutput, NonNullable<ListSpeakerEnrollmentJobsCommandOutput["JobSummaries"]>[number]> = createPaginator<
  VoiceIDPaginationConfiguration,
  ListSpeakerEnrollmentJobsCommandInput,
  ListSpeakerEnrollmentJobsCommandOutput,
  NonNullable<ListSpeakerEnrollmentJobsCommandOutput["JobSummaries"]>[number]
>(VoiceIDClient, ListSpeakerEnrollmentJobsCommand, "NextToken", "NextToken", "MaxResults", "JobSummaries");
