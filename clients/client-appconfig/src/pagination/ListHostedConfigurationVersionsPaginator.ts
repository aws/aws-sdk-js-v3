// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppConfigClient } from "../AppConfigClient";
import {
  ListHostedConfigurationVersionsCommand,
  ListHostedConfigurationVersionsCommandInput,
  ListHostedConfigurationVersionsCommandOutput,
} from "../commands/ListHostedConfigurationVersionsCommand";
import type { AppConfigPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListHostedConfigurationVersions: (
  config: AppConfigPaginationConfiguration,
  input: ListHostedConfigurationVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListHostedConfigurationVersionsCommandOutput, NonNullable<ListHostedConfigurationVersionsCommandOutput["Items"]>[number]> = createPaginator<
  AppConfigPaginationConfiguration,
  ListHostedConfigurationVersionsCommandInput,
  ListHostedConfigurationVersionsCommandOutput,
  NonNullable<ListHostedConfigurationVersionsCommandOutput["Items"]>[number]
>(AppConfigClient, ListHostedConfigurationVersionsCommand, "NextToken", "NextToken", "MaxResults", "Items");
