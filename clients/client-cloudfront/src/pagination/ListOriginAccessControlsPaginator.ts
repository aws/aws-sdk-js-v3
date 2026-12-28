// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFrontClient } from "../CloudFrontClient";
import {
  ListOriginAccessControlsCommand,
  ListOriginAccessControlsCommandInput,
  ListOriginAccessControlsCommandOutput,
} from "../commands/ListOriginAccessControlsCommand";
import type { CloudFrontPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOriginAccessControls: (
  config: CloudFrontPaginationConfiguration,
  input: ListOriginAccessControlsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOriginAccessControlsCommandOutput, NonNullable<NonNullable<ListOriginAccessControlsCommandOutput["OriginAccessControlList"]>["Items"]>[number]> = createPaginator<
  CloudFrontPaginationConfiguration,
  ListOriginAccessControlsCommandInput,
  ListOriginAccessControlsCommandOutput,
  NonNullable<NonNullable<ListOriginAccessControlsCommandOutput["OriginAccessControlList"]>["Items"]>[number]
>(CloudFrontClient, ListOriginAccessControlsCommand, "Marker", "OriginAccessControlList.NextMarker", "MaxItems", "OriginAccessControlList.Items");
