// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFrontClient } from "../CloudFrontClient";
import {
  ListCloudFrontOriginAccessIdentitiesCommand,
  ListCloudFrontOriginAccessIdentitiesCommandInput,
  ListCloudFrontOriginAccessIdentitiesCommandOutput,
} from "../commands/ListCloudFrontOriginAccessIdentitiesCommand";
import type { CloudFrontPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCloudFrontOriginAccessIdentities: (
  config: CloudFrontPaginationConfiguration,
  input: ListCloudFrontOriginAccessIdentitiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCloudFrontOriginAccessIdentitiesCommandOutput, NonNullable<NonNullable<ListCloudFrontOriginAccessIdentitiesCommandOutput["CloudFrontOriginAccessIdentityList"]>["Items"]>[number]> = createPaginator<
  CloudFrontPaginationConfiguration,
  ListCloudFrontOriginAccessIdentitiesCommandInput,
  ListCloudFrontOriginAccessIdentitiesCommandOutput,
  NonNullable<NonNullable<ListCloudFrontOriginAccessIdentitiesCommandOutput["CloudFrontOriginAccessIdentityList"]>["Items"]>[number]
>(CloudFrontClient, ListCloudFrontOriginAccessIdentitiesCommand, "Marker", "CloudFrontOriginAccessIdentityList.NextMarker", "MaxItems", "CloudFrontOriginAccessIdentityList.Items");
