// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupClient } from "../BackupClient";
import {
  ListBackupPlanTemplatesCommand,
  ListBackupPlanTemplatesCommandInput,
  ListBackupPlanTemplatesCommandOutput,
} from "../commands/ListBackupPlanTemplatesCommand";
import type { BackupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBackupPlanTemplates: (
  config: BackupPaginationConfiguration,
  input: ListBackupPlanTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBackupPlanTemplatesCommandOutput, NonNullable<ListBackupPlanTemplatesCommandOutput["BackupPlanTemplatesList"]>[number]> = createPaginator<
  BackupPaginationConfiguration,
  ListBackupPlanTemplatesCommandInput,
  ListBackupPlanTemplatesCommandOutput,
  NonNullable<ListBackupPlanTemplatesCommandOutput["BackupPlanTemplatesList"]>[number]
>(BackupClient, ListBackupPlanTemplatesCommand, "NextToken", "NextToken", "MaxResults", "BackupPlanTemplatesList");
