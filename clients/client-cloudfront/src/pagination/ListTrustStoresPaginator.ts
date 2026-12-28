// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFrontClient } from "../CloudFrontClient";
import {
  ListTrustStoresCommand,
  ListTrustStoresCommandInput,
  ListTrustStoresCommandOutput,
} from "../commands/ListTrustStoresCommand";
import type { CloudFrontPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTrustStores: (
  config: CloudFrontPaginationConfiguration,
  input: ListTrustStoresCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTrustStoresCommandOutput, NonNullable<ListTrustStoresCommandOutput["TrustStoreList"]>[number]> = createPaginator<
  CloudFrontPaginationConfiguration,
  ListTrustStoresCommandInput,
  ListTrustStoresCommandOutput,
  NonNullable<ListTrustStoresCommandOutput["TrustStoreList"]>[number]
>(CloudFrontClient, ListTrustStoresCommand, "Marker", "NextMarker", "MaxItems", "TrustStoreList");
