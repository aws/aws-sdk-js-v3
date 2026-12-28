// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListTenantsCommand, ListTenantsCommandInput, ListTenantsCommandOutput } from "../commands/ListTenantsCommand";
import { SESv2Client } from "../SESv2Client";
import type { SESv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTenants: (
  config: SESv2PaginationConfiguration,
  input: ListTenantsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTenantsCommandOutput, NonNullable<ListTenantsCommandOutput["Tenants"]>[number]> = createPaginator<
  SESv2PaginationConfiguration,
  ListTenantsCommandInput,
  ListTenantsCommandOutput,
  NonNullable<ListTenantsCommandOutput["Tenants"]>[number]
>(SESv2Client, ListTenantsCommand, "NextToken", "NextToken", "PageSize", "Tenants");
