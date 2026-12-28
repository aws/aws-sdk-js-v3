// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppConfigClient } from "../AppConfigClient";
import {
  ListConfigurationProfilesCommand,
  ListConfigurationProfilesCommandInput,
  ListConfigurationProfilesCommandOutput,
} from "../commands/ListConfigurationProfilesCommand";
import type { AppConfigPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConfigurationProfiles: (
  config: AppConfigPaginationConfiguration,
  input: ListConfigurationProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConfigurationProfilesCommandOutput, NonNullable<ListConfigurationProfilesCommandOutput["Items"]>[number]> = createPaginator<
  AppConfigPaginationConfiguration,
  ListConfigurationProfilesCommandInput,
  ListConfigurationProfilesCommandOutput,
  NonNullable<ListConfigurationProfilesCommandOutput["Items"]>[number]
>(AppConfigClient, ListConfigurationProfilesCommand, "NextToken", "NextToken", "MaxResults", "Items");
