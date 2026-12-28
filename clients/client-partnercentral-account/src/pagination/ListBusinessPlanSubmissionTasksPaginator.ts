// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListBusinessPlanSubmissionTasksCommandOutput, NonNullable<ListBusinessPlanSubmissionTasksCommandOutput["Tasks"]>[number]> = createPaginator<
  PartnerCentralAccountPaginationConfiguration,
  ListBusinessPlanSubmissionTasksCommandInput,
  ListBusinessPlanSubmissionTasksCommandOutput,
  NonNullable<ListBusinessPlanSubmissionTasksCommandOutput["Tasks"]>[number]
>(PartnerCentralAccountClient, ListBusinessPlanSubmissionTasksCommand, "NextToken", "NextToken", "MaxResults", "Tasks");
