// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudFrontKeyValueStoreClient } from "../CloudFrontKeyValueStoreClient";
import { ListKeysCommand, ListKeysCommandInput, ListKeysCommandOutput } from "../commands/ListKeysCommand";
import type { CloudFrontKeyValueStorePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListKeys: (
  config: CloudFrontKeyValueStorePaginationConfiguration,
  input: ListKeysCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListKeysCommandOutput, NonNullable<ListKeysCommandOutput["Items"]>[number]> = createPaginator<
  CloudFrontKeyValueStorePaginationConfiguration,
  ListKeysCommandInput,
  ListKeysCommandOutput,
  NonNullable<ListKeysCommandOutput["Items"]>[number]
>(CloudFrontKeyValueStoreClient, ListKeysCommand, "NextToken", "NextToken", "MaxResults", "Items");
