// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSequenceStoresCommand,
  ListSequenceStoresCommandInput,
  ListSequenceStoresCommandOutput,
} from "../commands/ListSequenceStoresCommand";
import { OmicsClient } from "../OmicsClient";
import type { OmicsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSequenceStores: (
  config: OmicsPaginationConfiguration,
  input: ListSequenceStoresCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSequenceStoresCommandOutput, NonNullable<ListSequenceStoresCommandOutput["sequenceStores"]>[number]> = createPaginator<
  OmicsPaginationConfiguration,
  ListSequenceStoresCommandInput,
  ListSequenceStoresCommandOutput,
  NonNullable<ListSequenceStoresCommandOutput["sequenceStores"]>[number]
>(OmicsClient, ListSequenceStoresCommand, "nextToken", "nextToken", "maxResults", "sequenceStores");
