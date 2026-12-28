// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTenantResourcesCommand,
  ListTenantResourcesCommandInput,
  ListTenantResourcesCommandOutput,
} from "../commands/ListTenantResourcesCommand";
import { SESv2Client } from "../SESv2Client";
import type { SESv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTenantResources: (
  config: SESv2PaginationConfiguration,
  input: ListTenantResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTenantResourcesCommandOutput, NonNullable<ListTenantResourcesCommandOutput["TenantResources"]>[number]> = createPaginator<
  SESv2PaginationConfiguration,
  ListTenantResourcesCommandInput,
  ListTenantResourcesCommandOutput,
  NonNullable<ListTenantResourcesCommandOutput["TenantResources"]>[number]
>(SESv2Client, ListTenantResourcesCommand, "NextToken", "NextToken", "PageSize", "TenantResources");
