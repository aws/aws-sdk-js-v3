// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFrontClient } from "../CloudFrontClient";
import {
  ListStreamingDistributionsCommand,
  ListStreamingDistributionsCommandInput,
  ListStreamingDistributionsCommandOutput,
} from "../commands/ListStreamingDistributionsCommand";
import type { CloudFrontPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStreamingDistributions: (
  config: CloudFrontPaginationConfiguration,
  input: ListStreamingDistributionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStreamingDistributionsCommandOutput, NonNullable<NonNullable<ListStreamingDistributionsCommandOutput["StreamingDistributionList"]>["Items"]>[number]> = createPaginator<
  CloudFrontPaginationConfiguration,
  ListStreamingDistributionsCommandInput,
  ListStreamingDistributionsCommandOutput,
  NonNullable<NonNullable<ListStreamingDistributionsCommandOutput["StreamingDistributionList"]>["Items"]>[number]
>(CloudFrontClient, ListStreamingDistributionsCommand, "Marker", "StreamingDistributionList.NextMarker", "MaxItems", "StreamingDistributionList.Items");
