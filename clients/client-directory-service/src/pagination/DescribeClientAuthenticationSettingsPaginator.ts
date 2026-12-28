// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeClientAuthenticationSettingsCommand,
  DescribeClientAuthenticationSettingsCommandInput,
  DescribeClientAuthenticationSettingsCommandOutput,
} from "../commands/DescribeClientAuthenticationSettingsCommand";
import { DirectoryServiceClient } from "../DirectoryServiceClient";
import type { DirectoryServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeClientAuthenticationSettings: (
  config: DirectoryServicePaginationConfiguration,
  input: DescribeClientAuthenticationSettingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeClientAuthenticationSettingsCommandOutput, NonNullable<DescribeClientAuthenticationSettingsCommandOutput["ClientAuthenticationSettingsInfo"]>[number]> = createPaginator<
  DirectoryServicePaginationConfiguration,
  DescribeClientAuthenticationSettingsCommandInput,
  DescribeClientAuthenticationSettingsCommandOutput,
  NonNullable<DescribeClientAuthenticationSettingsCommandOutput["ClientAuthenticationSettingsInfo"]>[number]
>(DirectoryServiceClient, DescribeClientAuthenticationSettingsCommand, "NextToken", "NextToken", "Limit", "ClientAuthenticationSettingsInfo");
