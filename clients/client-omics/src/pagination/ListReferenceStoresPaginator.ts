// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListReferenceStoresCommand,
  ListReferenceStoresCommandInput,
  ListReferenceStoresCommandOutput,
} from "../commands/ListReferenceStoresCommand";
import { OmicsClient } from "../OmicsClient";
import type { OmicsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListReferenceStores: (
  config: OmicsPaginationConfiguration,
  input: ListReferenceStoresCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListReferenceStoresCommandOutput, NonNullable<ListReferenceStoresCommandOutput["referenceStores"]>[number]> = createPaginator<
  OmicsPaginationConfiguration,
  ListReferenceStoresCommandInput,
  ListReferenceStoresCommandOutput,
  NonNullable<ListReferenceStoresCommandOutput["referenceStores"]>[number]
>(OmicsClient, ListReferenceStoresCommand, "nextToken", "nextToken", "maxResults", "referenceStores");
