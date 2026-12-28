// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  PollForDecisionTaskCommand,
  PollForDecisionTaskCommandInput,
  PollForDecisionTaskCommandOutput,
} from "../commands/PollForDecisionTaskCommand";
import { SWFClient } from "../SWFClient";
import type { SWFPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginatePollForDecisionTask: (
  config: SWFPaginationConfiguration,
  input: PollForDecisionTaskCommandInput,
  ...rest: any[]
) => ItemsPaginator<PollForDecisionTaskCommandOutput, NonNullable<PollForDecisionTaskCommandOutput["events"]>[number]> = createPaginator<
  SWFPaginationConfiguration,
  PollForDecisionTaskCommandInput,
  PollForDecisionTaskCommandOutput,
  NonNullable<PollForDecisionTaskCommandOutput["events"]>[number]
>(SWFClient, PollForDecisionTaskCommand, "nextPageToken", "nextPageToken", "maximumPageSize", "events");
