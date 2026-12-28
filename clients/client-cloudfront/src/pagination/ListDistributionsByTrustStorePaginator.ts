// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFrontClient } from "../CloudFrontClient";
import {
  ListDistributionsByTrustStoreCommand,
  ListDistributionsByTrustStoreCommandInput,
  ListDistributionsByTrustStoreCommandOutput,
} from "../commands/ListDistributionsByTrustStoreCommand";
import type { CloudFrontPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDistributionsByTrustStore: (
  config: CloudFrontPaginationConfiguration,
  input: ListDistributionsByTrustStoreCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDistributionsByTrustStoreCommandOutput, NonNullable<NonNullable<ListDistributionsByTrustStoreCommandOutput["DistributionList"]>["Items"]>[number]> = createPaginator<
  CloudFrontPaginationConfiguration,
  ListDistributionsByTrustStoreCommandInput,
  ListDistributionsByTrustStoreCommandOutput,
  NonNullable<NonNullable<ListDistributionsByTrustStoreCommandOutput["DistributionList"]>["Items"]>[number]
>(CloudFrontClient, ListDistributionsByTrustStoreCommand, "Marker", "DistributionList.NextMarker", "MaxItems", "DistributionList.Items");
