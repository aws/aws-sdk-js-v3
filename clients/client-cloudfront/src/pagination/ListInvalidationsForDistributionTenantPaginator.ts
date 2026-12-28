// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFrontClient } from "../CloudFrontClient";
import {
  ListInvalidationsForDistributionTenantCommand,
  ListInvalidationsForDistributionTenantCommandInput,
  ListInvalidationsForDistributionTenantCommandOutput,
} from "../commands/ListInvalidationsForDistributionTenantCommand";
import type { CloudFrontPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInvalidationsForDistributionTenant: (
  config: CloudFrontPaginationConfiguration,
  input: ListInvalidationsForDistributionTenantCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInvalidationsForDistributionTenantCommandOutput, NonNullable<NonNullable<ListInvalidationsForDistributionTenantCommandOutput["InvalidationList"]>["Items"]>[number]> = createPaginator<
  CloudFrontPaginationConfiguration,
  ListInvalidationsForDistributionTenantCommandInput,
  ListInvalidationsForDistributionTenantCommandOutput,
  NonNullable<NonNullable<ListInvalidationsForDistributionTenantCommandOutput["InvalidationList"]>["Items"]>[number]
>(CloudFrontClient, ListInvalidationsForDistributionTenantCommand, "Marker", "InvalidationList.NextMarker", "MaxItems", "InvalidationList.Items");
