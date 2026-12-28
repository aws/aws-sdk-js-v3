// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFrontClient } from "../CloudFrontClient";
import {
  ListDistributionTenantsByCustomizationCommand,
  ListDistributionTenantsByCustomizationCommandInput,
  ListDistributionTenantsByCustomizationCommandOutput,
} from "../commands/ListDistributionTenantsByCustomizationCommand";
import type { CloudFrontPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDistributionTenantsByCustomization: (
  config: CloudFrontPaginationConfiguration,
  input: ListDistributionTenantsByCustomizationCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDistributionTenantsByCustomizationCommandOutput, NonNullable<ListDistributionTenantsByCustomizationCommandOutput["DistributionTenantList"]>[number]> = createPaginator<
  CloudFrontPaginationConfiguration,
  ListDistributionTenantsByCustomizationCommandInput,
  ListDistributionTenantsByCustomizationCommandOutput,
  NonNullable<ListDistributionTenantsByCustomizationCommandOutput["DistributionTenantList"]>[number]
>(CloudFrontClient, ListDistributionTenantsByCustomizationCommand, "Marker", "NextMarker", "MaxItems", "DistributionTenantList");
