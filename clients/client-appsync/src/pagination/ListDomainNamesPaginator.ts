// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppSyncClient } from "../AppSyncClient";
import {
  ListDomainNamesCommand,
  ListDomainNamesCommandInput,
  ListDomainNamesCommandOutput,
} from "../commands/ListDomainNamesCommand";
import type { AppSyncPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDomainNames: (
  config: AppSyncPaginationConfiguration,
  input: ListDomainNamesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDomainNamesCommandOutput, NonNullable<ListDomainNamesCommandOutput["domainNameConfigs"]>[number]> = createPaginator<
  AppSyncPaginationConfiguration,
  ListDomainNamesCommandInput,
  ListDomainNamesCommandOutput,
  NonNullable<ListDomainNamesCommandOutput["domainNameConfigs"]>[number]
>(AppSyncClient, ListDomainNamesCommand, "nextToken", "nextToken", "maxResults", "domainNameConfigs");
