// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFrontClient } from "../CloudFrontClient";
import {
  ListPublicKeysCommand,
  ListPublicKeysCommandInput,
  ListPublicKeysCommandOutput,
} from "../commands/ListPublicKeysCommand";
import type { CloudFrontPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPublicKeys: (
  config: CloudFrontPaginationConfiguration,
  input: ListPublicKeysCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPublicKeysCommandOutput, NonNullable<NonNullable<ListPublicKeysCommandOutput["PublicKeyList"]>["Items"]>[number]> = createPaginator<
  CloudFrontPaginationConfiguration,
  ListPublicKeysCommandInput,
  ListPublicKeysCommandOutput,
  NonNullable<NonNullable<ListPublicKeysCommandOutput["PublicKeyList"]>["Items"]>[number]
>(CloudFrontClient, ListPublicKeysCommand, "Marker", "PublicKeyList.NextMarker", "MaxItems", "PublicKeyList.Items");
