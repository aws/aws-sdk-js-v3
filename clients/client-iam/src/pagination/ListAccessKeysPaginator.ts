// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccessKeysCommand,
  ListAccessKeysCommandInput,
  ListAccessKeysCommandOutput,
} from "../commands/ListAccessKeysCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccessKeys: (
  config: IAMPaginationConfiguration,
  input: ListAccessKeysCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccessKeysCommandOutput, NonNullable<ListAccessKeysCommandOutput["AccessKeyMetadata"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListAccessKeysCommandInput,
  ListAccessKeysCommandOutput,
  NonNullable<ListAccessKeysCommandOutput["AccessKeyMetadata"]>[number]
>(IAMClient, ListAccessKeysCommand, "Marker", "Marker", "MaxItems", "AccessKeyMetadata");
