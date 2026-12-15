// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { BackupExternalClient } from "../BackupExternalClient";
import {
  ListAppliancesCommand,
  ListAppliancesCommandInput,
  ListAppliancesCommandOutput,
} from "../commands/ListAppliancesCommand";
import type { BackupExternalPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAppliances: (
  config: BackupExternalPaginationConfiguration,
  input: ListAppliancesCommandInput,
  ...rest: any[]
) => Paginator<ListAppliancesCommandOutput> = createPaginator<
  BackupExternalPaginationConfiguration,
  ListAppliancesCommandInput,
  ListAppliancesCommandOutput
>(BackupExternalClient, ListAppliancesCommand, "NextToken", "NextToken", "MaxResults");
