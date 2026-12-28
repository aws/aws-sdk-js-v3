// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFrontClient } from "../CloudFrontClient";
import {
  ListDistributionsCommand,
  ListDistributionsCommandInput,
  ListDistributionsCommandOutput,
} from "../commands/ListDistributionsCommand";
import type { CloudFrontPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDistributions: (
  config: CloudFrontPaginationConfiguration,
  input: ListDistributionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDistributionsCommandOutput, NonNullable<NonNullable<ListDistributionsCommandOutput["DistributionList"]>["Items"]>[number]> = createPaginator<
  CloudFrontPaginationConfiguration,
  ListDistributionsCommandInput,
  ListDistributionsCommandOutput,
  NonNullable<NonNullable<ListDistributionsCommandOutput["DistributionList"]>["Items"]>[number]
>(CloudFrontClient, ListDistributionsCommand, "Marker", "DistributionList.NextMarker", "MaxItems", "DistributionList.Items");
