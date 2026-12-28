// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPublicKeysCommand,
  ListPublicKeysCommandInput,
  ListPublicKeysCommandOutput,
} from "../commands/ListPublicKeysCommand";
import { IVSRealTimeClient } from "../IVSRealTimeClient";
import type { IVSRealTimePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPublicKeys: (
  config: IVSRealTimePaginationConfiguration,
  input: ListPublicKeysCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPublicKeysCommandOutput, NonNullable<ListPublicKeysCommandOutput["publicKeys"]>[number]> = createPaginator<
  IVSRealTimePaginationConfiguration,
  ListPublicKeysCommandInput,
  ListPublicKeysCommandOutput,
  NonNullable<ListPublicKeysCommandOutput["publicKeys"]>[number]
>(IVSRealTimeClient, ListPublicKeysCommand, "nextToken", "nextToken", "maxResults", "publicKeys");
