// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudTrailClient } from "../CloudTrailClient";
import {
  ListPublicKeysCommand,
  ListPublicKeysCommandInput,
  ListPublicKeysCommandOutput,
} from "../commands/ListPublicKeysCommand";
import type { CloudTrailPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPublicKeys: (
  config: CloudTrailPaginationConfiguration,
  input: ListPublicKeysCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPublicKeysCommandOutput, NonNullable<ListPublicKeysCommandOutput["PublicKeyList"]>[number]> = createPaginator<
  CloudTrailPaginationConfiguration,
  ListPublicKeysCommandInput,
  ListPublicKeysCommandOutput,
  NonNullable<ListPublicKeysCommandOutput["PublicKeyList"]>[number]
>(CloudTrailClient, ListPublicKeysCommand, "NextToken", "NextToken", "", "PublicKeyList");
