// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAnnotationStoreVersionsCommand,
  ListAnnotationStoreVersionsCommandInput,
  ListAnnotationStoreVersionsCommandOutput,
} from "../commands/ListAnnotationStoreVersionsCommand";
import { OmicsClient } from "../OmicsClient";
import type { OmicsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAnnotationStoreVersions: (
  config: OmicsPaginationConfiguration,
  input: ListAnnotationStoreVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAnnotationStoreVersionsCommandOutput, NonNullable<ListAnnotationStoreVersionsCommandOutput["annotationStoreVersions"]>[number]> = createPaginator<
  OmicsPaginationConfiguration,
  ListAnnotationStoreVersionsCommandInput,
  ListAnnotationStoreVersionsCommandOutput,
  NonNullable<ListAnnotationStoreVersionsCommandOutput["annotationStoreVersions"]>[number]
>(OmicsClient, ListAnnotationStoreVersionsCommand, "nextToken", "nextToken", "maxResults", "annotationStoreVersions");
