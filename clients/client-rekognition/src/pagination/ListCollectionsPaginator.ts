// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCollectionsCommand,
  ListCollectionsCommandInput,
  ListCollectionsCommandOutput,
} from "../commands/ListCollectionsCommand";
import { RekognitionClient } from "../RekognitionClient";
import type { RekognitionPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCollections: (
  config: RekognitionPaginationConfiguration,
  input: ListCollectionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCollectionsCommandOutput, NonNullable<ListCollectionsCommandOutput["CollectionIds"]>[number]> = createPaginator<
  RekognitionPaginationConfiguration,
  ListCollectionsCommandInput,
  ListCollectionsCommandOutput,
  NonNullable<ListCollectionsCommandOutput["CollectionIds"]>[number]
>(RekognitionClient, ListCollectionsCommand, "NextToken", "NextToken", "MaxResults", "CollectionIds");
