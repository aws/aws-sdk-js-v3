// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourceTenantsCommand,
  ListResourceTenantsCommandInput,
  ListResourceTenantsCommandOutput,
} from "../commands/ListResourceTenantsCommand";
import { SESv2Client } from "../SESv2Client";
import type { SESv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceTenants: (
  config: SESv2PaginationConfiguration,
  input: ListResourceTenantsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceTenantsCommandOutput, NonNullable<ListResourceTenantsCommandOutput["ResourceTenants"]>[number]> = createPaginator<
  SESv2PaginationConfiguration,
  ListResourceTenantsCommandInput,
  ListResourceTenantsCommandOutput,
  NonNullable<ListResourceTenantsCommandOutput["ResourceTenants"]>[number]
>(SESv2Client, ListResourceTenantsCommand, "NextToken", "NextToken", "PageSize", "ResourceTenants");
