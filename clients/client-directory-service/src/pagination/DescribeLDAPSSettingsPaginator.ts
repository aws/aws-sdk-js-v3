// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeLDAPSSettingsCommand,
  DescribeLDAPSSettingsCommandInput,
  DescribeLDAPSSettingsCommandOutput,
} from "../commands/DescribeLDAPSSettingsCommand";
import { DirectoryServiceClient } from "../DirectoryServiceClient";
import type { DirectoryServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeLDAPSSettings: (
  config: DirectoryServicePaginationConfiguration,
  input: DescribeLDAPSSettingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeLDAPSSettingsCommandOutput, NonNullable<DescribeLDAPSSettingsCommandOutput["LDAPSSettingsInfo"]>[number]> = createPaginator<
  DirectoryServicePaginationConfiguration,
  DescribeLDAPSSettingsCommandInput,
  DescribeLDAPSSettingsCommandOutput,
  NonNullable<DescribeLDAPSSettingsCommandOutput["LDAPSSettingsInfo"]>[number]
>(DirectoryServiceClient, DescribeLDAPSSettingsCommand, "NextToken", "NextToken", "Limit", "LDAPSSettingsInfo");
