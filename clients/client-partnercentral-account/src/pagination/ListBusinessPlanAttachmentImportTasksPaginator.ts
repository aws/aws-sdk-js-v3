// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListBusinessPlanAttachmentImportTasksCommandOutput> = createPaginator<
  PartnerCentralAccountPaginationConfiguration,
  ListBusinessPlanAttachmentImportTasksCommandInput,
  ListBusinessPlanAttachmentImportTasksCommandOutput
>(PartnerCentralAccountClient, ListBusinessPlanAttachmentImportTasksCommand, "NextToken", "NextToken", "MaxResults");
