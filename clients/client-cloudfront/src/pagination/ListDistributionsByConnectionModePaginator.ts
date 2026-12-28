// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFrontClient } from "../CloudFrontClient";
import {
  ListDistributionsByConnectionModeCommand,
  ListDistributionsByConnectionModeCommandInput,
  ListDistributionsByConnectionModeCommandOutput,
} from "../commands/ListDistributionsByConnectionModeCommand";
import type { CloudFrontPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDistributionsByConnectionMode: (
  config: CloudFrontPaginationConfiguration,
  input: ListDistributionsByConnectionModeCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDistributionsByConnectionModeCommandOutput, NonNullable<NonNullable<ListDistributionsByConnectionModeCommandOutput["DistributionList"]>["Items"]>[number]> = createPaginator<
  CloudFrontPaginationConfiguration,
  ListDistributionsByConnectionModeCommandInput,
  ListDistributionsByConnectionModeCommandOutput,
  NonNullable<NonNullable<ListDistributionsByConnectionModeCommandOutput["DistributionList"]>["Items"]>[number]
>(CloudFrontClient, ListDistributionsByConnectionModeCommand, "Marker", "DistributionList.NextMarker", "MaxItems", "DistributionList.Items");
