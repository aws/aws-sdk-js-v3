// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListAppliancesCommandOutput, NonNullable<ListAppliancesCommandOutput["Appliances"]>[number]> = createPaginator<
  BackupExternalPaginationConfiguration,
  ListAppliancesCommandInput,
  ListAppliancesCommandOutput,
  NonNullable<ListAppliancesCommandOutput["Appliances"]>[number]
>(BackupExternalClient, ListAppliancesCommand, "NextToken", "NextToken", "MaxResults", "Appliances");
