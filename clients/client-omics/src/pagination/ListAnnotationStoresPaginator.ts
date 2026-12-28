// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAnnotationStoresCommand,
  ListAnnotationStoresCommandInput,
  ListAnnotationStoresCommandOutput,
} from "../commands/ListAnnotationStoresCommand";
import { OmicsClient } from "../OmicsClient";
import type { OmicsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAnnotationStores: (
  config: OmicsPaginationConfiguration,
  input: ListAnnotationStoresCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAnnotationStoresCommandOutput, NonNullable<ListAnnotationStoresCommandOutput["annotationStores"]>[number]> = createPaginator<
  OmicsPaginationConfiguration,
  ListAnnotationStoresCommandInput,
  ListAnnotationStoresCommandOutput,
  NonNullable<ListAnnotationStoresCommandOutput["annotationStores"]>[number]
>(OmicsClient, ListAnnotationStoresCommand, "nextToken", "nextToken", "maxResults", "annotationStores");
