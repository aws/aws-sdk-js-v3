// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListBusinessPlanSubmissionTasksCommand,
  ListBusinessPlanSubmissionTasksCommandInput,
  ListBusinessPlanSubmissionTasksCommandOutput,
} from "../commands/ListBusinessPlanSubmissionTasksCommand";
import { PartnerCentralAccountClient } from "../PartnerCentralAccountClient";
import type { PartnerCentralAccountPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBusinessPlanSubmissionTasks: (
  config: PartnerCentralAccountPaginationConfiguration,
  input: ListBusinessPlanSubmissionTasksCommandInput,
  ...rest: any[]
) => Paginator<ListBusinessPlanSubmissionTasksCommandOutput> = createPaginator<
  PartnerCentralAccountPaginationConfiguration,
  ListBusinessPlanSubmissionTasksCommandInput,
  ListBusinessPlanSubmissionTasksCommandOutput
>(PartnerCentralAccountClient, ListBusinessPlanSubmissionTasksCommand, "NextToken", "NextToken", "MaxResults");
