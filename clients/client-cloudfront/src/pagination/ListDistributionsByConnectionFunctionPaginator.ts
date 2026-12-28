// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFrontClient } from "../CloudFrontClient";
import {
  ListDistributionsByConnectionFunctionCommand,
  ListDistributionsByConnectionFunctionCommandInput,
  ListDistributionsByConnectionFunctionCommandOutput,
} from "../commands/ListDistributionsByConnectionFunctionCommand";
import type { CloudFrontPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDistributionsByConnectionFunction: (
  config: CloudFrontPaginationConfiguration,
  input: ListDistributionsByConnectionFunctionCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDistributionsByConnectionFunctionCommandOutput, NonNullable<NonNullable<ListDistributionsByConnectionFunctionCommandOutput["DistributionList"]>["Items"]>[number]> = createPaginator<
  CloudFrontPaginationConfiguration,
  ListDistributionsByConnectionFunctionCommandInput,
  ListDistributionsByConnectionFunctionCommandOutput,
  NonNullable<NonNullable<ListDistributionsByConnectionFunctionCommandOutput["DistributionList"]>["Items"]>[number]
>(CloudFrontClient, ListDistributionsByConnectionFunctionCommand, "Marker", "DistributionList.NextMarker", "MaxItems", "DistributionList.Items");
