// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListKeysCommand, ListKeysCommandInput, ListKeysCommandOutput } from "../commands/ListKeysCommand";
import { KMSClient } from "../KMSClient";
import type { KMSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListKeys: (
  config: KMSPaginationConfiguration,
  input: ListKeysCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListKeysCommandOutput, NonNullable<ListKeysCommandOutput["Keys"]>[number]> = createPaginator<
  KMSPaginationConfiguration,
  ListKeysCommandInput,
  ListKeysCommandOutput,
  NonNullable<ListKeysCommandOutput["Keys"]>[number]
>(KMSClient, ListKeysCommand, "Marker", "NextMarker", "Limit", "Keys");
