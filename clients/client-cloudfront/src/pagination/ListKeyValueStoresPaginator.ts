// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFrontClient } from "../CloudFrontClient";
import {
  ListKeyValueStoresCommand,
  ListKeyValueStoresCommandInput,
  ListKeyValueStoresCommandOutput,
} from "../commands/ListKeyValueStoresCommand";
import type { CloudFrontPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListKeyValueStores: (
  config: CloudFrontPaginationConfiguration,
  input: ListKeyValueStoresCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListKeyValueStoresCommandOutput, NonNullable<NonNullable<ListKeyValueStoresCommandOutput["KeyValueStoreList"]>["Items"]>[number]> = createPaginator<
  CloudFrontPaginationConfiguration,
  ListKeyValueStoresCommandInput,
  ListKeyValueStoresCommandOutput,
  NonNullable<NonNullable<ListKeyValueStoresCommandOutput["KeyValueStoreList"]>["Items"]>[number]
>(CloudFrontClient, ListKeyValueStoresCommand, "Marker", "KeyValueStoreList.NextMarker", "MaxItems", "KeyValueStoreList.Items");
