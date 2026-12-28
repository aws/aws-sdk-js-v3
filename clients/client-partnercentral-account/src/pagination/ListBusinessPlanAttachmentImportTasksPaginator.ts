// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListBusinessPlanAttachmentImportTasksCommand,
  ListBusinessPlanAttachmentImportTasksCommandInput,
  ListBusinessPlanAttachmentImportTasksCommandOutput,
} from "../commands/ListBusinessPlanAttachmentImportTasksCommand";
import { PartnerCentralAccountClient } from "../PartnerCentralAccountClient";
import type { PartnerCentralAccountPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBusinessPlanAttachmentImportTasks: (
  config: PartnerCentralAccountPaginationConfiguration,
  input: ListBusinessPlanAttachmentImportTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBusinessPlanAttachmentImportTasksCommandOutput, NonNullable<ListBusinessPlanAttachmentImportTasksCommandOutput["Tasks"]>[number]> = createPaginator<
  PartnerCentralAccountPaginationConfiguration,
  ListBusinessPlanAttachmentImportTasksCommandInput,
  ListBusinessPlanAttachmentImportTasksCommandOutput,
  NonNullable<ListBusinessPlanAttachmentImportTasksCommandOutput["Tasks"]>[number]
>(PartnerCentralAccountClient, ListBusinessPlanAttachmentImportTasksCommand, "NextToken", "NextToken", "MaxResults", "Tasks");
